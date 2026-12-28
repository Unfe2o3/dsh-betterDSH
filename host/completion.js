/**
 * Host half of dsh-completion-announcer.
 *
 * Observes committed session events and keeps a small in-memory feed of turns
 * that ended normally. The Client half polls this feed through the authenticated
 * Connection fetch channel and turns new entries into in-app pop-ups.
 */

import { readFileSync } from 'node:fs'

const API_PREFIX = '/api/completion-announcer'
const DEFAULT_MAX_HISTORY = 20
const COMPLETION_SOUND_URL = new URL('../assets/completion-chime.wav', import.meta.url)
let completionSoundBytes = null

function completionSound() {
  if (completionSoundBytes === null) completionSoundBytes = readFileSync(COMPLETION_SOUND_URL)
  return completionSoundBytes
}

function noStoreJson(data, status = 200) {
  return Response.json(data, {
    status,
    headers: { 'cache-control': 'no-store' },
  })
}

function newEpoch() {
  return `${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 10)}`
}

function workspaceNameFrom(cwd) {
  if (typeof cwd !== 'string' || cwd.trim() === '') return ''
  const parts = cwd.replace(/[\\/]+$/, '').split(/[\\/]/)
  return parts[parts.length - 1] || ''
}

/** A normal completion is a committed `turn/end` whose reason kind is `completed`. */
export function isCompletedOutput(event) {
  return Boolean(
    event
    && event.type === 'turn/end'
    && event.data
    && event.data.reason
    && event.data.reason.kind === 'completed',
  )
}

/** Subagent children report to their parent; they do not get their own user-facing alert. */
export function isSubagentSession(session) {
  const header = session && session.header
  if (!header || typeof header !== 'object') return false
  return header.origin === 'subagent'
    || (typeof header.delegationDepth === 'number' && header.delegationDepth > 0)
}

/**
 * Pure, process-local completion feed used by the Host plugin and its tests.
 * `snapshot()` without `after` returns a baseline with no events so a newly
 * opened page never replays completions that happened before it connected.
 */
export function createCompletionFeed(options = {}) {
  const maxHistory = Number.isSafeInteger(options.maxHistory) && options.maxHistory > 0
    ? options.maxHistory
    : DEFAULT_MAX_HISTORY
  const epoch = newEpoch()
  let seq = 0
  let enabled = true
  let soundEnabled = options.soundEnabled === true
  let lastKey = null
  const history = []

  function record(session, event) {
    // Paused means paused at the source: completions that happen while alerts
    // are off neither enter the feed nor advance its sequence.
    if (!enabled || !isCompletedOutput(event) || isSubagentSession(session)) return null
    const header = session && session.header && typeof session.header === 'object' ? session.header : {}
    const sessionId = String(header.id ?? session?.id ?? '')
    if (!sessionId) return null

    const turn = Number.isSafeInteger(event.data?.turn) ? event.data.turn : null
    const eventSeq = Number.isSafeInteger(event.seq) ? event.seq : null
    const key = `${sessionId}:${eventSeq ?? turn ?? ''}`
    if (key === lastKey) return null
    lastKey = key

    seq += 1
    const item = {
      id: `${epoch}:${seq}`,
      seq,
      sessionId,
      turn,
      at: Date.now(),
      workspace: workspaceNameFrom(header.cwd),
      // Capture the persisted sound preference at completion time so a later
      // toggle cannot add or remove the sound of an already-finished output.
      sound: soundEnabled,
    }
    history.unshift(item)
    if (history.length > maxHistory) history.length = maxHistory
    return item
  }

  function setEnabled(value) {
    if (typeof value === 'boolean') enabled = value
    return enabled
  }

  function setSoundEnabled(value) {
    if (typeof value === 'boolean') soundEnabled = value
    return soundEnabled
  }

  function snapshot(request = {}) {
    const rawAfter = request.after
    const afterIsValid = rawAfter !== null
      && rawAfter !== undefined
      && Number.isSafeInteger(rawAfter)
      && rawAfter >= 0
    const knownEpoch = typeof request.epoch === 'string' ? request.epoch : null
    let events = []

    if (afterIsValid) {
      // A changed epoch (plugin reload) or a smaller sequence (Host restart)
      // means every item in this process's short feed happened after the
      // Client's previous observation.
      const newGeneration = knownEpoch !== null && knownEpoch !== epoch
      if (newGeneration || rawAfter > seq) {
        events = history.slice().reverse()
      } else {
        events = history.filter(item => item.seq > rawAfter).reverse()
      }
    }

    return {
      version: 1,
      epoch,
      seq,
      enabled,
      soundEnabled,
      history: history.slice(),
      events,
    }
  }

  return {
    record,
    setEnabled,
    setSoundEnabled,
    snapshot,
    get enabled() { return enabled },
    get soundEnabled() { return soundEnabled },
    get seq() { return seq },
    get epoch() { return epoch },
  }
}

/**
 * @param ctx - Host plugin context.
 * @param options.requestFeatureChange - Persist the shared BetterDSH switch
 *   (`(feature, enabled) => Promise<unknown>`); index.js then calls setEnabled.
 * @param options.initialSoundEnabled - Persisted completion-sound preference.
 * @param options.requestSoundChange - Persist the BetterDSH completion-sound
 *   preference (`(enabled) => Promise<unknown>`); index.js then calls setSoundEnabled.
 */
export function createCompletionFeature(ctx, options = {}) {
  const connection = ctx.connection ?? ctx.get?.('connection')
  if (!connection?.fetch?.register) {
    ctx.logger?.warn?.('[completion-announcer] connection.fetch is unavailable; routes were not registered')
    return { setEnabled() {}, setSoundEnabled() {} }
  }

  const feed = createCompletionFeed({ soundEnabled: options.initialSoundEnabled === true })
  feed.setEnabled(options.initialEnabled !== false)
  let listenerAlive = true

  function state(request) {
    const url = new URL(request.url, 'http://localhost')
    let after = null
    if (url.searchParams.has('after')) {
      const parsed = Number(url.searchParams.get('after'))
      if (Number.isSafeInteger(parsed) && parsed >= 0) after = parsed
    }
    const epoch = url.searchParams.get('epoch')
    return noStoreJson(feed.snapshot({ after, epoch }))
  }

  function sound() {
    try {
      const bytes = completionSound()
      return new Response(bytes, {
        status: 200,
        headers: {
          'content-type': 'audio/wav',
          'content-length': String(bytes.length),
          'cache-control': 'private, max-age=86400',
        },
      })
    } catch (reason) {
      ctx.logger?.warn?.(`[completion-announcer] completion sound unavailable: ${reason instanceof Error ? reason.message : String(reason)}`)
      return noStoreJson({ ok: false, error: 'completion sound unavailable' }, 503)
    }
  }

  async function updateSettings(request) {
    let body
    try {
      body = await request.json()
    } catch {
      return noStoreJson({ ok: false, error: 'invalid JSON body' }, 400)
    }
    const hasEnabled = Boolean(body && typeof body === 'object' && Object.prototype.hasOwnProperty.call(body, 'enabled'))
    const hasSound = Boolean(body && typeof body === 'object' && Object.prototype.hasOwnProperty.call(body, 'soundEnabled'))
    if (!hasEnabled && !hasSound) {
      return noStoreJson({ ok: false, error: 'enabled or soundEnabled must be a boolean' }, 400)
    }
    if (hasEnabled && typeof body.enabled !== 'boolean') {
      return noStoreJson({ ok: false, error: 'enabled must be a boolean' }, 400)
    }
    if (hasSound && typeof body.soundEnabled !== 'boolean') {
      return noStoreJson({ ok: false, error: 'soundEnabled must be a boolean' }, 400)
    }
    try {
      if (hasEnabled) {
        if (typeof options.requestFeatureChange === 'function') {
          await options.requestFeatureChange('completion', body.enabled)
        } else {
          feed.setEnabled(body.enabled)
        }
      }
      if (hasSound) {
        if (typeof options.requestSoundChange === 'function') {
          await options.requestSoundChange(body.soundEnabled)
        } else {
          feed.setSoundEnabled(body.soundEnabled)
        }
      }
    } catch (reason) {
      return noStoreJson({ ok: false, error: reason instanceof Error ? reason.message : String(reason) }, 500)
    }
    return noStoreJson({
      ok: true,
      enabled: feed.enabled,
      soundEnabled: feed.soundEnabled,
      epoch: feed.epoch,
      seq: feed.seq,
    })
  }

  ctx.effect(() => {
    const disposers = [
      connection.fetch.register({
        path: `${API_PREFIX}/state`,
        methods: ['GET'],
        requestBody: 'buffered',
        fetch: state,
      }),
      connection.fetch.register({
        path: `${API_PREFIX}/settings`,
        methods: ['POST'],
        requestBody: 'buffered',
        fetch: updateSettings,
      }),
      connection.fetch.register({
        path: `${API_PREFIX}/sound.wav`,
        methods: ['GET'],
        requestBody: 'buffered',
        fetch: sound,
      }),
    ]
    return () => {
      for (const dispose of disposers) {
        try {
          dispose?.()
        } catch {
          // Route teardown must not block plugin disposal.
        }
      }
    }
  }, 'completion-announcer: state routes')

  ctx.effect(() => {
    const dispose = ctx.on('session/event', (session, event) => {
      if (!listenerAlive) return
      feed.record(session, event)
    })
    return () => {
      listenerAlive = false
      try {
        dispose?.()
      } catch {
        // Listener teardown must not block plugin disposal.
      }
    }
  }, 'completion-announcer: completed-output listener')

  ctx.logger?.info?.('[completion-announcer] listening for completed outputs')

  return {
    setEnabled(value) {
      if (typeof value === 'boolean') feed.setEnabled(value)
    },
    setSoundEnabled(value) {
      if (typeof value === 'boolean') feed.setSoundEnabled(value)
    },
  }
}
