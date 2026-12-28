// BetterDSH Client shell: captures the three legacy feature UIs without
// registering their old sidebar entries, then mounts one unified rail and
// control panel. This file is concatenated inside the betterdsh loader factory.

const NS = 'betterdsh'
const FEATURES = ['screenshot', 'cleaner', 'completion', 'contextBridge']
const DEFAULT_FEATURES = {
  screenshot: true,
  cleaner: true,
  completion: true,
  contextBridge: true,
}
const CONTEXT_MODES = ['wake', 'silent']
const DEFAULT_CONTEXT_MODE = 'wake'
const DEFAULT_COMPLETION_SOUND = false

const EN = {
  'nav.overview': 'Overview',
  'nav.label': 'BetterDSH sections',
  'hero.title': 'BetterDSH',
  'hero.subtitle': 'One plugin, four conveniences. Turn each feature on or off here; changes apply immediately and are saved on this computer.',
  'overview.hint': 'Feature switches',
  'overview.loading': 'Loading switch states…',
  'overview.foot': 'Switches are stored in the DSH data folder under betterdsh/settings.json and survive restarts. Changing one takes effect in this DSH process immediately.',
  'overview.open': 'Open panel',
  'overview.on': 'On',
  'overview.off': 'Off',
  'overview.switching': 'Saving…',
  'overview.switchAria': 'Toggle {title}',
  'error.offline': 'Cannot reach the BetterDSH host: {message}',
  'error.save': 'Could not save this switch: {message}',
  'context.title': 'Cross-session context injection',
  'context.desc': 'When enabled, the agent can find another conversation from your description and inject context into it.',
  'context.tools': 'Available tools',
  'context.find': 'session_find — read-only candidate search by title, workspace path, and recent human messages.',
  'context.inject': 'session_inject_context — inject text into the chosen conversation. Wake mode steers it; silent mode waits for the next turn.',
  'context.note': 'Used only when the user explicitly asks to pass information to another conversation. Turning this feature off unregisters both tools.',
  'context.modeSection': 'Default injection mode',
  'context.modeDesc': 'Choose what happens when the agent calls session_inject_context and omits wake. A single call can override this only when you explicitly ask the agent to use the other mode for that call.',
  'context.mode.wake': 'Send a message (wake)',
  'context.mode.wakeDesc': 'Wakes an idle target for a new turn; a running target receives it as steering at its next input boundary.',
  'context.mode.silent': 'Silent injection (do not wake)',
  'context.mode.silentDesc': 'Adds context to the target inbox without starting a turn. An idle target reads it on its next turn; cancellation may discard it.',
  'context.mode.saving': 'Saving…',
  'context.mode.error': 'Could not save the default mode: {message}',
  'overview.cardMode': 'Default mode: {mode}',
  'card.screenshot.desc': 'Watches the Windows clipboard for new screenshots and offers to add them to the current conversation. Nothing is sent automatically.',
  'card.cleaner.desc': 'Archive or permanently delete conversations, with batch controls. Turning it off hides the cleaning panel and menus and disables the delete endpoint.',
  'card.completion.desc': 'Shows one completion pop-up in the top-right corner whenever DSH finishes a reply normally. Open the panel to choose whether a short completion sound also plays.',
  'overview.cardCompletionSound': 'Completion sound: {state}',
  'overview.cardCompletionSoundPaused': 'Completion sound: {state} (inactive while alerts are paused)',
  'overview.soundOn': 'On',
  'overview.soundOff': 'Off',
  'card.contextBridge.desc': 'Lets the agent locate another conversation from your description and inject context into it.',
}

const ZH = {
  'nav.overview': '总览',
  'nav.label': 'BetterDSH 功能导航',
  'hero.title': 'BetterDSH',
  'hero.subtitle': '一个插件，四个功能。在这里统一控制每一项开关；改动立即生效，并保存在本机。',
  'overview.hint': '功能开关',
  'overview.loading': '正在读取开关状态…',
  'overview.foot': '开关保存在 DSH 数据目录的 betterdsh/settings.json 中，重启 DSH 后保持；切换会立即作用于当前进程。',
  'overview.open': '打开面板',
  'overview.on': '已开启',
  'overview.off': '已关闭',
  'overview.switching': '切换中…',
  'overview.switchAria': '切换「{title}」',
  'error.offline': '无法连接 BetterDSH 宿主：{message}',
  'error.save': '保存开关失败：{message}',
  'context.title': '跨对话上下文注入',
  'context.desc': '启用后，智能体可以按你的描述查找其他对话，并向其中注入上下文。',
  'context.tools': '可用工具',
  'context.find': 'session_find —— 按描述查找候选对话（只读），匹配标题、工作区路径和最近的人工消息。',
  'context.inject': 'session_inject_context —— 向选定的对话注入文本；可唤醒目标，也可静默写入。',
  'context.note': '仅在用户明确要求时使用。关闭后，这两个工具会从智能体可用工具中注销。',
  'context.modeSection': '默认注入模式',
  'context.modeDesc': '选择智能体调用 session_inject_context 且没有指定 wake 时的默认行为。只有你明确要求时，单次调用才会使用另一种模式覆盖这个默认值。',
  'context.mode.wake': '发送消息（唤醒）',
  'context.mode.wakeDesc': '空闲目标会开始新的一轮；运行中的目标在下一个输入边界以 steer 方式收到这段上下文。',
  'context.mode.silent': '静默注入（不唤醒）',
  'context.mode.silentDesc': '只把上下文写入目标收件箱，不开始新一轮；空闲目标在下次被唤醒时读取，取消可能丢弃该上下文。',
  'context.mode.saving': '保存中…',
  'context.mode.error': '保存默认模式失败：{message}',
  'overview.cardMode': '默认模式：{mode}',
  'card.screenshot.desc': '监听 Windows 剪贴板中的新截图，并在 DSH 右上角提示加入当前对话；确认前不会发送。',
  'card.cleaner.desc': '归档或彻底删除对话，并可在清理面板中批量管理。关闭时，清理面板、菜单项和删除接口一并停用。',
  'card.completion.desc': 'DSH 正常完成一次回复后，在右上角弹出一次完成播报。打开面板可选择完成时是否同时播放一段提示音。',
  'overview.cardCompletionSound': '完成提示音：{state}',
  'overview.cardCompletionSoundPaused': '完成提示音：{state}（暂停播报期间不生效）',
  'overview.soundOn': '开启',
  'overview.soundOff': '关闭',
  'card.contextBridge.desc': '让智能体按你的描述找到其他对话，并把上下文注入过去。',
}

const SHELL_CSS = `
.dsh-bd-shell{display:flex;height:100%;min-height:0;background:var(--dsw-alias-bg-base);color:var(--dsw-alias-label-primary);font-family:inherit}
.dsh-bd-shell *{box-sizing:border-box}
.dsh-bd-rail{flex:0 0 224px;width:224px;height:100%;overflow-y:auto;padding:18px 12px 24px;border-right:1px solid var(--dsw-alias-border-l1);background:var(--dsw-alias-bg-layer-1)}
.dsh-bd-rail-head{display:flex;align-items:center;gap:9px;padding:2px 8px 18px;font-size:15px;line-height:1.4;font-weight:650;letter-spacing:-.01em;color:var(--dsw-alias-label-primary)}
.dsh-bd-rail-head-icon{display:grid;place-items:center;width:24px;height:24px;color:var(--dsw-alias-brand-primary)}
.dsh-bd-nav{display:flex;flex-direction:column;gap:3px}
.dsh-bd-nav-item{display:flex;align-items:center;gap:9px;width:100%;min-height:34px;padding:7px 9px;border:0;border-radius:9px;background:transparent;color:var(--dsw-alias-label-secondary);font:inherit;font-size:13px;line-height:1.4;text-align:left;cursor:pointer;box-sizing:border-box}
.dsh-bd-nav-item:hover{background:var(--dsw-alias-bg-layer-2);color:var(--dsw-alias-label-primary)}
.dsh-bd-nav-item[data-active="true"]{background:color-mix(in srgb,var(--dsw-alias-brand-primary) 12%,transparent);color:var(--dsw-alias-label-primary);font-weight:600}
.dsh-bd-nav-item:focus-visible,.dsh-bd-link:focus-visible,.dsh-bd-switch:focus-visible,.dsh-bd-mode:focus-visible{outline:2px solid var(--dsw-alias-brand-primary);outline-offset:2px}
.dsh-bd-nav-icon{display:grid;place-items:center;width:20px;height:20px;flex:0 0 auto;color:var(--dsw-alias-brand-primary)}
.dsh-bd-nav-item[data-active="false"] .dsh-bd-nav-icon{color:inherit}
.dsh-bd-content{flex:1 1 auto;min-width:0;height:100%;min-height:0;overflow:hidden}
.dsh-bd-overview{height:100%;overflow-y:auto;padding:34px 32px 72px}
.dsh-bd-overview-inner{max-width:920px;margin:0 auto}
.dsh-bd-hero{display:flex;align-items:flex-start;gap:15px}
.dsh-bd-hero-icon{display:grid;place-items:center;width:46px;height:46px;flex:0 0 auto;border:1px solid var(--dsw-alias-border-l1);border-radius:13px;background:var(--dsw-alias-bg-layer-2);color:var(--dsw-alias-brand-primary)}
.dsh-bd-title{margin:0;font-size:24px;line-height:1.25;font-weight:650;letter-spacing:-.01em;color:var(--dsw-alias-label-primary)}
.dsh-bd-subtitle{max-width:680px;margin:9px 0 0;font-size:13px;line-height:1.75;color:var(--dsw-alias-label-secondary)}
.dsh-bd-banner{margin-top:16px;padding:10px 13px;border:1px solid color-mix(in srgb,var(--dsw-alias-state-error-primary) 36%,transparent);border-radius:10px;background:color-mix(in srgb,var(--dsw-alias-state-error-primary) 8%,transparent);font-size:12.5px;line-height:1.6;color:var(--dsw-alias-state-error-primary);word-break:break-word}
.dsh-bd-section{margin:28px 2px 10px;font-size:13px;line-height:1.5;font-weight:600;letter-spacing:.01em;color:var(--dsw-alias-label-secondary)}
.dsh-bd-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:14px}
.dsh-bd-card{display:flex;flex-direction:column;gap:13px;min-width:0;padding:16px;border:1px solid var(--dsw-alias-border-l1);border-radius:14px;background:var(--dsw-alias-bg-layer-1)}
.dsh-bd-card[data-enabled="false"]{background:var(--dsw-alias-bg-layer-1);border-color:var(--dsw-alias-border-l1)}
.dsh-bd-card-head{display:flex;align-items:flex-start;gap:12px;min-width:0}
.dsh-bd-card-icon{display:grid;place-items:center;width:38px;height:38px;flex:0 0 auto;border:1px solid var(--dsw-alias-border-l1);border-radius:11px;background:var(--dsw-alias-bg-layer-2);color:var(--dsw-alias-brand-primary)}
.dsh-bd-card-title{margin:1px 0 0;font-size:14.5px;line-height:1.4;font-weight:650;color:var(--dsw-alias-label-primary)}
.dsh-bd-card-desc{margin:5px 0 0;font-size:12.5px;line-height:1.68;color:var(--dsw-alias-label-secondary)}
.dsh-bd-card-note{margin:6px 0 0;font-size:12px;line-height:1.55;font-weight:550;color:var(--dsw-alias-label-primary)}
.dsh-bd-card-foot{display:flex;align-items:center;justify-content:space-between;gap:12px;margin-top:auto;padding-top:2px}
.dsh-bd-card-status{display:flex;align-items:center;gap:7px;font-size:12px;line-height:1.5;color:var(--dsw-alias-label-secondary)}
.dsh-bd-card-status-dot{width:7px;height:7px;flex:0 0 auto;border-radius:50%;background:var(--dsw-alias-state-idle-primary)}
.dsh-bd-card-status[data-on="true"] .dsh-bd-card-status-dot{background:var(--dsw-alias-state-success-primary)}
.dsh-bd-card-controls{display:flex;align-items:center;gap:12px;flex:0 0 auto}
.dsh-bd-link{border:0;background:transparent;padding:2px 0;color:var(--dsw-alias-brand-primary);font:inherit;font-size:12px;line-height:1.5;font-weight:550;cursor:pointer}
.dsh-bd-link:hover{text-decoration:underline}
.dsh-bd-switch{position:relative;display:inline-block;width:40px;height:24px;flex:0 0 auto;padding:0;border:1px solid var(--dsw-alias-border-l2);border-radius:999px;background:var(--dsw-alias-bg-layer-2);cursor:pointer;transition:background .16s ease,border-color .16s ease}
.dsh-bd-switch[data-on="true"]{border-color:transparent;background:var(--dsw-alias-brand-primary)}
.dsh-bd-switch:disabled{opacity:.55;cursor:default}
.dsh-bd-switch-thumb{position:absolute;top:2px;left:2px;width:18px;height:18px;border-radius:50%;background:#fff;box-shadow:0 1px 2px rgba(0,0,0,.22);transition:transform .16s ease}
.dsh-bd-switch[data-on="true"] .dsh-bd-switch-thumb{transform:translateX(16px)}
.dsh-bd-foot{margin:20px 2px 0;font-size:12px;line-height:1.7;color:var(--dsw-alias-label-secondary)}
.dsh-bd-info{max-width:780px;margin:0 auto;padding:36px 32px 72px}
.dsh-bd-info-box{display:flex;gap:14px;align-items:flex-start;margin-top:22px}
.dsh-bd-info-icon{display:grid;place-items:center;width:46px;height:46px;flex:0 0 auto;border:1px solid var(--dsw-alias-border-l1);border-radius:13px;background:var(--dsw-alias-bg-layer-2);color:var(--dsw-alias-brand-primary)}
.dsh-bd-info-list{margin:10px 0 0;padding:0;list-style:none;display:flex;flex-direction:column;gap:8px;font-size:13px;line-height:1.65;color:var(--dsw-alias-label-secondary)}
.dsh-bd-info-list li{padding:9px 12px;border:1px solid var(--dsw-alias-border-l1);border-radius:10px;background:var(--dsw-alias-bg-layer-1)}
.dsh-bd-info-note{margin:14px 0 0;font-size:12.5px;line-height:1.7;color:var(--dsw-alias-label-secondary)}
.dsh-bd-mode-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:12px;margin-top:10px}
.dsh-bd-mode{appearance:none;position:relative;display:flex;flex-direction:column;gap:6px;min-width:0;padding:14px 15px;border:1px solid var(--dsw-alias-border-l1);border-radius:12px;background:var(--dsw-alias-bg-layer-1);color:var(--dsw-alias-label-primary);font:inherit;text-align:left;cursor:pointer;box-sizing:border-box}
.dsh-bd-mode:hover:not(:disabled){border-color:color-mix(in srgb,var(--dsw-alias-brand-primary) 42%,transparent)}
.dsh-bd-mode[data-selected="true"]{border-color:var(--dsw-alias-brand-primary);background:color-mix(in srgb,var(--dsw-alias-brand-primary) 7%,var(--dsw-alias-bg-layer-1))}
.dsh-bd-mode:disabled{opacity:.58;cursor:default}
.dsh-bd-mode-head{display:flex;align-items:center;gap:9px}
.dsh-bd-mode-radio{width:16px;height:16px;flex:0 0 auto;display:grid;place-items:center;border:1.5px solid var(--dsw-alias-border-l2);border-radius:50%;box-sizing:border-box}
.dsh-bd-mode[data-selected="true"] .dsh-bd-mode-radio{border-color:var(--dsw-alias-brand-primary)}
.dsh-bd-mode[data-selected="true"] .dsh-bd-mode-radio::after{content:'';width:8px;height:8px;border-radius:50%;background:var(--dsw-alias-brand-primary)}
.dsh-bd-mode-title{margin:0;font-size:13.5px;line-height:1.45;font-weight:600;color:var(--dsw-alias-label-primary)}
.dsh-bd-mode-desc{margin:0;font-size:12.5px;line-height:1.65;color:var(--dsw-alias-label-secondary)}
.dsh-bd-mode-saving{margin:9px 2px 0;font-size:12px;line-height:1.5;color:var(--dsw-alias-label-secondary)}
.dsh-bd-mode-note{margin:12px 0 0;font-size:12px;line-height:1.7;color:var(--dsw-alias-label-secondary)}
@media (max-width:720px){
  .dsh-bd-shell{flex-direction:column}
  .dsh-bd-rail{flex:0 0 auto;width:100%;height:auto;max-height:44vh;padding:12px 10px 10px;border-right:0;border-bottom:1px solid var(--dsw-alias-border-l1)}
  .dsh-bd-rail-head{padding-bottom:10px}
  .dsh-bd-nav{flex-direction:row;flex-wrap:wrap}
  .dsh-bd-nav-item{width:auto;flex:0 1 auto}
  .dsh-bd-content{flex:1 1 auto;height:auto;min-height:0}
  .dsh-bd-grid{grid-template-columns:1fr}
  .dsh-bd-mode-grid{grid-template-columns:1fr}
  .dsh-bd-overview{padding:24px 16px 56px}
  .dsh-bd-info{padding:24px 16px 56px}
}
@media (prefers-reduced-motion:reduce){
  .dsh-bd-switch,.dsh-bd-switch-thumb{transition:none}
}
`

function createSignal(initial) {
  let value = initial
  const listeners = new Set()
  return {
    get: () => value,
    set: next => {
      value = typeof next === 'function' ? next(value) : next
      for (const listener of listeners) listener()
    },
    subscribe: listener => {
      listeners.add(listener)
      return () => listeners.delete(listener)
    },
  }
}

function useSignal(signal) {
  return React.useSyncExternalStore(signal.subscribe, signal.get, signal.get)
}

function createFeatureFeed() {
  const store = createSignal({
    loaded: false,
    error: null,
    features: { ...DEFAULT_FEATURES },
    contextMode: DEFAULT_CONTEXT_MODE,
    completionSound: DEFAULT_COMPLETION_SOUND,
  })
  let version = 0

  async function readResponse(response) {
    let data = null
    try { data = await response.json() } catch { data = null }
    if (!response.ok) {
      const message = data && (data.error || data.message) ? String(data.error || data.message) : `HTTP ${response.status}`
      const error = new Error(message)
      error.status = response.status
      throw error
    }
    if (!data) throw new Error('empty response')
    return data
  }

  function normalizedFeatures(source) {
    const next = { ...DEFAULT_FEATURES }
    if (source && typeof source === 'object') {
      for (const key of FEATURES) {
        if (typeof source[key] === 'boolean') next[key] = source[key]
      }
    }
    return next
  }

  function normalizedContextMode(value) {
    return CONTEXT_MODES.includes(value) ? value : DEFAULT_CONTEXT_MODE
  }

  function normalizedCompletionSound(value) {
    return value === true
  }

  async function refresh() {
    const startedAt = version
    try {
      const response = await fetch('/api/betterdsh/state', { credentials: 'same-origin', cache: 'no-store' })
      const data = await readResponse(response)
      if (startedAt !== version) return
      const current = store.get()
      const next = normalizedFeatures(data.features)
      const nextMode = normalizedContextMode(data.contextMode)
      const nextSound = normalizedCompletionSound(data.completionSound)
      if (current.loaded && current.error === null
        && JSON.stringify(current.features) === JSON.stringify(next)
        && current.contextMode === nextMode
        && current.completionSound === nextSound) return
      store.set({ loaded: true, error: null, features: next, contextMode: nextMode, completionSound: nextSound })
    } catch (reason) {
      if (startedAt !== version) return
      const current = store.get()
      store.set({ ...current, error: reason instanceof Error ? reason.message : String(reason) })
    }
  }

  async function setFeature(key, enabled) {
    version += 1
    const startedAt = version
    const response = await fetch('/api/betterdsh/features', {
      method: 'POST',
      credentials: 'same-origin',
      cache: 'no-store',
      headers: { 'content-type': 'application/json' },
      body: JSON.stringify({ feature: key, enabled }),
    })
    const data = await readResponse(response)
    if (startedAt === version) {
      if (data.ok !== true || !data.features) throw new Error('invalid settings response')
      store.set({
        loaded: true,
        error: null,
        features: normalizedFeatures(data.features),
        contextMode: normalizedContextMode(data.contextMode),
        completionSound: typeof data.completionSound === 'boolean'
          ? data.completionSound
          : store.get().completionSound,
      })
    }
    return store.get()
  }

  async function setContextMode(mode) {
    version += 1
    const startedAt = version
    const response = await fetch('/api/betterdsh/context-mode', {
      method: 'POST',
      credentials: 'same-origin',
      cache: 'no-store',
      headers: { 'content-type': 'application/json' },
      body: JSON.stringify({ mode }),
    })
    const data = await readResponse(response)
    if (startedAt === version) {
      if (data.ok !== true || !CONTEXT_MODES.includes(data.contextMode)) {
        throw new Error('invalid context mode response')
      }
      const current = store.get()
      store.set({
        loaded: true,
        error: null,
        features: normalizedFeatures(data.features ?? current.features),
        contextMode: data.contextMode,
        completionSound: typeof data.completionSound === 'boolean'
          ? data.completionSound
          : current.completionSound,
      })
    }
    return store.get()
  }

  return { store, refresh, setFeature, setContextMode, get: () => store.get() }
}

function BetterDshGlyph({ size = 20 }) {
  return h('svg', { width: size, height: size, viewBox: '0 0 24 24', fill: 'none', 'aria-hidden': true },
    h('rect', { x: 3.5, y: 3.5, width: 8, height: 8, rx: 2.4, fill: 'currentColor' }),
    h('rect', { x: 13, y: 3.5, width: 8, height: 8, rx: 2.4, fill: 'currentColor', opacity: .62 }),
    h('rect', { x: 3.5, y: 13, width: 8, height: 8, rx: 2.4, fill: 'currentColor', opacity: .62 }),
    h('rect', { x: 13, y: 13, width: 8, height: 8, rx: 2.4, fill: 'currentColor', opacity: .32 }),
  )
}

function ContextBridgeGlyph({ size = 20 }) {
  return h('svg', { width: size, height: size, viewBox: '0 0 24 24', fill: 'none', 'aria-hidden': true },
    h('path', { d: 'M5.4 4.5h8.2a2.9 2.9 0 0 1 2.9 2.9v4.1a2.9 2.9 0 0 1-2.9 2.9h-4l-3.2 2.4-.7-2.4H5.4a2.9 2.9 0 0 1-2.9-2.9V7.4a2.9 2.9 0 0 1 2.9-2.9Z', stroke: 'currentColor', strokeWidth: 1.7, strokeLinejoin: 'round' }),
    h('path', { d: 'M9.4 16v2.3a2.6 2.6 0 0 0 2.6 2.6h4.6l2.5 1.7-.4-1.7h.4a2.6 2.6 0 0 0 2.6-2.6v-3.2a2.6 2.6 0 0 0-2.6-2.6h-2.8', stroke: 'currentColor', strokeWidth: 1.7, strokeLinecap: 'round', strokeLinejoin: 'round' }),
    h('path', { d: 'M9.6 9.4h5.2M9.1 12h3.6', stroke: 'currentColor', strokeWidth: 1.6, strokeLinecap: 'round' }),
  )
}

function BetterDshPanelIcon({ size = 20, active = false }) {
  return h(BetterDshGlyph, { size })
}

function createRegistrar(ctx) {
  const registrations = []
  const fakeSlots = {
    inject(_key, callback) {
      const result = callback()
      return typeof result === 'function' ? result : () => {}
    },
    register(options, component) {
      registrations.push({ options, component })
      return () => {}
    },
  }
  const proxy = new Proxy(ctx, {
    get(target, prop) {
      if (prop === 'slots') return fakeSlots
      const value = Reflect.get(target, prop, target)
      return typeof value === 'function' ? value.bind(target) : value
    },
  })
  return { registrations, proxy }
}

function gateComponent(featureFeed, featureKey, Component) {
  return function BetterDshGatedComponent(props) {
    const state = useSignal(featureFeed.store)
    if (!state.features[featureKey]) return null
    return h(Component, props)
  }
}

return {
  inject: ['slots', 'locale', 'sessions', 'uiWorkspace'],
  apply(ctx) {
    const sessions = ctx.get('sessions')
    const uiWorkspace = ctx.get('uiWorkspace')
    if (!sessions?.list || !uiWorkspace) return

    ctx.effect(
      () => ctx.locale.register(NS, { en: EN, zh: ZH }),
      'betterdsh: dictionaries',
    )

    const featureFeed = createFeatureFeed()
    const tScreenshot = ctx.locale.bind('dsh-screenshot-inbox')
    const tCleaner = ctx.locale.bind('dsh-session-cleaner')
    const tCompletion = ctx.locale.bind('dsh-completion-announcer')
    const tBetter = ctx.locale.bind(NS)

    function capture(createFeature) {
      const collector = createRegistrar(ctx)
      createFeature(require).apply(collector.proxy)
      return collector.registrations
    }

    const screenshotRegs = capture(createScreenshotFeature)
    const cleanerRegs = capture(createCleanerFeature)
    const completionRegs = capture(createCompletionFeature)

    function findReg(regs, predicate, label) {
      const registration = regs.find(({ options }) => predicate(options))
      if (!registration) throw new Error(`betterdsh: missing registration: ${label}`)
      return registration
    }

    const screenshotMain = findReg(screenshotRegs, options => options.name === 'main' && options.key === 'screenshot-inbox', 'screenshot main')
    const screenshotSidebar = findReg(screenshotRegs, options => options.name === 'sidebar.panellist' && options.id === 'screenshot-inbox', 'screenshot sidebar')
    const screenshotOverlay = findReg(screenshotRegs, options => options.name === 'shell.overlay' && options.id === 'screenshot-inbox.prompt', 'screenshot prompt')

    const completionMain = findReg(completionRegs, options => options.name === 'main' && options.key === 'completion-announcer', 'completion main')
    const completionSidebar = findReg(completionRegs, options => options.name === 'sidebar.panellist' && options.id === 'completion-announcer', 'completion sidebar')
    const completionOverlay = findReg(completionRegs, options => options.name === 'shell.overlay' && options.id === 'completion-announcer.popup', 'completion popup')

    const cleanerMain = findReg(cleanerRegs, options => options.name === 'main' && options.key === 'session-cleaner', 'cleaner main')
    const cleanerSidebar = findReg(cleanerRegs, options => options.name === 'sidebar.panellist' && options.id === 'session-cleaner', 'cleaner sidebar')
    const cleanerDialog = findReg(cleanerRegs, options => options.name === 'shell.overlay' && options.id === 'session-cleaner.action-dialog', 'cleaner dialog')
    const cleanerMenuArchive = findReg(cleanerRegs, options => options.name === 'sidebar.workspaces.session.menu.item' && options.id === 'archive', 'cleaner archive menu')
    const cleanerMenuDelete = findReg(cleanerRegs, options => options.name === 'sidebar.workspaces.session.menu.item' && options.id === 'session-cleaner.delete', 'cleaner delete menu')

    const iconByFeature = {
      screenshot: screenshotSidebar.component,
      cleaner: cleanerSidebar.component,
      completion: completionSidebar.component,
      contextBridge: ContextBridgeGlyph,
    }

    function titleFor(feature) {
      if (feature === 'screenshot') return tScreenshot('panel.title')
      if (feature === 'cleaner') return tCleaner('panel.title')
      if (feature === 'completion') return tCompletion('panel.title')
      return tBetter('context.title')
    }

    function releaseSlotHandle(handle) {
      try {
        if (typeof handle === 'function') handle()
        else if (handle && typeof handle.dispose === 'function') handle.dispose()
      } catch (reason) {
        console.warn('[betterdsh] failed to release a slot registration', reason)
      }
    }

    // The old screenshot/completion prompt overlays are safe to wrap with a
    // render-time gate: their slot identities do not shadow native UI.
    ctx.slots.inject('shell.overlay', () => ctx.slots.register(
      screenshotOverlay.options,
      gateComponent(featureFeed, 'screenshot', screenshotOverlay.component),
    ))
    ctx.slots.inject('shell.overlay', () => ctx.slots.register(
      completionOverlay.options,
      gateComponent(featureFeed, 'completion', completionOverlay.component),
    ))
    ctx.slots.inject('shell.overlay', () => ctx.slots.register(
      cleanerDialog.options,
      gateComponent(featureFeed, 'cleaner', cleanerDialog.component),
    ))

    // The archive menu entry overrides a native item, so when the feature is
    // off it must be unregistered instead of merely rendering null.
    function mountOnlyWhenEnabled(featureKey, ownerName, registration, label) {
      let disposeHandle = null
      ctx.effect(() => {
        const sync = () => {
          const enabled = featureFeed.store.get().features[featureKey]
          if (enabled && disposeHandle === null) {
            const wrapped = gateComponent(featureFeed, featureKey, registration.component)
            disposeHandle = ctx.slots.inject(ownerName, () => ctx.slots.register(registration.options, wrapped))
          } else if (!enabled && disposeHandle !== null) {
            const handle = disposeHandle
            disposeHandle = null
            releaseSlotHandle(handle)
          }
        }
        sync()
        return featureFeed.store.subscribe(sync)
      }, `betterdsh: ${label}`)
    }

    mountOnlyWhenEnabled('cleaner', 'sidebar.workspaces.session.menu.item', cleanerMenuArchive, 'cleaner archive menu')
    mountOnlyWhenEnabled('cleaner', 'sidebar.workspaces.session.menu.item', cleanerMenuDelete, 'cleaner delete menu')

    ctx.effect(() => {
      let stopped = false
      const tick = () => {
        if (!stopped) void featureFeed.refresh()
      }
      tick()
      const timer = setInterval(tick, 1200)
      window.addEventListener('focus', tick)
      window.addEventListener('betterdsh:settings-changed', tick)
      const onVisibility = () => {
        if (document.visibilityState === 'visible') tick()
      }
      document.addEventListener('visibilitychange', onVisibility)
      return () => {
        stopped = true
        clearInterval(timer)
        window.removeEventListener('focus', tick)
        window.removeEventListener('betterdsh:settings-changed', tick)
        document.removeEventListener('visibilitychange', onVisibility)
      }
    }, 'betterdsh: feature state polling')

    function FeatureCard({ feature, state, busy, disabled, onToggle, onOpen, t }) {
      const enabled = state.features[feature] === true
      const Icon = iconByFeature[feature]
      const note = feature === 'contextBridge'
        ? h('p', { className: 'dsh-bd-card-note' },
            t('overview.cardMode', {
              mode: t(state.contextMode === 'silent' ? 'context.mode.silent' : 'context.mode.wake'),
            }))
        : feature === 'completion'
          ? h('p', { className: 'dsh-bd-card-note' },
              t(!enabled && state.completionSound ? 'overview.cardCompletionSoundPaused' : 'overview.cardCompletionSound', {
                state: t(state.completionSound ? 'overview.soundOn' : 'overview.soundOff'),
              }))
          : null
      return h('article', { className: 'dsh-bd-card', 'data-feature': feature, 'data-enabled': enabled ? 'true' : 'false' },
        h('div', { className: 'dsh-bd-card-head' },
          h('div', { className: 'dsh-bd-card-icon', 'aria-hidden': true }, h(Icon, { size: 22, active: false })),
          h('div', { style: { minWidth: 0 } },
            h('h2', { className: 'dsh-bd-card-title' }, titleFor(feature)),
            h('p', { className: 'dsh-bd-card-desc' }, t(`card.${feature}.desc`)),
            note,
          ),
        ),
        h('div', { className: 'dsh-bd-card-foot' },
          h('div', { className: 'dsh-bd-card-status', 'data-on': enabled ? 'true' : 'false' },
            h('span', { className: 'dsh-bd-card-status-dot', 'aria-hidden': true }),
            h('span', null, busy === feature ? t('overview.switching') : enabled ? t('overview.on') : t('overview.off')),
          ),
          h('div', { className: 'dsh-bd-card-controls' },
            enabled
              ? h('button', { type: 'button', className: 'dsh-bd-link', onClick: () => onOpen(feature) }, t('overview.open'))
              : null,
            h('button', {
              type: 'button',
              role: 'switch',
              className: 'dsh-bd-switch',
              'aria-checked': enabled,
              'aria-label': t('overview.switchAria', { title: titleFor(feature) }),
              'data-on': enabled ? 'true' : 'false',
              disabled: disabled || busy !== null,
              onClick: () => onToggle(feature),
            }, h('span', { className: 'dsh-bd-switch-thumb', 'aria-hidden': true })),
          ),
        ),
      )
    }

    function ContextBridgeInfo({ t, state, modeBusy, modeError, onModeChange }) {
      const selectedMode = CONTEXT_MODES.includes(state.contextMode) ? state.contextMode : DEFAULT_CONTEXT_MODE
      const modeDisabled = modeBusy || !state.loaded || Boolean(state.error)
      return h('div', { className: 'dsh-bd-info' },
        h('div', { className: 'dsh-bd-hero' },
          h('div', { className: 'dsh-bd-hero-icon', 'aria-hidden': true }, h(ContextBridgeGlyph, { size: 26 })),
          h('div', { style: { minWidth: 0 } },
            h('h1', { className: 'dsh-bd-title' }, t('context.title')),
            h('p', { className: 'dsh-bd-subtitle' }, t('context.desc')),
          ),
        ),
        h('h2', { className: 'dsh-bd-section' }, t('context.modeSection')),
        h('p', { className: 'dsh-bd-subtitle' }, t('context.modeDesc')),
        h('div', {
          className: 'dsh-bd-mode-grid',
          role: 'radiogroup',
          'aria-label': t('context.modeSection'),
        },
          CONTEXT_MODES.map(mode => h('button', {
            key: mode,
            type: 'button',
            role: 'radio',
            className: 'dsh-bd-mode',
            'aria-checked': selectedMode === mode,
            'data-mode': mode,
            'data-selected': selectedMode === mode ? 'true' : 'false',
            disabled: modeDisabled,
            onClick: () => onModeChange(mode),
          },
            h('span', { className: 'dsh-bd-mode-head' },
              h('span', { className: 'dsh-bd-mode-radio', 'aria-hidden': true }),
              h('span', { className: 'dsh-bd-mode-title' },
                t(mode === 'silent' ? 'context.mode.silent' : 'context.mode.wake')),
            ),
            h('span', { className: 'dsh-bd-mode-desc' },
              t(mode === 'silent' ? 'context.mode.silentDesc' : 'context.mode.wakeDesc')),
          )),
        ),
        modeBusy
          ? h('p', { className: 'dsh-bd-mode-saving' }, t('context.mode.saving'))
          : null,
        modeError
          ? h('div', { className: 'dsh-bd-banner', role: 'alert' }, modeError)
          : null,
        h('h2', { className: 'dsh-bd-section' }, t('context.tools')),
        h('ul', { className: 'dsh-bd-info-list' },
          h('li', null, t('context.find')),
          h('li', null, t('context.inject')),
        ),
        h('p', { className: 'dsh-bd-info-note' }, t('context.note')),
      )
    }

    function BetterDshPanel(props) {
      const t = props.t || tBetter
      const state = useSignal(featureFeed.store)
      const [tab, setTab] = React.useState('overview')
      const [busy, setBusy] = React.useState(null)
      const [saveError, setSaveError] = React.useState(null)
      const [modeBusy, setModeBusy] = React.useState(false)
      const [modeError, setModeError] = React.useState(null)

      React.useEffect(() => {
        if (tab !== 'overview' && !state.features[tab]) setTab('overview')
      }, [tab, state.features.screenshot, state.features.cleaner, state.features.completion, state.features.contextBridge])

      async function toggleFeature(feature) {
        if (busy !== null) return
        setBusy(feature)
        setSaveError(null)
        try {
          await featureFeed.setFeature(feature, !featureFeed.get().features[feature])
        } catch (reason) {
          const message = reason instanceof Error ? reason.message : String(reason)
          setSaveError(t('error.save', { message }))
        } finally {
          setBusy(null)
        }
      }

      async function changeContextMode(mode) {
        if (modeBusy || featureFeed.get().contextMode === mode) return
        setModeBusy(true)
        setModeError(null)
        try {
          await featureFeed.setContextMode(mode)
        } catch (reason) {
          const message = reason instanceof Error ? reason.message : String(reason)
          setModeError(t('context.mode.error', { message }))
        } finally {
          setModeBusy(false)
        }
      }

      const visibleFeatures = FEATURES.filter(feature => state.features[feature])
      const controlsDisabled = !state.loaded || Boolean(state.error)

      function overview() {
        return h('div', { className: 'dsh-bd-overview' },
          h('div', { className: 'dsh-bd-overview-inner' },
            h('header', { className: 'dsh-bd-hero' },
              h('div', { className: 'dsh-bd-hero-icon', 'aria-hidden': true }, h(BetterDshGlyph, { size: 26 })),
              h('div', { style: { minWidth: 0 } },
                h('h1', { className: 'dsh-bd-title' }, t('hero.title')),
                h('p', { className: 'dsh-bd-subtitle' }, t('hero.subtitle')),
              ),
            ),
            state.error
              ? h('div', { className: 'dsh-bd-banner', role: 'alert' }, t('error.offline', { message: state.error }))
              : null,
            saveError
              ? h('div', { className: 'dsh-bd-banner', role: 'alert' }, saveError)
              : null,
            h('h2', { className: 'dsh-bd-section' }, state.loaded ? t('overview.hint') : t('overview.loading')),
            h('div', { className: 'dsh-bd-grid' },
              FEATURES.map(feature => h(FeatureCard, {
                key: feature,
                feature,
                state,
                busy,
                disabled: controlsDisabled,
                onToggle: toggleFeature,
                onOpen: key => { if (key !== 'overview') setTab(key) },
                t,
              })),
            ),
            h('p', { className: 'dsh-bd-foot' }, t('overview.foot')),
          ),
        )
      }

      function activeContent() {
        if (tab === 'screenshot') {
          return h(screenshotMain.component, { ...props, ...props.screenshotProps, t: tScreenshot })
        }
        if (tab === 'cleaner') {
          return h(cleanerMain.component, { ...props, ...props.cleanerProps, t: tCleaner })
        }
        if (tab === 'completion') {
          return h(completionMain.component, { ...props, ...props.completionProps, t: tCompletion })
        }
        if (tab === 'contextBridge') {
          return h(ContextBridgeInfo, {
            t,
            state,
            modeBusy,
            modeError,
            onModeChange: changeContextMode,
          })
        }
        return overview()
      }

      return h('div', { className: 'dsh-bd-shell' },
        h('style', null, SHELL_CSS),
        h('nav', { className: 'dsh-bd-rail', 'aria-label': t('nav.label') },
          h('div', { className: 'dsh-bd-rail-head' },
            h('span', { className: 'dsh-bd-rail-head-icon', 'aria-hidden': true }, h(BetterDshGlyph, { size: 23 })),
            h('span', null, 'BetterDSH'),
          ),
          h('div', { className: 'dsh-bd-nav' },
            h('button', {
              type: 'button',
              className: 'dsh-bd-nav-item',
              'data-active': tab === 'overview' ? 'true' : 'false',
              onClick: () => setTab('overview'),
            },
              h('span', { className: 'dsh-bd-nav-icon', 'aria-hidden': true }, h(BetterDshGlyph, { size: 18 })),
              h('span', null, t('nav.overview')),
            ),
            visibleFeatures.map(feature => {
              const Icon = iconByFeature[feature]
              return h('button', {
                key: feature,
                type: 'button',
                className: 'dsh-bd-nav-item',
                'data-active': tab === feature ? 'true' : 'false',
                onClick: () => setTab(feature),
              },
                h('span', { className: 'dsh-bd-nav-icon', 'aria-hidden': true }, h(Icon, { size: 18, active: tab === feature })),
                h('span', null, titleFor(feature)),
              )
            }),
          ),
        ),
        h('div', { className: 'dsh-bd-content' }, activeContent()),
      )
    }

    // A single sidebar entry and one main panel replace the three old ones.
    ctx.slots.inject('sidebar.panellist', () => ctx.slots.register({
      name: 'sidebar.panellist',
      id: 'betterdsh',
      order: 10,
      label: () => tBetter('hero.title'),
      locale: NS,
    }, BetterDshPanelIcon))

    ctx.slots.inject('main', () => ctx.slots.register({
      name: 'main',
      key: 'betterdsh',
      locale: NS,
      inject: () => ({
        screenshotProps: screenshotMain.options.inject(),
        cleanerProps: cleanerMain.options.inject(),
        completionProps: completionMain.options.inject(),
      }),
    }, BetterDshPanel))
  },
}
