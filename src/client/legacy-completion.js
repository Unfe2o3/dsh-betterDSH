function createCompletionFeature(require) {
    const React = require('react')
    const h = React.createElement
    const NS = 'dsh-completion-announcer'
    const API = '/api/completion-announcer'
    const SOUND_URL = `${API}/sound.wav?v=1`
    const POLL_MS = 700

    const EN = {
      'panel.title': 'Completion alerts',
      'panel.desc': 'Whenever DSH finishes a reply normally, a completion pop-up appears once in the top-right corner. Choose below whether it also plays a short sound. Subagent sessions do not trigger it.',
      'panel.statusOn': 'Listening for completed outputs',
      'panel.statusOnHint': 'When DSH finishes an output, you will get one pop-up in the top-right corner.',
      'panel.statusOff': 'Alerts are paused',
      'panel.statusOffHint': 'DSH still works normally; completion pop-ups are just hidden.',
      'panel.statusOffline': 'Cannot reach the DSH host',
      'panel.statusOfflineHint': '{message} · Retrying automatically.',
      'panel.connecting': 'Connecting to completion alerts…',
      'panel.connectingHint': 'This usually takes only a moment.',
      'panel.pause': 'Pause alerts',
      'panel.resume': 'Resume alerts',
      'panel.saving': 'Saving…',
      'panel.retry': 'Retry',
      'panel.test': 'Preview pop-up',
      'sound.title': 'Completion sound',
      'sound.descOn': 'Plays a short chime when DSH finishes an output normally.',
      'sound.descOff': 'Off — completions only show the pop-up. Turn it on to hear a short chime when an output finishes.',
      'sound.on': 'On',
      'sound.off': 'Off',
      'sound.toggleAria': 'Play a sound when an output completes',
      'sound.test': 'Test sound',
      'sound.testing': 'Playing…',
      'sound.lastPlayed': 'Last played at {time}',
      'panel.history': 'Recent alerts',
      'panel.historyCount': '{count} shown',
      'panel.emptyTitle': 'No completion alerts yet',
      'panel.emptyDesc': 'Let DSH finish an output. A pop-up will appear at the top right and a record will show here.',
      'panel.historyNote': 'Keeps the latest 20 records from this DSH run. Restarting DSH or reloading the plugin clears the records; the completion switch is saved in the BetterDSH control panel and survives restarts.',
      'item.completed': 'Output complete',
      'item.shortSession': 'Conversation {id}',
      'item.untitled': 'Untitled conversation',
      'popup.title': 'Output complete',
      'popup.body': 'DSH has finished this response. Come back and take a look.',
      'popup.testTitle': 'Preview alert',
      'popup.testBody': 'This is how a completion alert will look.',
      'popup.close': 'Dismiss alert',
      'popup.dismiss': 'Got it',
      'popup.view': 'View conversation',
      'error.requestFailed': 'The request failed ({status}).',
      'error.hostUnreachable': 'Cannot reach the completion alerts plugin host.',
      'error.saveFailed': 'Could not save the alert setting. Please try again.',
      'error.openConversationFailed': 'Could not open this conversation. It may have been archived or removed.',
      'error.soundSaveFailed': 'Could not save the completion sound setting. Please try again.',
      'error.soundPlaybackFailed': 'Could not play the completion sound. Check the system audio output, then try Test sound again.',
    }

    const ZH = {
      'panel.title': '完成播报',
      'panel.desc': '每当 DSH 正常完成一次回复，右上角就会弹出一次完成播报；可在下方选择是否同时播放提示音。子代理会话不会触发。',
      'panel.statusOn': '正在监听输出完成',
      'panel.statusOnHint': '当 DSH 完成一次输出后，右上角会弹出一次播报。',
      'panel.statusOff': '播报已暂停',
      'panel.statusOffHint': 'DSH 仍会正常输出，只是暂时不弹出播报。',
      'panel.statusOffline': '暂时无法连接 DSH 宿主',
      'panel.statusOfflineHint': '{message} · 稍后会自动重试。',
      'panel.connecting': '正在连接完成播报服务…',
      'panel.connectingHint': '通常只需要一小会儿。',
      'panel.pause': '暂停播报',
      'panel.resume': '恢复播报',
      'panel.saving': '保存中…',
      'panel.retry': '重试',
      'panel.test': '试播弹窗',
      'sound.title': '完成提示音',
      'sound.descOn': 'DSH 正常完成一次输出时，播放一段简短的提示音。',
      'sound.descOff': '已关闭——完成时只弹出播报。开启后，完成时会播放一段简短的提示音。',
      'sound.on': '已开启',
      'sound.off': '已关闭',
      'sound.toggleAria': '完成时播放提示音',
      'sound.test': '试听提示音',
      'sound.testing': '播放中…',
      'sound.lastPlayed': '上次播放：{time}',
      'panel.history': '最近播报',
      'panel.historyCount': '最近 {count} 条',
      'panel.emptyTitle': '还没有完成播报',
      'panel.emptyDesc': '让 DSH 完成一次输出，右上角就会弹出播报，这里也会留下一条记录。',
      'panel.historyNote': '只保留本次 DSH 运行期间最近 20 条记录；重启 DSH 或重载插件后会清空。功能开关保存在 BetterDSH 控制面板中，重启后仍保持。',
      'item.completed': '输出完成',
      'item.shortSession': '对话 {id}',
      'item.untitled': '未命名对话',
      'popup.title': '输出完成',
      'popup.body': 'DSH 已完成本次输出，快回来看看吧。',
      'popup.testTitle': '试播弹窗',
      'popup.testBody': '正式的完成播报就是这个样子。',
      'popup.close': '关闭播报',
      'popup.dismiss': '知道了',
      'popup.view': '查看对话',
      'error.requestFailed': '请求失败（{status}）。',
      'error.hostUnreachable': '无法连接完成播报插件宿主。',
      'error.saveFailed': '保存播报设置失败，请重试。',
      'error.openConversationFailed': '无法打开该对话，它可能已被归档或删除。',
      'error.soundSaveFailed': '保存完成提示音设置失败，请重试。',
      'error.soundPlaybackFailed': '提示音播放失败，请检查系统声音输出后再试听一次。',
    }

    const CSS = `
.dsh-ca-overlay{position:fixed;top:calc(var(--dsh-frame-overlay-top,var(--dsh-frame-top-clearance,48px)) + 12px);right:20px;z-index:40;width:min(380px,calc(100vw - 32px));box-sizing:border-box;pointer-events:auto;color:var(--dsw-alias-label-primary);font-family:inherit}
.dsh-ca-card,.dsh-ca-panel,.dsh-ca-card *,.dsh-ca-panel *{box-sizing:border-box}
.dsh-ca-announcer{position:absolute;width:1px;height:1px;padding:0;margin:-1px;overflow:hidden;clip:rect(0,0,0,0);white-space:nowrap;border:0}
.dsh-ca-card{position:relative;display:flex;align-items:flex-start;gap:12px;overflow:hidden;padding:16px 16px 14px;border:1px solid var(--dsw-alias-border-l2);border-radius:16px;background:var(--dsw-alias-bg-overlay);box-shadow:var(--dsw-elevation-prominent,0 8px 26px color-mix(in srgb,var(--dsw-alias-state-idle-primary) 26%,transparent));animation:dsh-ca-enter .2s cubic-bezier(.2,.8,.2,1)}
@keyframes dsh-ca-enter{from{opacity:0;transform:translateY(-8px) scale(.985)}to{opacity:1;transform:none}}
.dsh-ca-card::before{content:"";position:absolute;left:0;top:0;bottom:0;width:3px;background:var(--dsw-alias-state-success-primary)}
.dsh-ca-card[data-kind="test"]::before{background:var(--dsw-alias-brand-primary)}
.dsh-ca-mark{width:38px;height:38px;flex:0 0 auto;display:grid;place-items:center;border-radius:11px;background:color-mix(in srgb,var(--dsw-alias-state-success-primary) 13%,transparent);color:var(--dsw-alias-state-success-primary)}
.dsh-ca-card[data-kind="test"] .dsh-ca-mark{background:color-mix(in srgb,var(--dsw-alias-brand-primary) 11%,transparent);color:var(--dsw-alias-brand-primary)}
.dsh-ca-card-main{flex:1 1 auto;min-width:0}
.dsh-ca-heading{display:flex;align-items:baseline;justify-content:space-between;gap:10px;padding-right:22px}
.dsh-ca-title{margin:0;font-size:15px;line-height:1.4;font-weight:650;color:var(--dsw-alias-label-primary)}
.dsh-ca-at{flex:0 0 auto;font-size:11px;line-height:1.5;color:var(--dsw-alias-label-secondary);font-variant-numeric:tabular-nums}
.dsh-ca-desc{margin:4px 0 0;font-size:12.5px;line-height:1.65;color:var(--dsw-alias-label-secondary)}
.dsh-ca-session{display:flex;align-items:center;gap:6px;margin-top:10px;padding:6px 9px;border:1px solid var(--dsw-alias-border-l1);border-radius:8px;background:var(--dsw-alias-bg-layer-2);font-size:12px;line-height:1.5;color:var(--dsw-alias-label-primary);min-width:0}
.dsh-ca-session svg{flex:0 0 auto;color:var(--dsw-alias-label-secondary)}
.dsh-ca-session-name{min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.dsh-ca-actions{display:flex;justify-content:flex-end;gap:8px;flex-wrap:wrap;margin-top:12px}
.dsh-ca-error{margin:9px 0 0;font-size:12px;line-height:1.55;color:var(--dsw-alias-label-primary)}
.dsh-ca-btn{appearance:none;display:inline-flex;align-items:center;justify-content:center;gap:6px;min-height:32px;padding:5px 13px;border:1px solid var(--dsw-alias-border-l2);border-radius:8px;background:transparent;color:var(--dsw-alias-label-primary);font:inherit;font-size:12px;font-weight:600;line-height:1.4;white-space:nowrap;cursor:pointer}
.dsh-ca-btn:hover:not(:disabled):not([aria-disabled="true"]){background:var(--dsw-alias-bg-layer-2)}
.dsh-ca-btn:focus-visible,.dsh-ca-close:focus-visible,.dsh-ca-switch:focus-visible{outline:2px solid var(--dsw-alias-brand-primary);outline-offset:2px}
.dsh-ca-btn:disabled,.dsh-ca-btn[aria-disabled="true"]{opacity:.55;cursor:default}
.dsh-ca-btn-primary{border-color:var(--dsw-alias-brand-primary);background:var(--dsw-alias-brand-primary);color:var(--dsw-alias-bg-base)}
.dsh-ca-btn-primary:hover:not(:disabled):not([aria-disabled="true"]){background:var(--dsw-alias-brand-primary);opacity:.9}
.dsh-ca-close{position:absolute;top:8px;right:8px;width:28px;height:28px;display:grid;place-items:center;padding:0;border:0;border-radius:8px;background:transparent;color:var(--dsw-alias-label-secondary);font:inherit;font-size:20px;line-height:1;cursor:pointer}
.dsh-ca-close:hover{background:var(--dsw-alias-bg-layer-2);color:var(--dsw-alias-label-primary)}
.dsh-ca-panel{height:100%;overflow-y:auto;background:var(--dsw-alias-bg-base);color:var(--dsw-alias-label-primary);font-family:inherit}
.dsh-ca-page{max-width:880px;margin:0 auto;padding:36px 32px 72px}
.dsh-ca-hero{display:flex;align-items:flex-start;gap:16px}
.dsh-ca-hero-icon{width:46px;height:46px;flex:0 0 auto;display:grid;place-items:center;border:1px solid var(--dsw-alias-border-l1);border-radius:13px;background:var(--dsw-alias-bg-layer-2);color:var(--dsw-alias-brand-primary)}
.dsh-ca-page-title{margin:0;font-size:24px;line-height:1.25;font-weight:650;letter-spacing:-.01em;color:var(--dsw-alias-label-primary)}
.dsh-ca-page-desc{max-width:680px;margin:9px 0 0;font-size:13px;line-height:1.75;color:var(--dsw-alias-label-secondary)}
.dsh-ca-status{display:flex;align-items:center;gap:12px;flex-wrap:wrap;margin-top:22px;padding:14px 14px 14px 16px;border:1px solid var(--dsw-alias-border-l1);border-radius:14px;background:var(--dsw-alias-bg-layer-1)}
.dsh-ca-dot{width:9px;height:9px;flex:0 0 auto;border-radius:50%;background:var(--dsw-alias-state-idle-primary)}
.dsh-ca-status[data-state="on"] .dsh-ca-dot{background:var(--dsw-alias-state-success-primary);box-shadow:0 0 0 3px color-mix(in srgb,var(--dsw-alias-state-success-primary) 18%,transparent)}
.dsh-ca-status[data-state="loading"] .dsh-ca-dot{background:var(--dsw-alias-state-warn-primary);box-shadow:0 0 0 3px color-mix(in srgb,var(--dsw-alias-state-warn-primary) 18%,transparent)}
.dsh-ca-status[data-state="error"] .dsh-ca-dot{background:var(--dsw-alias-state-error-primary);box-shadow:0 0 0 3px color-mix(in srgb,var(--dsw-alias-state-error-primary) 18%,transparent)}
.dsh-ca-status-text{flex:1 1 280px;min-width:0}
.dsh-ca-status-title{font-size:13.5px;line-height:1.45;font-weight:600;color:var(--dsw-alias-label-primary)}
.dsh-ca-status-hint{margin-top:3px;font-size:12px;line-height:1.6;color:var(--dsw-alias-label-secondary);overflow-wrap:anywhere}
.dsh-ca-controls{display:flex;align-items:center;gap:8px;flex:0 0 auto;margin-left:auto}
.dsh-ca-banner{display:flex;align-items:center;gap:10px;flex-wrap:wrap;margin-top:12px;padding:9px 12px;border:1px solid color-mix(in srgb,var(--dsw-alias-state-error-primary) 34%,var(--dsw-alias-border-l1));border-radius:10px;background:color-mix(in srgb,var(--dsw-alias-state-error-primary) 7%,var(--dsw-alias-bg-layer-1));font-size:12px;line-height:1.6;color:var(--dsw-alias-label-primary)}
.dsh-ca-banner-text{flex:1 1 200px;min-width:0}
.dsh-ca-retry{appearance:none;flex:0 0 auto;padding:2px 8px;border:1px solid color-mix(in srgb,var(--dsw-alias-state-error-primary) 55%,var(--dsw-alias-border-l2));border-radius:6px;background:transparent;color:var(--dsw-alias-label-primary);font:inherit;font-size:11.5px;font-weight:600;line-height:1.6;cursor:pointer}
.dsh-ca-retry:hover:not(:disabled):not([aria-disabled="true"]){background:color-mix(in srgb,var(--dsw-alias-state-error-primary) 10%,transparent)}
.dsh-ca-retry:focus-visible{outline:2px solid var(--dsw-alias-brand-primary);outline-offset:2px}
.dsh-ca-retry:disabled,.dsh-ca-retry[aria-disabled="true"]{opacity:.55;cursor:default}
.dsh-ca-sound{display:flex;align-items:center;gap:12px;flex-wrap:wrap;margin-top:14px;padding:13px 14px;border:1px solid var(--dsw-alias-border-l1);border-radius:14px;background:var(--dsw-alias-bg-layer-1)}
.dsh-ca-sound-icon{width:34px;height:34px;flex:0 0 auto;display:grid;place-items:center;border-radius:10px;background:var(--dsw-alias-bg-layer-2);color:var(--dsw-alias-label-secondary)}
.dsh-ca-sound[data-on="true"] .dsh-ca-sound-icon{background:color-mix(in srgb,var(--dsw-alias-brand-primary) 11%,transparent);color:var(--dsw-alias-brand-primary)}
.dsh-ca-sound-main{flex:1 1 260px;min-width:0}
.dsh-ca-sound-title{font-size:13.5px;line-height:1.45;font-weight:600;color:var(--dsw-alias-label-primary)}
.dsh-ca-sound-desc{margin-top:3px;font-size:12px;line-height:1.6;color:var(--dsw-alias-label-secondary)}
.dsh-ca-sound-meta{margin-top:4px;font-size:11px;line-height:1.5;color:var(--dsw-alias-label-secondary);font-variant-numeric:tabular-nums}
.dsh-ca-sound-controls{display:flex;align-items:center;gap:9px;flex:0 0 auto;margin-left:auto}
.dsh-ca-switch{position:relative;display:inline-block;width:40px;height:24px;flex:0 0 auto;padding:0;border:1px solid var(--dsw-alias-border-l2);border-radius:999px;background:var(--dsw-alias-bg-layer-2);cursor:pointer;transition:background .16s ease,border-color .16s ease}
.dsh-ca-switch[data-on="true"]{border-color:transparent;background:var(--dsw-alias-brand-primary)}
.dsh-ca-switch:disabled,.dsh-ca-switch[aria-disabled="true"]{opacity:.55;cursor:default}
.dsh-ca-switch-thumb{position:absolute;top:2px;left:2px;width:18px;height:18px;border-radius:50%;background:var(--dsw-alias-bg-base);box-shadow:0 1px 2px color-mix(in srgb,var(--dsw-alias-label-primary) 24%,transparent);transition:transform .16s ease}
.dsh-ca-switch[data-on="true"] .dsh-ca-switch-thumb{transform:translateX(16px)}
.dsh-ca-switch-label{min-width:38px;font-size:12px;line-height:1.5;color:var(--dsw-alias-label-secondary)}
.dsh-ca-section{display:flex;align-items:center;justify-content:space-between;gap:12px;margin:26px 2px 10px}
.dsh-ca-section-title{margin:0;font-size:15px;line-height:1.4;font-weight:600;color:var(--dsw-alias-label-primary)}
.dsh-ca-count{font-size:11.5px;line-height:1.5;color:var(--dsw-alias-label-secondary)}
.dsh-ca-list{list-style:none;margin:0;padding:0;border:1px solid var(--dsw-alias-border-l1);border-radius:14px;overflow:hidden;background:var(--dsw-alias-bg-layer-1)}
.dsh-ca-row{display:flex;align-items:center;gap:11px;padding:12px 14px;border-top:1px solid var(--dsw-alias-border-l1)}
.dsh-ca-row:first-child{border-top:0}
.dsh-ca-row-icon{width:28px;height:28px;flex:0 0 auto;display:grid;place-items:center;border-radius:8px;background:color-mix(in srgb,var(--dsw-alias-state-success-primary) 12%,transparent);color:var(--dsw-alias-state-success-primary)}
.dsh-ca-row-main{display:flex;flex-direction:column;gap:3px;min-width:0;flex:1 1 auto}
.dsh-ca-row-title{font-size:13px;line-height:1.5;font-weight:600;color:var(--dsw-alias-label-primary);overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.dsh-ca-row-meta{font-size:11.5px;line-height:1.5;color:var(--dsw-alias-label-secondary)}
.dsh-ca-badge{flex:0 0 auto;display:inline-flex;align-items:center;padding:1px 8px;border:1px solid color-mix(in srgb,var(--dsw-alias-state-success-primary) 32%,transparent);border-radius:999px;background:color-mix(in srgb,var(--dsw-alias-state-success-primary) 8%,transparent);font-size:11px;line-height:1.65;color:var(--dsw-alias-label-primary);white-space:nowrap}
.dsh-ca-empty{padding:38px 20px;border:1px dashed var(--dsw-alias-border-l2);border-radius:14px;background:var(--dsw-alias-bg-layer-1);text-align:center;color:var(--dsw-alias-label-secondary)}
.dsh-ca-empty-icon{display:inline-grid;place-items:center;width:48px;height:48px;border:1px solid var(--dsw-alias-border-l1);border-radius:13px;background:var(--dsw-alias-bg-layer-2);color:var(--dsw-alias-brand-primary)}
.dsh-ca-empty-title{margin:12px 0 0;font-size:14px;line-height:1.5;font-weight:600;color:var(--dsw-alias-label-primary)}
.dsh-ca-empty-desc{margin:5px 0 0;font-size:12.5px;line-height:1.65;color:var(--dsw-alias-label-secondary)}
.dsh-ca-footnote{margin:18px 2px 0;font-size:12px;line-height:1.7;color:var(--dsw-alias-label-secondary)}
@media (max-width:640px){
  .dsh-ca-page{padding:24px 16px 56px}
  .dsh-ca-page-title{font-size:21px}
  .dsh-ca-overlay{right:12px;top:calc(var(--dsh-frame-overlay-top,var(--dsh-frame-top-clearance,48px)) + 8px);width:min(380px,calc(100vw - 24px))}
  .dsh-ca-controls{width:100%;margin-left:0}
  .dsh-ca-sound-controls{width:100%;margin-left:0}
  .dsh-ca-badge{display:none}
}
@media (prefers-reduced-motion:reduce){
  .dsh-ca-card{animation:none}
  .dsh-ca-switch,.dsh-ca-switch-thumb{transition:none}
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

    function useSessionList(sessions) {
      const subscribe = React.useCallback(listener => sessions.list.subscribe(listener), [sessions])
      const getSnapshot = React.useCallback(() => sessions.list.getSnapshot(), [sessions])
      return React.useSyncExternalStore(subscribe, getSnapshot, getSnapshot)
    }

    function Styles() {
      return h('style', null, CSS)
    }

    function checkGlyph(size = 20) {
      return h('svg', {
        width: size,
        height: size,
        viewBox: '0 0 24 24',
        fill: 'none',
        'aria-hidden': true,
        focusable: false,
        style: { display: 'block' },
      },
        h('circle', {
          cx: 12,
          cy: 12,
          r: 8.7,
          stroke: 'currentColor',
          strokeWidth: 1.9,
        }),
        h('path', {
          d: 'm7.9 12.3 2.7 2.7 5.5-5.8',
          stroke: 'currentColor',
          strokeWidth: 2.1,
          strokeLinecap: 'round',
          strokeLinejoin: 'round',
        }),
      )
    }

    function announcementGlyph(size = 18) {
      return h('svg', {
        width: size,
        height: size,
        viewBox: '0 0 24 24',
        fill: 'none',
        'aria-hidden': true,
        focusable: false,
        style: { display: 'block' },
      },
        h('path', {
          d: 'M5.2 4.5h13.6A2.2 2.2 0 0 1 21 6.7v8.6a2.2 2.2 0 0 1-2.2 2.2h-6.1l-4.3 3.2c-.5.4-1.2 0-1.2-.6v-2.6H5.2A2.2 2.2 0 0 1 3 15.3V6.7a2.2 2.2 0 0 1 2.2-2.2Z',
          stroke: 'currentColor',
          strokeWidth: 1.8,
          strokeLinejoin: 'round',
        }),
        h('path', {
          d: 'm8.2 11.4 2.5 2.5 5.1-5.2',
          stroke: 'currentColor',
          strokeWidth: 2,
          strokeLinecap: 'round',
          strokeLinejoin: 'round',
        }),
      )
    }

    function soundGlyph(size = 20) {
      return h('svg', {
        width: size,
        height: size,
        viewBox: '0 0 24 24',
        fill: 'none',
        'aria-hidden': true,
        focusable: false,
        style: { display: 'block' },
      },
        h('path', {
          d: 'M4 9.4h3.1l4.2-3.5c.6-.5 1.4 0 1.4.7v10.8c0 .7-.8 1.2-1.4.7l-4.2-3.5H4a1.4 1.4 0 0 1-1.4-1.4v-2.4A1.4 1.4 0 0 1 4 9.4Z',
          stroke: 'currentColor',
          strokeWidth: 1.7,
          strokeLinejoin: 'round',
        }),
        h('path', {
          d: 'M15.7 9.2a4.1 4.1 0 0 1 0 5.6M18.1 6.8a7.4 7.4 0 0 1 0 10.4',
          stroke: 'currentColor',
          strokeWidth: 1.7,
          strokeLinecap: 'round',
        }),
      )
    }

    function formatTime(timestamp) {
      if (typeof timestamp !== 'number' || !Number.isFinite(timestamp)) return ''
      try {
        return new Date(timestamp).toLocaleTimeString(undefined, {
          hour: '2-digit',
          minute: '2-digit',
        })
      } catch {
        return ''
      }
    }

    function formatWhen(timestamp) {
      if (typeof timestamp !== 'number' || !Number.isFinite(timestamp)) return ''
      try {
        return new Date(timestamp).toLocaleString(undefined, {
          month: 'numeric',
          day: 'numeric',
          hour: '2-digit',
          minute: '2-digit',
        })
      } catch {
        return ''
      }
    }

    function formatClock(timestamp) {
      if (typeof timestamp !== 'number' || !Number.isFinite(timestamp)) return ''
      try {
        return new Date(timestamp).toLocaleTimeString(undefined, {
          hour: '2-digit',
          minute: '2-digit',
          second: '2-digit',
        })
      } catch {
        return ''
      }
    }

    function sessionNameFor(item, list, t) {
      if (!item) return ''
      if (item.test) return t('popup.testTitle')
      const id = typeof item.sessionId === 'string' ? item.sessionId : ''
      if (id && list && list.byId && list.byId[id]) {
        const row = list.byId[id]
        const label = typeof row.displayTitle === 'string' ? row.displayTitle.trim() : ''
        if (label && label !== id) return label
      }
      if (typeof item.workspace === 'string' && item.workspace.trim()) return item.workspace.trim()
      if (id) return t('item.shortSession', { id: id.length > 10 ? id.slice(-8) : id })
      return t('item.untitled')
    }

    function PanelIcon({ size, active }) {
      return h('span', {
        style: {
          display: 'inline-flex',
          color: active ? 'var(--dsw-alias-brand-primary)' : 'inherit',
        },
      }, announcementGlyph(size || 18))
    }

    function withoutRealAnnouncements(current) {
      return {
        popup: current.popup && current.popup.test ? current.popup : null,
        queue: current.queue.filter(item => item && item.test),
      }
    }

    function CompletionPopup({ store, dismissPopup, viewConversation, setPopupCard, t, sessions }) {
      const snapshot = useSignal(store)
      const sessionList = useSessionList(sessions)
      const popup = snapshot.popup
      const isTest = Boolean(popup && popup.test)
      const titleText = isTest ? t('popup.testTitle') : t('popup.title')
      const descText = isTest ? t('popup.testBody') : t('popup.body')
      const sessionName = popup && !isTest ? sessionNameFor(popup, sessionList, t) : ''
      const announcement = popup
        ? `${titleText}: ${descText}${sessionName ? ` ${sessionName}` : ''}`
        : ''

      return h(React.Fragment, null,
        h(Styles),
        h('div', {
          className: 'dsh-ca-announcer',
          role: 'status',
          'aria-live': 'polite',
          'aria-atomic': 'true',
        }, h('span', { key: popup ? popup.id : 'idle' }, announcement)),
        popup ? h('div', { className: 'dsh-ca-overlay' },
          h('section', {
            className: 'dsh-ca-card',
            'data-kind': isTest ? 'test' : 'completion',
            role: 'region',
            'aria-labelledby': 'dsh-ca-popup-title',
            'aria-describedby': 'dsh-ca-popup-desc',
            ref: setPopupCard,
          },
            h('span', { className: 'dsh-ca-mark', 'aria-hidden': true },
              isTest ? announcementGlyph(21) : checkGlyph(21),
            ),
            h('div', { className: 'dsh-ca-card-main' },
              h('div', { className: 'dsh-ca-heading' },
                h('h2', { className: 'dsh-ca-title', id: 'dsh-ca-popup-title' }, titleText),
                h('span', { className: 'dsh-ca-at' }, formatTime(popup.at)),
              ),
              h('p', { className: 'dsh-ca-desc', id: 'dsh-ca-popup-desc' }, descText),
              !isTest && sessionName
                ? h('div', { className: 'dsh-ca-session', title: sessionName },
                    announcementGlyph(14),
                    h('span', { className: 'dsh-ca-session-name' }, sessionName),
                  )
                : null,
              h('div', { className: 'dsh-ca-actions' },
                !isTest
                  ? h('button', {
                      type: 'button',
                      className: 'dsh-ca-btn',
                      onClick: dismissPopup,
                    }, t('popup.dismiss'))
                  : null,
                h('button', {
                  type: 'button',
                  className: 'dsh-ca-btn dsh-ca-btn-primary',
                  'data-dsh-ca-primary': '',
                  onClick: isTest ? dismissPopup : () => viewConversation(popup),
                }, isTest ? t('popup.dismiss') : t('popup.view')),
              ),
              snapshot.popupError
                ? h('p', { className: 'dsh-ca-error', role: 'alert' }, snapshot.popupError)
                : null,
            ),
            h('button', {
              type: 'button',
              className: 'dsh-ca-close',
              'aria-label': t('popup.close'),
              title: t('popup.close'),
              onClick: dismissPopup,
            }, '×'),
          ),
        ) : null,
      )
    }

    function CompletionPanel({ store, toggleEnabled, previewPopup, toggleSound, testSound, t, sessions }) {
      const snapshot = useSignal(store)
      const sessionList = useSessionList(sessions)
      const history = Array.isArray(snapshot.history) ? snapshot.history : []

      let state = 'loading'
      let statusTitle = t('panel.connecting')
      let statusHint = t('panel.connectingHint')
      if (snapshot.error) {
        state = 'error'
        statusTitle = t('panel.statusOffline')
        statusHint = t('panel.statusOfflineHint', { message: snapshot.error })
      } else if (snapshot.loaded) {
        if (snapshot.enabled) {
          state = 'on'
          statusTitle = t('panel.statusOn')
          statusHint = t('panel.statusOnHint')
        } else {
          state = 'off'
          statusTitle = t('panel.statusOff')
          statusHint = t('panel.statusOffHint')
        }
      }

      const soundEnabled = snapshot.soundEnabled === true
      const soundSaving = snapshot.soundSaving === true
      const soundTesting = snapshot.soundTesting === true
      const soundControlsDisabled = !snapshot.loaded || Boolean(snapshot.error)
      const soundSwitchDisabled = soundSaving || soundTesting || snapshot.saving || soundControlsDisabled
      const soundTestDisabled = soundSaving || soundTesting || snapshot.saving || soundControlsDisabled
      const toggleDisabled = snapshot.saving || soundSaving || soundTesting || !snapshot.loaded || Boolean(snapshot.error)
      const toggleLabel = snapshot.saving
        ? t('panel.saving')
        : snapshot.enabled ? t('panel.pause') : t('panel.resume')
      const emptyTitle = snapshot.loaded
        ? t('panel.emptyTitle')
        : snapshot.error ? t('panel.statusOffline') : t('panel.connecting')

      return h(React.Fragment, null,
        h(Styles),
        h('div', { className: 'dsh-ca-panel' },
          h('div', { className: 'dsh-ca-page' },
            h('header', { className: 'dsh-ca-hero' },
              h('div', { className: 'dsh-ca-hero-icon', 'aria-hidden': true }, announcementGlyph(24)),
              h('div', { style: { minWidth: 0 } },
                h('h1', { className: 'dsh-ca-page-title' }, t('panel.title')),
                h('p', { className: 'dsh-ca-page-desc' }, t('panel.desc')),
              ),
            ),
            h('section', {
              className: 'dsh-ca-status',
              'data-state': state,
            },
              h('span', { className: 'dsh-ca-dot', 'aria-hidden': true }),
              h('div', {
                className: 'dsh-ca-status-text',
                role: 'status',
                'aria-live': 'polite',
                'aria-atomic': 'true',
              },
                h('div', { className: 'dsh-ca-status-title' }, statusTitle),
                h('div', { className: 'dsh-ca-status-hint' }, statusHint),
              ),
              h('div', { className: 'dsh-ca-controls' },
                h('button', {
                  type: 'button',
                  className: 'dsh-ca-btn',
                  'aria-disabled': toggleDisabled,
                  'aria-busy': snapshot.saving ? 'true' : undefined,
                  onClick: () => { void toggleEnabled() },
                }, toggleLabel),
                h('button', {
                  type: 'button',
                  className: 'dsh-ca-btn dsh-ca-btn-primary',
                  onClick: previewPopup,
                }, t('panel.test')),
              ),
            ),
            snapshot.saveError
              ? h('div', { className: 'dsh-ca-banner', role: 'alert' },
                  h('span', { className: 'dsh-ca-banner-text' }, snapshot.saveError),
                  h('button', {
                    type: 'button',
                    className: 'dsh-ca-retry',
                    'aria-disabled': snapshot.saving || soundSaving || soundTesting || Boolean(snapshot.error),
                    'aria-busy': snapshot.saving ? 'true' : undefined,
                    onClick: () => { void toggleEnabled() },
                  }, t('panel.retry')),
                )
              : null,
            h('section', {
              className: 'dsh-ca-sound',
              'data-on': soundEnabled ? 'true' : 'false',
              'aria-labelledby': 'dsh-ca-sound-title',
            },
              h('span', { className: 'dsh-ca-sound-icon', 'aria-hidden': true }, soundGlyph(20)),
              h('div', { className: 'dsh-ca-sound-main' },
                h('div', { className: 'dsh-ca-sound-title', id: 'dsh-ca-sound-title' }, t('sound.title')),
                h('div', { className: 'dsh-ca-sound-desc' },
                  soundEnabled ? t('sound.descOn') : t('sound.descOff')),
                snapshot.soundLastPlayedAt > 0
                  ? h('div', { className: 'dsh-ca-sound-meta' },
                      t('sound.lastPlayed', { time: formatClock(snapshot.soundLastPlayedAt) }))
                  : null,
              ),
              h('div', { className: 'dsh-ca-sound-controls' },
                h('button', {
                  type: 'button',
                  className: 'dsh-ca-btn',
                  'aria-disabled': soundTestDisabled,
                  'aria-busy': soundTesting ? 'true' : undefined,
                  onClick: () => { void testSound() },
                }, soundTesting ? t('sound.testing') : t('sound.test')),
                h('button', {
                  type: 'button',
                  role: 'switch',
                  className: 'dsh-ca-switch',
                  'aria-checked': soundEnabled,
                  'aria-label': t('sound.toggleAria'),
                  title: t('sound.toggleAria'),
                  'data-on': soundEnabled ? 'true' : 'false',
                  'aria-disabled': soundSwitchDisabled,
                  'aria-busy': soundSaving ? 'true' : undefined,
                  onClick: () => { void toggleSound() },
                }, h('span', { className: 'dsh-ca-switch-thumb', 'aria-hidden': true })),
                h('span', { className: 'dsh-ca-switch-label', 'aria-hidden': true },
                  soundSaving ? t('panel.saving') : soundEnabled ? t('sound.on') : t('sound.off')),
              ),
            ),
            snapshot.soundSaveError
              ? h('div', { className: 'dsh-ca-banner', role: 'alert' },
                  h('span', { className: 'dsh-ca-banner-text' }, snapshot.soundSaveError),
                  h('button', {
                    type: 'button',
                    className: 'dsh-ca-retry',
                    'aria-disabled': soundSaving || soundTesting || snapshot.saving || Boolean(snapshot.error),
                    'aria-busy': soundSaving ? 'true' : undefined,
                    onClick: () => { void toggleSound() },
                  }, t('panel.retry')),
                )
              : null,
            snapshot.soundPlaybackError
              ? h('div', { className: 'dsh-ca-banner', role: 'alert' }, snapshot.soundPlaybackError)
              : null,
            h('div', { className: 'dsh-ca-section' },
              h('h2', { className: 'dsh-ca-section-title' }, t('panel.history')),
              history.length > 0
                ? h('span', { className: 'dsh-ca-count' }, t('panel.historyCount', { count: history.length }))
                : null,
            ),
            history.length === 0
              ? h('div', { className: 'dsh-ca-empty' },
                  h('span', { className: 'dsh-ca-empty-icon', 'aria-hidden': true }, announcementGlyph(26)),
                  h('p', { className: 'dsh-ca-empty-title' }, emptyTitle),
                  snapshot.loaded
                    ? h('p', { className: 'dsh-ca-empty-desc' }, t('panel.emptyDesc'))
                    : null,
                )
              : h('ul', { className: 'dsh-ca-list', 'aria-label': t('panel.history') },
                  history.map(item => {
                    const name = sessionNameFor(item, sessionList, t)
                    return h('li', { className: 'dsh-ca-row', key: item.id || String(item.seq) },
                      h('span', { className: 'dsh-ca-row-icon', 'aria-hidden': true }, checkGlyph(16)),
                      h('div', { className: 'dsh-ca-row-main' },
                        h('span', { className: 'dsh-ca-row-title', title: name }, name),
                        h('span', { className: 'dsh-ca-row-meta' }, formatWhen(item.at)),
                      ),
                      h('span', { className: 'dsh-ca-badge' }, t('item.completed')),
                    )
                  }),
                ),
            h('p', { className: 'dsh-ca-footnote' }, t('panel.historyNote')),
          ),
        ),
      )
    }

    return {
      inject: ['slots', 'locale', 'sessions'],
      apply(ctx) {
        const sessions = ctx.get('sessions')
        if (!sessions || !sessions.list || typeof sessions.list.getSnapshot !== 'function') return
        const t = ctx.locale.bind(NS)

        ctx.effect(
          () => ctx.locale.register(NS, { en: EN, zh: ZH }),
          'completion-announcer: dictionaries',
        )

        const store = createSignal({
          loaded: false,
          error: null,
          saveError: null,
          popupError: null,
          enabled: true,
          history: [],
          popup: null,
          queue: [],
          saving: false,
          soundEnabled: false,
          soundSaving: false,
          soundTesting: false,
          soundSaveError: null,
          soundPlaybackError: null,
          soundLastPlayedAt: 0,
        })

        let alive = true
        let baselineReady = false
        let lastSeq = 0
        let hostEpoch = null
        let inFlight = null
        let settingsVersion = 0
        let popupCardEl = null
        let focusReturnEl = null

        function failureText(reason) {
          if (reason && typeof reason.status === 'number') {
            return t('error.requestFailed', { status: reason.status })
          }
          return t('error.hostUnreachable')
        }

        async function readJson(response) {
          try {
            return await response.json()
          } catch {
            return null
          }
        }

        function playCompletionSound() {
          try {
            if (typeof Audio !== 'function') return Promise.resolve(false)
            const audio = new Audio(SOUND_URL)
            audio.preload = 'auto'
            try { audio.volume = 0.72 } catch { /* Volume is optional. */ }
            return Promise.resolve(audio.play()).then(() => true, error => {
              try { console.warn('[betterdsh] completion sound playback failed', error) } catch { /* Ignore logging failures. */ }
              return false
            })
          } catch (error) {
            try { console.warn('[betterdsh] completion sound unavailable', error) } catch { /* Ignore logging failures. */ }
            return Promise.resolve(false)
          }
        }

        function notifySettingsChanged() {
          try {
            window.dispatchEvent(new Event('betterdsh:settings-changed'))
          } catch {
            // Other panels also poll, so a missing DOM event is harmless.
          }
        }

        async function testSound() {
          const current = store.get()
          if (current.soundTesting || current.soundSaving || current.saving || !current.loaded || Boolean(current.error)) return false
          store.set({ ...current, soundTesting: true, soundPlaybackError: null })
          const played = await playCompletionSound()
          if (!alive) return played
          const latest = store.get()
          if (played) {
            store.set({ ...latest, soundTesting: false, soundPlaybackError: null, soundLastPlayedAt: Date.now() })
          } else {
            store.set({ ...latest, soundTesting: false, soundPlaybackError: t('error.soundPlaybackFailed') })
          }
          return played
        }

        function playAutomaticCompletionSound() {
          void playCompletionSound().then(played => {
            if (!alive) return
            const current = store.get()
            if (played) {
              store.set({ ...current, soundPlaybackError: null, soundLastPlayedAt: Date.now() })
            } else {
              store.set({ ...current, soundPlaybackError: t('error.soundPlaybackFailed') })
            }
          })
        }

        function rememberFocus() {
          const active = document.activeElement
          focusReturnEl = active
            && active !== document.body
            && active !== document.documentElement
            && typeof active.focus === 'function'
            ? active
            : null
        }

        function restoreFocus() {
          const target = focusReturnEl
          if (!target || target.isConnected === false || typeof target.focus !== 'function') return
          try {
            target.focus({ preventScroll: true })
          } catch {
            // Focus restoration is a progressive enhancement.
          }
        }

        function setPopupCard(node) {
          popupCardEl = node || null
        }

        function focusPreviewPrimary() {
          setTimeout(() => {
            if (!popupCardEl) return
            const primary = popupCardEl.querySelector('[data-dsh-ca-primary]')
            if (!primary || typeof primary.focus !== 'function') return
            try {
              primary.focus({ preventScroll: true })
            } catch {
              // Focus is a progressive enhancement.
            }
          }, 0)
        }

        function drain() {
          const current = store.get()
          if (current.popup || current.queue.length === 0) return
          const [next, ...rest] = current.queue
          store.set({ ...current, popup: next, queue: rest, popupError: null })
        }

        function dismissPopup() {
          const current = store.get()
          if (!current.popup) return
          const active = document.activeElement
          const inside = Boolean(
            popupCardEl
            && active
            && typeof popupCardEl.contains === 'function'
            && popupCardEl.contains(active),
          )
          const wasPreview = current.popup.test === true
          store.set({ ...current, popup: null, popupError: null })
          drain()
          if (wasPreview || inside) restoreFocus()
        }

        function previewPopup() {
          const current = store.get()
          const active = document.activeElement
          const activeInPopup = Boolean(
            popupCardEl
            && active
            && typeof popupCardEl.contains === 'function'
            && popupCardEl.contains(active),
          )
          if (!activeInPopup) rememberFocus()
          const event = {
            id: `preview-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
            seq: null,
            sessionId: null,
            at: Date.now(),
            test: true,
          }
          // A preview is explicit, so it appears immediately. Keep a real
          // popup that was showing at the front of the queue and allow only
          // one preview at a time.
          const queue = current.queue.filter(item => !item || !item.test)
          if (current.popup && !current.popup.test) queue.unshift(current.popup)
          store.set({ ...current, popup: event, queue, popupError: null })
          focusPreviewPrimary()
          if (current.soundEnabled) void testSound()
        }

        function viewConversation(event) {
          const sessionId = event && !event.test ? event.sessionId : null
          try {
            const layout = ctx.get('layout')
            if (!layout || typeof layout.selectPanel !== 'function') throw new Error('layout unavailable')
            layout.selectPanel(null)
            if (sessionId) {
              const uiWorkspace = ctx.get('uiWorkspace')
              if (!uiWorkspace || typeof uiWorkspace.openSession !== 'function') {
                throw new Error('workspace navigation unavailable')
              }
              uiWorkspace.openSession(sessionId)
            }
          } catch {
            const current = store.get()
            if (current.popup && current.popup.id === (event && event.id)) {
              store.set({ ...current, popupError: t('error.openConversationFailed') })
            }
            return false
          }
          const current = store.get()
          if (current.popupError) store.set({ ...current, popupError: null })
          dismissPopup()
          return true
        }

        async function toggleEnabled() {
          const current = store.get()
          if (current.saving || current.soundSaving || current.soundTesting || !current.loaded || Boolean(current.error)) return
          const desired = !current.enabled
          const actionVersion = ++settingsVersion
          store.set({ ...current, saving: true, saveError: null })
          try {
            const response = await fetch(`${API}/settings`, {
              method: 'POST',
              credentials: 'same-origin',
              cache: 'no-store',
              headers: { 'content-type': 'application/json' },
              body: JSON.stringify({ enabled: desired }),
            })
            const body = await readJson(response)
            if (!response.ok || !body || typeof body.enabled !== 'boolean') {
              const reason = new Error((body && body.error) || `HTTP ${response.status}`)
              reason.status = response.status
              throw reason
            }
            // Invalidate any poll that was started while this save was in flight.
            settingsVersion += 1
            const nextState = store.get()
            const enabled = body.enabled
            if (typeof body.epoch === 'string' && Number.isSafeInteger(body.seq)) {
              baselineReady = true
              hostEpoch = body.epoch
              lastSeq = body.seq
            }
            store.set({
              ...nextState,
              enabled,
              saving: false,
              saveError: null,
              ...(enabled ? {} : withoutRealAnnouncements(nextState)),
            })
            drain()
            notifySettingsChanged()
          } catch (reason) {
            if (settingsVersion === actionVersion) {
              store.set({ ...store.get(), saving: false, saveError: t('error.saveFailed') })
            }
          }
        }

        async function toggleSound() {
          const current = store.get()
          if (current.saving || current.soundSaving || current.soundTesting || !current.loaded || Boolean(current.error)) return
          const desired = !current.soundEnabled
          const actionVersion = ++settingsVersion
          store.set({ ...current, soundSaving: true, soundSaveError: null })
          try {
            const response = await fetch(`${API}/settings`, {
              method: 'POST',
              credentials: 'same-origin',
              cache: 'no-store',
              headers: { 'content-type': 'application/json' },
              body: JSON.stringify({ soundEnabled: desired }),
            })
            const body = await readJson(response)
            if (!response.ok || !body || typeof body.soundEnabled !== 'boolean') {
              const reason = new Error((body && body.error) || `HTTP ${response.status}`)
              reason.status = response.status
              throw reason
            }
            // Invalidate any poll that started while this save was in flight.
            settingsVersion += 1
            const nextState = store.get()
            store.set({
              ...nextState,
              soundEnabled: body.soundEnabled === true,
              soundSaving: false,
              soundSaveError: null,
            })
            notifySettingsChanged()
          } catch (reason) {
            if (settingsVersion === actionVersion) {
              store.set({ ...store.get(), soundSaving: false, soundSaveError: t('error.soundSaveFailed') })
            }
          }
        }

        async function poll() {
          if (!alive) return
          if (inFlight) return inFlight
          inFlight = (async () => {
            const settingsVersionAtStart = settingsVersion
            try {
              let url = `${API}/state`
              if (baselineReady) {
                url += `?after=${encodeURIComponent(String(lastSeq))}&epoch=${encodeURIComponent(hostEpoch || '')}`
              }
              const response = await fetch(url, {
                credentials: 'same-origin',
                cache: 'no-store',
              })
              const data = await readJson(response)
              if (!response.ok || !data || typeof data.epoch !== 'string' || typeof data.seq !== 'number') {
                const reason = new Error((data && data.error) || `HTTP ${response.status}`)
                reason.status = response.status
                throw reason
              }
              if (!alive || settingsVersionAtStart !== settingsVersion) return

              const current = store.get()
              const next = {
                ...current,
                loaded: true,
                error: null,
                enabled: data.enabled !== false,
                soundEnabled: data.soundEnabled === true,
                history: Array.isArray(data.history) ? data.history : [],
              }
              let soundEventCount = 0

              if (!baselineReady) {
                baselineReady = true
                hostEpoch = data.epoch
                lastSeq = data.seq
              } else {
                const incoming = Array.isArray(data.events) ? data.events : []
                hostEpoch = data.epoch
                lastSeq = data.seq
                if (next.enabled && incoming.length > 0) {
                  const known = new Set()
                  if (current.popup) known.add(current.popup.id)
                  for (const item of current.queue) known.add(item.id)
                  const fresh = incoming.filter(item => item && typeof item.id === 'string' && !known.has(item.id))
                  if (fresh.length > 0) {
                    if (!current.popup && current.queue.length === 0) rememberFocus()
                    next.queue = [...current.queue, ...fresh]
                    if (next.enabled) {
                      // Trust the Host's per-completion sound intent. Turning the
                      // preference off after the output finished must not swap
                      // this already-queued popup into a silent one.
                      soundEventCount = fresh.filter(item => item.sound === true && item.test !== true).length
                    }
                  }
                }
              }

              if (!next.enabled) Object.assign(next, withoutRealAnnouncements(next))
              if (next.enabled !== current.enabled) next.saveError = null
              const changed = !current.loaded
                || current.error !== null
                || current.enabled !== next.enabled
                || current.soundEnabled !== next.soundEnabled
                || current.saveError !== next.saveError
                || current.popup !== next.popup
                || current.queue !== next.queue
                || JSON.stringify(current.history) !== JSON.stringify(next.history)
              if (changed) store.set(next)
              drain()
              for (let index = 0; index < soundEventCount; index += 1) playAutomaticCompletionSound()
            } catch (reason) {
              if (!alive || settingsVersionAtStart !== settingsVersion) return
              store.set({ ...store.get(), error: failureText(reason) })
            }
          })().finally(() => { inFlight = null })
          return inFlight
        }

        ctx.effect(() => {
          let stopped = false
          const tick = () => {
            if (!stopped) void poll()
          }
          tick()
          const timer = setInterval(tick, POLL_MS)
          window.addEventListener('focus', tick)
          const onVisibility = () => {
            if (document.visibilityState === 'visible') tick()
          }
          document.addEventListener('visibilitychange', onVisibility)
          return () => {
            stopped = true
            alive = false
            clearInterval(timer)
            window.removeEventListener('focus', tick)
            document.removeEventListener('visibilitychange', onVisibility)
          }
        }, 'completion-announcer: state polling')

        function onDocumentKeyDown(event) {
          if (!event || event.key !== 'Escape' || event.defaultPrevented || event.isComposing) return
          if (!store.get().popup) return
          const target = event.target
          if (target && typeof target.closest === 'function' && target.closest('[aria-modal="true"], dialog[open]')) return
          event.preventDefault()
          dismissPopup()
        }

        ctx.effect(() => {
          document.addEventListener('keydown', onDocumentKeyDown)
          return () => document.removeEventListener('keydown', onDocumentKeyDown)
        }, 'completion-announcer: dismiss shortcut')

        ctx.slots.inject('sidebar.panellist', () => ctx.slots.register({
          name: 'sidebar.panellist',
          id: 'completion-announcer',
          order: 40,
          label: () => ctx.locale.bind(NS)('panel.title'),
          locale: NS,
        }, PanelIcon))

        ctx.slots.inject('main', () => ctx.slots.register({
          name: 'main',
          key: 'completion-announcer',
          locale: NS,
          inject: () => ({ store, toggleEnabled, previewPopup, toggleSound, testSound, sessions }),
        }, CompletionPanel))

        ctx.slots.inject('shell.overlay', () => ctx.slots.register({
          name: 'shell.overlay',
          id: 'completion-announcer.popup',
          order: 70,
          locale: NS,
          inject: () => ({ store, dismissPopup, viewConversation, setPopupCard, sessions }),
        }, CompletionPopup))
      },
    }
}
