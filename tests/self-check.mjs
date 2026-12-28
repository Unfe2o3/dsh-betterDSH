import assert from 'node:assert/strict'
import { mkdtempSync, readFileSync, rmSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { fileURLToPath, pathToFileURL } from 'node:url'
import { dirname, join } from 'node:path'
import vm from 'node:vm'

const root = join(dirname(fileURLToPath(import.meta.url)), '..')
const { buildTerms, rankCandidates } = await import('../search.js')
const { createCompletionFeed, createCompletionFeature, isCompletedOutput, isSubagentSession } = await import('../host/completion.js')
const { resolveInjectionWake } = await import('../host/context-bridge.js')
const manifest = await import('../index.js')

// ---------- Manifest / static wiring ----------
assert.equal(manifest.name, 'betterdsh')
for (const key of ['connection', 'workspaceRegistry', 'sessionPersistence', 'agents', 'sessionController', 'sessionQuery', 'tools']) {
  assert.ok(manifest.inject.includes(key), `missing host inject ${key}`)
}
assert.deepEqual(manifest.FEATURE_KEYS, ['screenshot', 'cleaner', 'completion', 'contextBridge'])
assert.deepEqual(manifest.CONTEXT_MODES, ['wake', 'silent'])
assert.equal(manifest.DEFAULT_COMPLETION_SOUND, false)

const client = readFileSync(join(root, 'client.js'), 'utf8')
new vm.Script(client, { filename: 'client.js' })
assert.equal((client.match(/window\.__ModuleLoader__\.load\(/g) || []).length, 1, 'single client module registration')
assert.ok(client.includes("id: 'betterdsh'"), 'client module id')
assert.ok(client.includes("key: 'betterdsh'"), 'single main panel key')
assert.ok(client.includes("id: 'betterdsh',\n      order: 10"), 'single sidebar entry')
assert.ok(client.includes('/api/betterdsh/state'), 'control state endpoint used by client')
assert.ok(client.includes('/api/betterdsh/features'), 'feature switch endpoint used by client')
assert.ok(client.includes('/api/betterdsh/context-mode'), 'default injection mode endpoint used by client')
assert.ok(readFileSync(join(root, 'index.js'), 'utf8').includes('/api/betterdsh/completion-sound'), 'unified completion sound control endpoint registered on the host')
assert.ok(client.includes('/sound.wav?v=1'), 'completion sound asset endpoint used by client')
assert.ok(client.includes("'sound.title'"), 'completion sound UI copy included in built client')
assert.ok(client.includes('toggleSound') && client.includes('testSound'), 'completion sound controls included in built client')
assert.ok(client.includes('overview.cardCompletionSound'), 'overview card sound summary included in built client')
assert.ok(client.includes('overview.cardCompletionSoundPaused'), 'overview explains when sound is inactive during a pause')
assert.ok(client.includes("'aria-disabled': soundTestDisabled") && client.includes("'aria-disabled': soundSwitchDisabled"), 'sound controls stay focusable with aria-disabled')
for (const legacyId of ['screenshot-inbox.prompt', 'completion-announcer.popup', 'session-cleaner.action-dialog']) {
  assert.ok(client.includes(legacyId), `legacy overlay ${legacyId} kept`)
}
for (const fn of ['createScreenshotFeature', 'createCleanerFeature', 'createCompletionFeature']) {
  assert.ok(client.includes(`function ${fn}(require)`), `legacy factory ${fn} included`)
}

// ---------- Feature switch persistence document ----------
const pkg = JSON.parse(readFileSync(join(root, 'package.json'), 'utf8'))
assert.equal(pkg.dsh.bundle.patch, './cordis.patch.yml')
assert.equal(pkg.dsh.client.immediately, true)

// ---------- Context bridge search ----------
const zhTerms = buildTerms('把信息发给做登录页的那个对话')
for (const term of ['登录', '录页']) assert.ok(zhTerms.includes(term), `missing ${term}`)
for (const stop of ['对话', '那个', '信息', '发给']) assert.ok(!zhTerms.includes(stop), `unexpected ${stop}`)
const enTerms = buildTerms('the conversation about fixing login layout please')
assert.ok(enTerms.includes('fixing') && enTerms.includes('login'))
assert.ok(!enTerms.includes('conversation') && !enTerms.includes('please'))

const docs = [
  { id: 's1', title: '部署脚本修复', cwd: '/work/deploy', excerpt: '刚才看了 nginx 配置' },
  { id: 's2', title: '登录页联调', cwd: '/work/web', excerpt: '接口返回 401' },
  { id: 's3', title: '数据库迁移', cwd: '/work/db', excerpt: '需要先备份' },
]
assert.equal(rankCandidates({ docs, description: '负责登录页的那个对话', limit: 8 })[0].id, 's2')
assert.equal(rankCandidates({ docs, description: 'deploy 目录里的对话', limit: 8 })[0].id, 's1')
assert.equal(rankCandidates({ docs, description: 'nginx 配置', limit: 8 })[0].id, 's1')
assert.equal(rankCandidates({ docs, description: 's3', limit: 8 })[0].id, 's3')
assert.deepEqual(rankCandidates({ docs, description: '完全无关的紫罗兰', limit: 8 }), [])

// ---------- User-selected default injection mode + explicit per-call override ----------
assert.equal(resolveInjectionWake(undefined, true), true, 'wake default')
assert.equal(resolveInjectionWake(undefined, false), false, 'silent default')
assert.equal(resolveInjectionWake(true, false), true, 'explicit wake override')
assert.equal(resolveInjectionWake(false, true), false, 'explicit silent override')

// ---------- Completion feed (feature switch shares the old pause switch) ----------
const session = { id: 's-test', header: { id: 's-test', cwd: '/work/demo' } }
const completed = { type: 'turn/end', seq: 12, data: { turn: 2, reason: { kind: 'completed' } } }
assert.equal(isCompletedOutput(completed), true)
assert.equal(isCompletedOutput({ ...completed, data: { reason: { kind: 'aborted' } } }), false)
assert.equal(isSubagentSession({ header: { origin: 'subagent' } }), true)

const feed = createCompletionFeed()
assert.equal(feed.snapshot().soundEnabled, false, 'completion sound defaults to off')
feed.setEnabled(false)
assert.equal(feed.record(session, completed), null, 'disabled feature records nothing')
assert.equal(feed.snapshot().seq, 0)
feed.setEnabled(true)
const recorded = feed.record(session, completed)
assert.ok(recorded && recorded.sessionId === 's-test')
assert.equal(recorded.sound, false, 'a default feed records no sound intent')
assert.equal(feed.record(session, completed), null, 'same completion is deduplicated')
feed.setEnabled(false)
assert.equal(feed.record({ ...session, id: 's-test-2', header: { id: 's-test-2', cwd: '/work/demo' } }, { ...completed, seq: 20 }), null)
assert.equal(feed.snapshot().enabled, false)

const soundFeed = createCompletionFeed({ soundEnabled: true })
assert.equal(soundFeed.snapshot().soundEnabled, true)
const soundFirst = soundFeed.record(session, completed)
assert.equal(soundFirst.sound, true, 'sound preference is captured on the completion item')
soundFeed.setSoundEnabled(false)
const soundSecond = soundFeed.record(
  { id: 's-test-2', header: { id: 's-test-2', cwd: '/work/demo' } },
  { ...completed, seq: 21, data: { turn: 3, reason: { kind: 'completed' } } },
)
assert.equal(soundSecond.sound, false)
assert.deepEqual(Array.from(soundFeed.snapshot({ after: 0, epoch: soundFeed.epoch }).events, item => item.sound), [true, false])
assert.equal(soundFeed.snapshot().soundEnabled, false)

// ---------- Persistent settings: completionSound defaults off and round-trips ----------
assert.equal(manifest.normalizeSettings(null).completionSound, false)
assert.equal(manifest.normalizeSettings({ completionSound: true }).completionSound, true)
assert.equal(manifest.normalizeSettings({ completionSound: 'yes' }).completionSound, false)
const tempRoot = mkdtempSync(join(tmpdir(), 'betterdsh-self-check-'))
try {
  const tempSettings = join(tempRoot, 'nested', 'settings.json')
  const defaults = manifest.readSettingsFile(tempSettings)
  assert.equal(defaults.completionSound, false)
  assert.equal(defaults.contextMode, 'wake')
  assert.equal(defaults.features.completion, true)
  manifest.writeSettingsFile(tempSettings, {
    features: { ...defaults.features, cleaner: false },
    contextMode: 'silent',
    completionSound: true,
  })
  const saved = manifest.readSettingsFile(tempSettings)
  assert.equal(saved.completionSound, true)
  assert.equal(saved.contextMode, 'silent')
  assert.equal(saved.features.cleaner, false)
  const rawSaved = JSON.parse(readFileSync(tempSettings, 'utf8'))
  assert.equal(rawSaved.version, 1)
  assert.equal(rawSaved.completionSound, true)
  assert.equal(rawSaved.features.completion, true)
} finally {
  rmSync(tempRoot, { recursive: true, force: true })
}

// ---------- Host completion feature: sound setting, persisted callbacks, legacy route and WAV bytes ----------
const routes = new Map()
const disposers = []
let liveListener = null
const soundRequests = []
let savedSound = false
let completionApi = null
const fakeHostCtx = {
  connection: {
    fetch: {
      register(route) {
        routes.set(route.path, route)
        return () => {}
      },
    },
  },
  logger: { info() {}, warn() {} },
  effect(run) {
    const dispose = run()
    if (typeof dispose === 'function') disposers.push(dispose)
  },
  on(name, callback) {
    if (name === 'session/event') liveListener = callback
    return () => {}
  },
}
completionApi = createCompletionFeature(fakeHostCtx, {
  initialEnabled: true,
  initialSoundEnabled: false,
  requestFeatureChange: async (feature, value) => {
    assert.equal(feature, 'completion')
    soundRequests.push(['feature', value])
    completionApi.setEnabled(value)
  },
  requestSoundChange: async value => {
    soundRequests.push(['sound', value])
    savedSound = value
    completionApi.setSoundEnabled(value)
  },
})
assert.ok(routes.has('/api/completion-announcer/state'))
assert.ok(routes.has('/api/completion-announcer/settings'))
assert.ok(routes.has('/api/completion-announcer/sound.wav'))

const hostState = async query => (await routes.get('/api/completion-announcer/state').fetch({
  url: `http://localhost/api/completion-announcer/state${query}`,
})).json()
const hostSettings = async body => routes.get('/api/completion-announcer/settings').fetch({
  url: 'http://localhost/api/completion-announcer/settings',
  json: async () => body,
})
const hostBase = await hostState('')
assert.equal(hostBase.soundEnabled, false)
assert.equal(hostBase.enabled, true)
liveListener(session, completed)
let hostFeed = await hostState(`?after=0&epoch=${encodeURIComponent(hostBase.epoch)}`)
assert.equal(hostFeed.events.length, 1)
assert.equal(hostFeed.events[0].sound, false)

let hostResponse = await hostSettings({ soundEnabled: true })
assert.equal(hostResponse.status, 200)
let hostBody = await hostResponse.json()
assert.equal(hostBody.ok, true)
assert.equal(hostBody.soundEnabled, true)
assert.equal(savedSound, true)
assert.deepEqual(soundRequests, [['sound', true]])
assert.equal((await hostState('')).soundEnabled, true)
liveListener(session, { ...completed, seq: 30, data: { turn: 9, reason: { kind: 'completed' } } })
hostFeed = await hostState(`?after=1&epoch=${encodeURIComponent(hostBase.epoch)}`)
assert.equal(hostFeed.events.length, 1)
assert.equal(hostFeed.events[0].sound, true, 'the second completion captures the enabled sound preference')
assert.equal(hostFeed.events[0].sessionId, 's-test')

for (const bad of [{}, { soundEnabled: 'yes' }, { enabled: 'yes' }, { soundEnabled: true, enabled: 'yes' }]) {
  const badResponse = await hostSettings(bad)
  assert.equal(badResponse.status, 400, `invalid settings payload rejected: ${JSON.stringify(bad)}`)
}
assert.deepEqual(soundRequests, [['sound', true]], 'invalid settings have no persistence side effects')

const pauseResponse = await hostSettings({ enabled: false })
assert.equal((await pauseResponse.json()).enabled, false)
assert.deepEqual(soundRequests, [['sound', true], ['feature', false]])
assert.equal((await hostState('')).soundEnabled, true, 'pausing completion preserves the separate sound preference')
liveListener(session, { ...completed, seq: 31, data: { turn: 10, reason: { kind: 'completed' } } })
assert.equal((await hostState('')).seq, 2, 'paused completion records and sounds nothing')
await hostSettings({ enabled: true })
assert.deepEqual(soundRequests, [['sound', true], ['feature', false], ['feature', true]])
liveListener(session, { ...completed, seq: 32, data: { turn: 11, reason: { kind: 'completed' } } })
hostFeed = await hostState(`?after=2&epoch=${encodeURIComponent(hostBase.epoch)}`)
assert.equal(hostFeed.events.length, 1)
assert.equal(hostFeed.events[0].sound, true, 'resumed completion still uses the enabled sound preference')

const soundResponse = await routes.get('/api/completion-announcer/sound.wav').fetch({
  url: 'http://localhost/api/completion-announcer/sound.wav?v=1',
})
assert.equal(soundResponse.status, 200)
assert.equal(soundResponse.headers.get('content-type'), 'audio/wav')
const soundBytes = Buffer.from(await soundResponse.arrayBuffer())
const assetBytes = readFileSync(join(root, 'assets', 'completion-chime.wav'))
assert.ok(soundBytes.equals(assetBytes), 'sound route serves the packaged WAV bytes')
assert.equal(soundBytes.subarray(0, 4).toString('ascii'), 'RIFF')
assert.equal(soundBytes.subarray(8, 12).toString('ascii'), 'WAVE')
assert.ok(soundBytes.length > 44)
const seqBeforeDispose = (await hostState('')).seq
for (const dispose of disposers.splice(0).reverse()) dispose()
liveListener(session, { ...completed, seq: 40, data: { turn: 12, reason: { kind: 'completed' } } })
assert.equal((await hostState('')).seq, seqBeforeDispose, 'a disposed completion listener ignores later events')

// ---------- Client completion feature: sound option, playback, preview, pause and failure recovery ----------
const legacySource = readFileSync(join(root, 'src/client/legacy-completion.js'), 'utf8')
const windowListeners = new Map()
const warnings = []
let activeElement = null
const windowDocumentBody = { tag: 'body' }
const windowDocumentElement = { tag: 'html' }
let focusHandler = null
let visibilityHandler = null
let keydownHandler = null
let timerCalls = 0
const fakeWindow = {
  addEventListener(type, callback) {
    if (type === 'focus') focusHandler = callback
    const list = windowListeners.get(type) ?? []
    list.push(callback)
    windowListeners.set(type, list)
  },
  removeEventListener(type, callback) {
    if (type === 'focus' && focusHandler === callback) focusHandler = null
    const list = windowListeners.get(type) ?? []
    windowListeners.set(type, list.filter(listener => listener !== callback))
  },
  dispatchEvent(event) {
    for (const callback of [...(windowListeners.get(event.type) ?? [])]) callback(event)
    return true
  },
}
class FakeEvent {
  constructor(type) { this.type = type }
}
const playedAudio = []
let audioShouldReject = false
class FakeAudio {
  constructor(src) {
    this.src = src
    this.preload = ''
    this.volume = 1
    this.playCount = 0
  }
  play() {
    this.playCount += 1
    playedAudio.push(this)
    if (audioShouldReject) return Promise.reject(Object.assign(new Error('blocked'), { name: 'NotAllowedError' }))
    return Promise.resolve()
  }
}

let soundSaveFailures = 0
const soundServer = {
  epoch: 'host-1',
  seq: 0,
  enabled: true,
  soundEnabled: false,
  history: [],
  ignored: 0,
  complete(sessionId) {
    if (!this.enabled) {
      this.ignored += 1
      return null
    }
    this.seq += 1
    const item = {
      id: `${this.epoch}:${this.seq}`,
      seq: this.seq,
      sessionId,
      turn: this.seq,
      at: 1790000000000 + this.seq,
      workspace: 'Test project',
      sound: this.soundEnabled,
    }
    this.history.unshift(item)
    return item
  },
}
function soundTestJson(body, status = 200) {
  return Promise.resolve({ ok: status >= 200 && status < 300, status, json: async () => body })
}
function fakeCompletionFetch(url, options = {}) {
  const parsed = new URL(url, 'http://localhost')
  if (parsed.pathname === '/api/completion-announcer/settings') {
    assert.equal(options.method, 'POST')
    const body = JSON.parse(options.body)
    if (Object.prototype.hasOwnProperty.call(body, 'soundEnabled') && soundSaveFailures > 0) {
      soundSaveFailures -= 1
      return soundTestJson({ ok: false, error: 'save failed' }, 503)
    }
    if (Object.prototype.hasOwnProperty.call(body, 'enabled')) soundServer.enabled = body.enabled
    if (Object.prototype.hasOwnProperty.call(body, 'soundEnabled')) soundServer.soundEnabled = body.soundEnabled
    return soundTestJson({
      ok: true,
      enabled: soundServer.enabled,
      soundEnabled: soundServer.soundEnabled,
      epoch: soundServer.epoch,
      seq: soundServer.seq,
    })
  }
  assert.equal(parsed.pathname, '/api/completion-announcer/state')
  const afterParam = parsed.searchParams.get('after')
  const epochParam = parsed.searchParams.get('epoch')
  let events = []
  if (afterParam !== null) {
    const after = Number(afterParam)
    if (epochParam !== soundServer.epoch || after > soundServer.seq) events = soundServer.history.slice().reverse()
    else events = soundServer.history.filter(item => item.seq > after).reverse()
  }
  return soundTestJson({
    version: 1,
    epoch: soundServer.epoch,
    seq: soundServer.seq,
    enabled: soundServer.enabled,
    soundEnabled: soundServer.soundEnabled,
    history: soundServer.history.slice(),
    events,
  })
}

const soundSandbox = {
  console: {
    log: console.log,
    warn: (...args) => warnings.push(args.map(String).join(' ')),
    error: console.error,
  },
  URL,
  encodeURIComponent,
  Date,
  Math,
  Set,
  Map,
  Promise,
  setTimeout,
  clearTimeout,
  Event: FakeEvent,
  Audio: FakeAudio,
  window: fakeWindow,
  document: {
    visibilityState: 'visible',
    body: windowDocumentBody,
    documentElement: windowDocumentElement,
    get activeElement() { return activeElement },
    addEventListener(type, callback) {
      if (type === 'visibilitychange') visibilityHandler = callback
      if (type === 'keydown') keydownHandler = callback
    },
    removeEventListener(type, callback) {
      if (type === 'visibilitychange' && visibilityHandler === callback) visibilityHandler = null
      if (type === 'keydown' && keydownHandler === callback) keydownHandler = null
    },
  },
  setInterval() { timerCalls += 1; return timerCalls },
  clearInterval() {},
  fetch: (...args) => fakeCompletionFetch(...args),
}
const soundContext = vm.createContext(soundSandbox)
new vm.Script(`${legacySource}\n;this.__completionFactory = createCompletionFeature`, { filename: 'legacy-completion.js' }).runInContext(soundContext)
assert.equal(typeof soundSandbox.__completionFactory, 'function')
const soundReact = {
  createElement(type, props, ...children) { return { type, props, children } },
  useCallback(fn) { return fn },
  useSyncExternalStore() { return null },
}
const soundPlugin = soundSandbox.__completionFactory(name => {
  assert.equal(name, 'react')
  return soundReact
})
assert.deepEqual(Array.from(soundPlugin.inject), ['slots', 'locale', 'sessions'])
const soundDicts = new Map()
const soundRegistrations = []
const soundEffects = []
let settingsChangedEvents = 0
fakeWindow.addEventListener('betterdsh:settings-changed', () => { settingsChangedEvents += 1 })
const soundCtx = {
  locale: {
    bind(ns) {
      return (key, params = {}) => {
        const dict = soundDicts.get(ns)?.en ?? {}
        assert.ok(key in dict, `missing completion UI key: ${key}`)
        return String(dict[key]).replace(/\{(\w+)\}/g, (_, name) => String(params[name] ?? `{${name}}`))
      }
    },
    register(ns, maps) { soundDicts.set(ns, maps); return () => {} },
  },
  slots: {
    inject(key, callback) {
      const dispose = callback()
      soundEffects.push({ label: `slot:${key}`, dispose })
      return dispose
    },
    register(options, component) { soundRegistrations.push({ options, component }); return () => {} },
  },
  get(name) {
    if (name === 'sessions') return { list: { getSnapshot: () => ({ ids: [], byId: {} }), subscribe: () => () => {} } }
    return undefined
  },
  effect(run, label) { const dispose = run(); soundEffects.push({ label, dispose }) },
}
const soundSettle = () => new Promise(resolve => setTimeout(resolve, 0))
const soundTick = async () => {
  assert.equal(typeof focusHandler, 'function')
  focusHandler()
  await soundSettle()
  await soundSettle()
}

soundPlugin.apply(soundCtx)
await soundSettle()
await soundSettle()
assert.equal(timerCalls, 1)
assert.equal(soundRegistrations.length, 3)
const soundEn = soundDicts.get('dsh-completion-announcer').en
const soundZh = soundDicts.get('dsh-completion-announcer').zh
assert.deepEqual(Object.keys(soundEn).sort(), Object.keys(soundZh).sort(), 'completion English/Chinese keys must match')
for (const key of Array.from(legacySource.matchAll(/\bt\('([^']+)'/g), match => match[1])) {
  assert.ok(key in soundEn, `completion literal key missing: ${key}`)
}
for (const key of ['sound.title', 'sound.test', 'sound.lastPlayed', 'error.soundSaveFailed', 'error.soundPlaybackFailed']) {
  assert.ok(key in soundEn && key in soundZh, `completion sound key present in both locales: ${key}`)
}
const soundMainReg = soundRegistrations.find(entry => entry.options.name === 'main' && entry.options.key === 'completion-announcer')
const soundPopupReg = soundRegistrations.find(entry => entry.options.name === 'shell.overlay' && entry.options.id === 'completion-announcer.popup')
assert.ok(soundMainReg && soundPopupReg)
const soundPanel = soundMainReg.options.inject()
const soundPopup = soundPopupReg.options.inject()
const soundStore = soundPanel.store
assert.equal(typeof soundPanel.toggleSound, 'function')
assert.equal(typeof soundPanel.testSound, 'function')
assert.equal(soundStore.get().loaded, true)
assert.equal(soundStore.get().enabled, true)
assert.equal(soundStore.get().soundEnabled, false, 'absent host sound state defaults off')
assert.equal(playedAudio.length, 0)
assert.equal(timerCalls, 1)

// Manual test works even while the option is off, and reports success/failure.
assert.equal(await soundPanel.testSound(), true)
assert.equal(playedAudio.length, 1)
assert.equal(playedAudio[0].src, '/api/completion-announcer/sound.wav?v=1')
assert.equal(playedAudio[0].volume, 0.72)
assert.equal(playedAudio[0].playCount, 1)
assert.ok(soundStore.get().soundLastPlayedAt > 0)
assert.equal(soundStore.get().soundTesting, false)
assert.equal(soundStore.get().soundPlaybackError, null)
audioShouldReject = true
assert.equal(await soundPanel.testSound(), false)
assert.ok(soundStore.get().soundPlaybackError, 'a blocked/failed test reports a playback error')
assert.equal(soundStore.get().soundTesting, false)
audioShouldReject = false
assert.equal(await soundPanel.testSound(), true)
assert.equal(soundStore.get().soundPlaybackError, null)

// Toggle persists, notifies the shell, and does not itself play.
let soundBeforeToggle = playedAudio.length
const settingsEventsBefore = settingsChangedEvents
await soundPanel.toggleSound()
assert.equal(soundServer.soundEnabled, true)
assert.equal(soundStore.get().soundEnabled, true)
assert.equal(soundStore.get().soundSaving, false)
assert.equal(soundStore.get().soundSaveError, null)
assert.equal(playedAudio.length, soundBeforeToggle, 'changing the preference alone does not play a sound')
assert.equal(settingsChangedEvents, settingsEventsBefore + 1, 'sound toggle notifies the BetterDSH shell')

// An enabled normal completion shows a popup and plays exactly one chime per output.
soundServer.complete('with-sound')
await soundTick()
assert.equal(soundStore.get().popup.sessionId, 'with-sound')
assert.equal(playedAudio.length, soundBeforeToggle + 1)
soundPopup.dismissPopup()
soundServer.complete('batch-a')
soundServer.complete('batch-b')
await soundTick()
await soundSettle()
assert.equal(soundStore.get().popup.sessionId, 'batch-a')
assert.deepEqual(Array.from(soundStore.get().queue, item => item.sessionId), ['batch-b'])
assert.equal(playedAudio.length, soundBeforeToggle + 3, 'two completions produce two sounds')
soundPopup.dismissPopup()
soundPopup.dismissPopup()

// Turning the option off suppresses real completion sounds but keeps the popup.
await soundPanel.toggleSound()
assert.equal(soundServer.soundEnabled, false)
assert.equal(soundStore.get().soundEnabled, false)
soundBeforeToggle = playedAudio.length
soundServer.complete('without-sound')
await soundTick()
assert.equal(soundStore.get().popup.sessionId, 'without-sound')
assert.equal(playedAudio.length, soundBeforeToggle)
soundPopup.dismissPopup()

// A completion recorded while sound was on keeps its Host-captured intent even
// when the preference is switched off before the next poll.
await soundPanel.toggleSound()
assert.equal(soundServer.soundEnabled, true)
soundBeforeToggle = playedAudio.length
soundServer.complete('intent-before-off')
await soundPanel.toggleSound()
assert.equal(soundServer.soundEnabled, false, 'the preference is off before the completion is polled')
assert.equal(soundStore.get().soundEnabled, false)
await soundTick()
assert.equal(soundStore.get().popup.sessionId, 'intent-before-off')
assert.equal(playedAudio.length, soundBeforeToggle + 1, 'the queued completion still sounds once using its captured intent')
soundPopup.dismissPopup()

// Turn it back on, verify automatic playback failure is surfaced, then recover with a manual test.
await soundPanel.toggleSound()
assert.equal(soundStore.get().soundEnabled, true)
audioShouldReject = true
soundBeforeToggle = playedAudio.length
soundServer.complete('auto-fail')
await soundTick()
await soundSettle()
assert.equal(soundStore.get().popup.sessionId, 'auto-fail')
assert.equal(playedAudio.length, soundBeforeToggle + 1)
assert.ok(soundStore.get().soundPlaybackError)
soundPopup.dismissPopup()
audioShouldReject = false
assert.equal(await soundPanel.testSound(), true)
assert.equal(soundStore.get().soundPlaybackError, null)

// Preview popup mirrors the option: no sound when off, one sound when on.
await soundPanel.toggleSound()
assert.equal(soundStore.get().soundEnabled, false)
soundBeforeToggle = playedAudio.length
soundPanel.previewPopup()
await soundSettle()
assert.equal(soundStore.get().popup.test, true)
assert.equal(playedAudio.length, soundBeforeToggle)
soundPopup.dismissPopup()
await soundPanel.toggleSound()
assert.equal(soundStore.get().soundEnabled, true)
soundBeforeToggle = playedAudio.length
soundPanel.previewPopup()
await soundSettle()
assert.equal(soundStore.get().popup.test, true)
assert.equal(playedAudio.length, soundBeforeToggle + 1, 'preview popup plays the completion sound when enabled')
soundPopup.dismissPopup()

// The existing feature pause/resume shares the persistent switch and gates sound with the popup.
soundBeforeToggle = playedAudio.length
await soundPanel.toggleEnabled()
assert.equal(soundStore.get().enabled, false)
assert.equal(soundStore.get().soundEnabled, true, 'pausing the feature does not overwrite the sound preference')
assert.equal(soundServer.complete('while-paused'), null)
await soundTick()
assert.equal(soundStore.get().popup, null)
assert.equal(playedAudio.length, soundBeforeToggle)
await soundPanel.toggleEnabled()
assert.equal(soundStore.get().enabled, true)
await soundTick()
assert.equal(soundStore.get().popup, null)
assert.equal(playedAudio.length, soundBeforeToggle)
soundServer.complete('after-resume')
await soundTick()
assert.equal(soundStore.get().popup.sessionId, 'after-resume')
assert.equal(playedAudio.length, soundBeforeToggle + 1)
soundPopup.dismissPopup()

// A failed sound save keeps the true state, is not cleared by polling and can be retried.
soundSaveFailures = 1
await soundPanel.toggleSound()
assert.equal(soundServer.soundEnabled, true)
assert.equal(soundStore.get().soundEnabled, true)
assert.equal(soundStore.get().soundSaving, false)
assert.ok(soundStore.get().soundSaveError, 'failed sound save is reported')
assert.equal(soundStore.get().saveError, null, 'sound save error does not reuse the pause-save banner')
await soundTick()
assert.ok(soundStore.get().soundSaveError, 'healthy polling does not erase a sound save failure')
await soundPanel.toggleSound()
assert.equal(soundServer.soundEnabled, false)
assert.equal(soundStore.get().soundEnabled, false)
assert.equal(soundStore.get().soundSaveError, null)
assert.ok(warnings.some(line => line.includes('completion sound playback failed')), 'playback rejection is handled and logged')

for (const effect of soundEffects.reverse()) {
  if (typeof effect.dispose === 'function') effect.dispose()
}
assert.equal(focusHandler, null)
assert.equal(visibilityHandler, null)
assert.equal(keydownHandler, null)

console.log('betterdsh self-check: ok (completion sound persistence, playback and failure recovery included)')
