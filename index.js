/**
 * betterdsh — one Host plugin for four small DSH conveniences:
 * screenshot inbox, conversation cleaner, completion announcer and session context bridge.
 *
 * The Host owns one persisted feature-switch document and exposes authenticated
 * GET /api/betterdsh/state + POST /api/betterdsh/features for the single
 * BetterDSH control panel. Each feature module keeps its original API surface.
 */

import { mkdirSync, readFileSync, renameSync, writeFileSync } from 'node:fs'
import { homedir } from 'node:os'
import { dirname, join } from 'node:path'
import { createScreenshotFeature } from './host/screenshot.js'
import { createCleanerFeature } from './host/cleaner.js'
import { createCompletionFeature } from './host/completion.js'
import { createContextBridgeFeature } from './host/context-bridge.js'

export const name = 'betterdsh'
export const inject = [
  'connection',
  'workspaceRegistry',
  'sessionPersistence',
  'agents',
  'sessionController',
  'sessionQuery',
  'tools',
]

export const FEATURE_KEYS = ['screenshot', 'cleaner', 'completion', 'contextBridge']
export const CONTEXT_MODES = ['wake', 'silent']
const DEFAULT_FEATURES = Object.freeze({
  screenshot: true,
  cleaner: true,
  completion: true,
  contextBridge: true,
})
const DEFAULT_CONTEXT_MODE = 'wake'
export const DEFAULT_COMPLETION_SOUND = false

const dshHome = process.env.DSH_HOME || join(homedir(), '.dsh')
const settingsDir = join(dshHome, 'betterdsh')
const settingsFile = join(settingsDir, 'settings.json')

function noStoreJson(data, status = 200) {
  return Response.json(data, {
    status,
    headers: { 'cache-control': 'no-store' },
  })
}

function errorMessage(error) {
  return error instanceof Error ? error.message : String(error)
}

/**
 * Fill only known feature keys with booleans and validate the context-injection
 * mode and completion-sound preference. A malformed or missing file means
 * all-on feature defaults, `wake`, and completion sound off.
 */
export function normalizeSettings(parsed) {
  const features = { ...DEFAULT_FEATURES }
  let contextMode = DEFAULT_CONTEXT_MODE
  let completionSound = DEFAULT_COMPLETION_SOUND
  if (parsed && typeof parsed === 'object') {
    const source = parsed.features && typeof parsed.features === 'object' ? parsed.features : parsed
    if (source && typeof source === 'object') {
      for (const key of FEATURE_KEYS) {
        if (typeof source[key] === 'boolean') features[key] = source[key]
      }
    }
    if (CONTEXT_MODES.includes(parsed.contextMode)) contextMode = parsed.contextMode
    if (typeof parsed.completionSound === 'boolean') completionSound = parsed.completionSound
  }
  return { features, contextMode, completionSound }
}

export function readSettingsFile(file = settingsFile) {
  try {
    return normalizeSettings(JSON.parse(readFileSync(file, 'utf8')))
  } catch (error) {
    if (error && error.code !== 'ENOENT') {
      console.warn(`[betterdsh] cannot read settings (${file}): ${errorMessage(error)}`)
    }
    return normalizeSettings(null)
  }
}

export function writeSettingsFile(file, state) {
  mkdirSync(dirname(file), { recursive: true })
  const temporary = `${file}.tmp-${process.pid}`
  writeFileSync(temporary, `${JSON.stringify({
    version: 1,
    features: state.features,
    contextMode: state.contextMode,
    completionSound: state.completionSound,
  }, null, 2)}\n`, 'utf8')
  renameSync(temporary, file)
  return state
}

function persistSettings(features, contextMode, completionSound) {
  writeSettingsFile(settingsFile, { features, contextMode, completionSound })
}

export function apply(ctx) {
  const connection = ctx.connection ?? ctx.get?.('connection')
  if (!connection?.fetch?.register) {
    ctx.logger?.warn?.('[betterdsh] connection.fetch is unavailable; plugin routes were not registered')
    return
  }

  let { features, contextMode, completionSound } = readSettingsFile(settingsFile)
  let runtime = null
  // Serialize switch writes so two quick clicks cannot reorder disk state.
  let mutationQueue = Promise.resolve()

  function applyRuntimeFeature(key, value) {
    if (!runtime) return
    if (key === 'screenshot') runtime.screenshot?.setEnabled(value)
    else if (key === 'completion') runtime.completion?.setEnabled(value)
    else if (key === 'contextBridge') runtime.contextBridge?.setEnabled(value)
    // The cleaner reads `features.cleaner` live from this closure.
  }

  /**
   * Persist one feature switch and synchronously reflect it in the in-process
   * feature runtime. Used by both the BetterDSH API and the legacy
   * /api/completion-announcer/settings route.
   */
  function requestFeatureChange(key, enabled) {
    if (!FEATURE_KEYS.includes(key)) return Promise.reject(new Error(`unknown feature: ${String(key)}`))
    if (typeof enabled !== 'boolean') return Promise.reject(new Error(`enabled must be a boolean for ${key}`))
    const run = async () => {
      if (features[key] === enabled) return features
      const next = { ...features, [key]: enabled }
      persistSettings(next, contextMode, completionSound)
      features = next
      applyRuntimeFeature(key, enabled)
      return features
    }
    const task = mutationQueue.then(run, run)
    mutationQueue = task.then(() => {}, () => {})
    return task
  }

  /**
   * Persist the default used by session_inject_context when a call omits
   * `wake`: `wake` sends a waking message, `silent` injects without waking.
   */
  function requestContextModeChange(mode) {
    if (!CONTEXT_MODES.includes(mode)) {
      return Promise.reject(new Error(`contextMode must be one of: ${CONTEXT_MODES.join(', ')}`))
    }
    const run = async () => {
      if (contextMode === mode) return contextMode
      persistSettings(features, mode, completionSound)
      contextMode = mode
      return contextMode
    }
    const task = mutationQueue.then(run, run)
    mutationQueue = task.then(() => {}, () => {})
    return task
  }

  /**
   * Persist whether normally completed outputs should play a short chime.
   * This is independent of the completion feature switch: turning the feature
   * off suppresses alerts and sounds; turning it back on restores this choice.
   */
  function requestCompletionSoundChange(enabled) {
    if (typeof enabled !== 'boolean') {
      return Promise.reject(new Error('completionSound must be a boolean'))
    }
    const run = async () => {
      if (completionSound === enabled) return completionSound
      persistSettings(features, contextMode, enabled)
      completionSound = enabled
      runtime?.completion?.setSoundEnabled(enabled)
      return completionSound
    }
    const task = mutationQueue.then(run, run)
    mutationQueue = task.then(() => {}, () => {})
    return task
  }

  function controlState() {
    return noStoreJson({ version: 1, features, contextMode, completionSound })
  }

  async function updateFeature(request) {
    let body
    try {
      body = await request.json()
    } catch {
      return noStoreJson({ ok: false, error: 'invalid JSON body' }, 400)
    }
    const feature = body && typeof body.feature === 'string' ? body.feature : ''
    const enabled = body ? body.enabled : undefined
    if (!FEATURE_KEYS.includes(feature)) {
      return noStoreJson({ ok: false, error: 'feature must be one of: ' + FEATURE_KEYS.join(', ') }, 400)
    }
    if (typeof enabled !== 'boolean') {
      return noStoreJson({ ok: false, error: 'enabled must be a boolean' }, 400)
    }
    try {
      await requestFeatureChange(feature, enabled)
      return noStoreJson({ ok: true, features, contextMode, completionSound })
    } catch (error) {
      return noStoreJson({ ok: false, error: errorMessage(error) }, 500)
    }
  }

  async function updateContextMode(request) {
    let body
    try {
      body = await request.json()
    } catch {
      return noStoreJson({ ok: false, error: 'invalid JSON body' }, 400)
    }
    const mode = body ? body.mode : undefined
    if (!CONTEXT_MODES.includes(mode)) {
      return noStoreJson({ ok: false, error: 'mode must be one of: ' + CONTEXT_MODES.join(', ') }, 400)
    }
    try {
      await requestContextModeChange(mode)
      return noStoreJson({ ok: true, features, contextMode, completionSound })
    } catch (error) {
      return noStoreJson({ ok: false, error: errorMessage(error) }, 500)
    }
  }

  async function updateCompletionSound(request) {
    let body
    try {
      body = await request.json()
    } catch {
      return noStoreJson({ ok: false, error: 'invalid JSON body' }, 400)
    }
    const enabled = body ? body.enabled : undefined
    if (typeof enabled !== 'boolean') {
      return noStoreJson({ ok: false, error: 'enabled must be a boolean' }, 400)
    }
    try {
      await requestCompletionSoundChange(enabled)
      return noStoreJson({ ok: true, features, contextMode, completionSound })
    } catch (error) {
      return noStoreJson({ ok: false, error: errorMessage(error) }, 500)
    }
  }

  ctx.effect(() => {
    const routes = [
      connection.fetch.register({
        path: '/api/betterdsh/state',
        methods: ['GET'],
        requestBody: 'buffered',
        fetch: async () => controlState(),
      }),
      connection.fetch.register({
        path: '/api/betterdsh/features',
        methods: ['POST'],
        requestBody: 'buffered',
        fetch: updateFeature,
      }),
      connection.fetch.register({
        path: '/api/betterdsh/context-mode',
        methods: ['POST'],
        requestBody: 'buffered',
        fetch: updateContextMode,
      }),
      connection.fetch.register({
        path: '/api/betterdsh/completion-sound',
        methods: ['POST'],
        requestBody: 'buffered',
        fetch: updateCompletionSound,
      }),
    ]
    return () => {
      for (const dispose of routes) {
        try { dispose?.() } catch { /* Route teardown must not block plugin disposal. */ }
      }
    }
  }, 'betterdsh: control panel routes')

  const screenshot = createScreenshotFeature(ctx, { initialEnabled: features.screenshot })
  const completion = createCompletionFeature(ctx, {
    initialEnabled: features.completion,
    initialSoundEnabled: completionSound,
    requestFeatureChange,
    requestSoundChange: requestCompletionSoundChange,
  })
  const contextBridge = createContextBridgeFeature(ctx, {
    initialEnabled: features.contextBridge,
    getWake: () => contextMode === 'wake',
  })
  createCleanerFeature(ctx, { isEnabled: () => features.cleaner })
  runtime = { screenshot, completion, contextBridge }

  ctx.logger?.info?.(
    `[betterdsh] ready: ${FEATURE_KEYS.map(key => `${key}=${features[key] ? 'on' : 'off'}`).join(' ')} contextMode=${contextMode} completionSound=${completionSound ? 'on' : 'off'}`,
  )
}
