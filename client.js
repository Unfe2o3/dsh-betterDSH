window.__ModuleLoader__.load({
  id: 'betterdsh',
  factory(require) {
    const React = require('react')
    const h = React.createElement

    // ===== Captured legacy feature factories =====
    // These are the original client bodies for screenshot inbox, session
    // cleaner and completion announcer. betterdsh/client.js is generated from
    // this source plus src/client/legacy-*.js; edit the sources and rebuild.
function createScreenshotFeature(require) {
    const React = require('react')
    const h = React.createElement
    const NS = 'dsh-screenshot-inbox'

    const EN = {
      'panel.title': 'Screenshot inbox',
      'panel.desc': 'While DSH is running, new screenshots appear here and in a prompt at the top right. Confirm the prompt to add a screenshot to the current conversation’s composer. Nothing is sent automatically.',
      'panel.refresh': 'Refresh',
      'panel.history': 'Recent screenshots',
      'panel.emptyTitle': 'No screenshots yet',
      'panel.emptyDesc': 'Take a screenshot while DSH is open. It will appear here.',
      'panel.loading': 'Loading screenshots…',
      'panel.captureAt': 'Screenshot · {time}',
      'panel.itemMeta': '{width} × {height} · {bytes}',
      'panel.add': 'Add',
      'panel.addAgain': 'Add again',
      'panel.adding': 'Adding…',
      'panel.addAria': 'Add screenshot from {time}, {width} by {height}',
      'panel.thumbAlt': 'Screenshot from {time}',
      'panel.privacy': 'Screenshots stay on this computer. They are kept in DSH’s local data folder and cleared the next time DSH starts.',
      'status.listening': 'Listening for screenshots',
      'status.starting': 'Starting screenshot detection…',
      'status.restarting': 'Screenshot detection was interrupted. Retrying…',
      'status.retryHint': 'Retrying automatically. Last detail: {message}',
      'status.readyHint': 'Use Win+Shift+S, or copy an image. A thumbnail will appear at the top right of DSH.',
      'status.offline': 'Cannot reach the screenshot plugin host',
      'status.offlineHint': '{message} · Retrying automatically.',
      'status.unsupported': 'Automatic screenshot detection is available on Windows only.',
      'status.stopped': 'Screenshot detection is unavailable: {message}',
      'status.lastError': 'Last warning: {message}',
      'statusLabel.new': 'Awaiting confirmation',
      'statusLabel.added': 'Added to conversation',
      'statusLabel.dismissed': 'Dismissed',
      'statusLabel.skipped': 'Not added',
      'overlay.ask': 'Add this image to the current window?',
      'overlay.hint': 'It will be placed in the current conversation’s composer. Nothing is sent automatically.',
      'overlay.thumbAlt': 'Newly captured screenshot thumbnail',
      'overlay.add': 'Add',
      'overlay.adding': 'Adding…',
      'overlay.dismiss': 'Dismiss',
      'overlay.close': 'Close prompt',
      'overlay.meta': '{width} × {height} · {time}',
      'error.noImage': 'The screenshot is no longer available.',
      'error.noConversation': 'Open or start a conversation, then try adding the screenshot again.',
      'error.attachBlocked': 'The current conversation is busy. Try again when the composer can accept attachments.',
      'error.attachUnavailable': 'The conversation composer is unavailable in this window.',
      'error.requestFailed': 'The request failed ({status}).',
      'error.hostUnreachable': 'Cannot reach the screenshot plugin host.',
    }

    const ZH = {
      'panel.title': '截图收件箱',
      'panel.desc': 'DSH 运行期间，新截图会出现在这里，并在右上角弹出提示。确认后即加入当前对话的输入框，不会自动发送。',
      'panel.refresh': '刷新',
      'panel.history': '最近截图',
      'panel.emptyTitle': '还没有截图',
      'panel.emptyDesc': '在 DSH 打开时完成一次截图，就会出现在这里。',
      'panel.loading': '正在读取截图记录…',
      'panel.captureAt': '截图 · {time}',
      'panel.itemMeta': '{width} × {height} · {bytes}',
      'panel.add': '添加',
      'panel.addAgain': '再次添加',
      'panel.adding': '添加中…',
      'panel.addAria': '添加 {time} 的截图（{width} × {height}）',
      'panel.thumbAlt': '{time} 的截图',
      'panel.privacy': '截图只保存在本机。它们暂存于 DSH 的本地数据目录，下次启动 DSH 时自动清空。',
      'status.listening': '正在监听截图',
      'status.starting': '正在启动截图监听…',
      'status.restarting': '截图监听暂时中断，正在重试…',
      'status.retryHint': '正在自动重试。最近信息：{message}',
      'status.readyHint': '按 Win+Shift+S 截图，或复制一张图片；完成后 DSH 右上角会出现缩略图。',
      'status.offline': '无法连接截图插件宿主',
      'status.offlineHint': '{message} · 将自动重试。',
      'status.unsupported': '自动截图检测目前仅支持 Windows。',
      'status.stopped': '截图监听不可用：{message}',
      'status.lastError': '最近一次警告：{message}',
      'statusLabel.new': '待确认',
      'statusLabel.added': '已加入对话',
      'statusLabel.dismissed': '已忽略',
      'statusLabel.skipped': '未添加',
      'overlay.ask': '将此图添加到当前窗口？',
      'overlay.hint': '添加到当前对话的输入框，不会自动发送。',
      'overlay.thumbAlt': '刚捕获的截图缩略图',
      'overlay.add': '添加',
      'overlay.adding': '添加中…',
      'overlay.dismiss': '忽略',
      'overlay.close': '关闭提示',
      'overlay.meta': '{width} × {height} · {time}',
      'error.noImage': '这张截图已不可用。',
      'error.noConversation': '请先打开或新建一个对话，再添加截图。',
      'error.attachBlocked': '当前对话正在处理中，暂时不能添加附件，请稍后再试。',
      'error.attachUnavailable': '当前窗口的对话输入框不可用。',
      'error.requestFailed': '请求失败（{status}）。',
      'error.hostUnreachable': '无法连接截图插件宿主。',
    }

    const CSS = `
.dsh-si-overlay{position:fixed;top:calc(var(--dsh-frame-overlay-top,var(--dsh-frame-top-clearance,48px)) + 12px);right:20px;z-index:40;width:min(356px,calc(100vw - 32px));box-sizing:border-box;pointer-events:auto;color:var(--dsw-alias-label-primary);font-family:inherit}
.dsh-si-announcer{position:absolute;width:1px;height:1px;padding:0;margin:-1px;overflow:hidden;clip:rect(0,0,0,0);white-space:nowrap;border:0}
.dsh-si-card,.dsh-si-panel,.dsh-si-card *,.dsh-si-panel *{box-sizing:border-box}
.dsh-si-card{max-height:calc(100vh - var(--dsh-frame-overlay-top,var(--dsh-frame-top-clearance,48px)) - 24px);overflow-y:auto;overscroll-behavior:contain;padding:14px;border:1px solid var(--dsw-alias-border-l2);border-radius:16px;background:var(--dsw-alias-bg-overlay);box-shadow:var(--dsw-elevation-prominent,0 3px 8px rgba(0,0,0,.12));animation:dsh-si-enter .18s ease-out}
@keyframes dsh-si-enter{from{opacity:0;transform:translateY(-6px) scale(.985)}to{opacity:1;transform:none}}
.dsh-si-head{display:flex;align-items:flex-start;gap:10px}
.dsh-si-icon{width:32px;height:32px;flex:0 0 auto;display:grid;place-items:center;border-radius:9px;background:var(--dsw-alias-bg-layer-2);color:var(--dsw-alias-brand-primary)}
.dsh-si-title{margin:0;font-size:14px;line-height:1.45;font-weight:600;color:var(--dsw-alias-label-primary)}
.dsh-si-hint{margin:3px 0 0;font-size:12px;line-height:1.55;color:var(--dsw-alias-label-secondary)}
.dsh-si-close{margin:-3px -4px 0 auto;width:28px;height:28px;flex:0 0 auto;display:grid;place-items:center;padding:0;border:0;border-radius:8px;background:transparent;color:var(--dsw-alias-label-secondary);font:inherit;font-size:20px;line-height:1;cursor:pointer}
.dsh-si-close:hover:not(:disabled){background:var(--dsw-alias-bg-layer-2);color:var(--dsw-alias-label-primary)}
.dsh-si-close:disabled{opacity:.5;cursor:default}
.dsh-si-preview{margin-top:12px;height:clamp(96px,22vh,156px);border:1px solid var(--dsw-alias-border-l1);border-radius:10px;overflow:hidden;background:var(--dsw-alias-bg-base);display:grid;place-items:center}
.dsh-si-preview img{display:block;width:100%;height:100%;object-fit:contain}
.dsh-si-foot{margin-top:10px;display:flex;flex-direction:column;gap:9px}
.dsh-si-meta{font-size:11.5px;line-height:1.5;color:var(--dsw-alias-label-secondary);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.dsh-si-actions{display:flex;justify-content:flex-end;gap:8px}
.dsh-si-btn{appearance:none;display:inline-flex;align-items:center;justify-content:center;gap:6px;min-height:30px;padding:5px 12px;border:1px solid var(--dsw-alias-border-l2);border-radius:8px;background:transparent;color:var(--dsw-alias-label-primary);font:inherit;font-size:12px;font-weight:550;line-height:1.4;white-space:nowrap;cursor:pointer}
.dsh-si-btn:hover:not(:disabled){background:var(--dsw-alias-bg-layer-2)}
.dsh-si-btn:focus-visible,.dsh-si-close:focus-visible{outline:2px solid var(--dsw-alias-brand-primary);outline-offset:1px}
.dsh-si-btn:disabled{opacity:.55;cursor:default}
.dsh-si-btn-primary{border-color:transparent;background:var(--dsw-alias-button-primary-fill,var(--dsw-alias-brand-primary));color:var(--dsw-alias-label-primary-foreground,#fff)}
.dsh-si-btn-primary:hover:not(:disabled){background:var(--dsw-alias-button-primary-hover,var(--dsw-alias-button-primary-fill,var(--dsw-alias-brand-primary)))}
.dsh-si-error{margin-top:8px;font-size:12px;line-height:1.55;color:var(--dsw-alias-state-error-primary)}
.dsh-si-panel{height:100%;overflow-y:auto;background:var(--dsw-alias-bg-base);color:var(--dsw-alias-label-primary);font-family:inherit}
.dsh-si-page{max-width:880px;margin:0 auto;padding:36px 32px 72px}
.dsh-si-hero{display:flex;align-items:flex-start;gap:16px;flex-wrap:wrap}
.dsh-si-hero-main{display:flex;align-items:flex-start;gap:16px;flex:1 1 460px;min-width:0}
.dsh-si-hero-icon{width:46px;height:46px;flex:0 0 auto;display:grid;place-items:center;border:1px solid var(--dsw-alias-border-l1);border-radius:13px;background:var(--dsw-alias-bg-layer-2);color:var(--dsw-alias-brand-primary)}
.dsh-si-page-title{margin:0;font-size:24px;line-height:1.25;font-weight:650;letter-spacing:-.01em;color:var(--dsw-alias-label-primary)}
.dsh-si-desc{max-width:680px;margin:9px 0 0;font-size:13px;line-height:1.75;color:var(--dsw-alias-label-secondary)}
.dsh-si-status{display:flex;align-items:flex-start;gap:12px;margin-top:22px;padding:12px 14px;border:1px solid var(--dsw-alias-border-l1);border-radius:12px;background:var(--dsw-alias-bg-layer-1)}
.dsh-si-dot{width:8px;height:8px;margin-top:6px;flex:0 0 auto;border-radius:50%;background:var(--dsw-alias-state-idle-primary)}
.dsh-si-status[data-state="listening"] .dsh-si-dot{background:var(--dsw-alias-state-success-primary);box-shadow:0 0 0 3px color-mix(in srgb,var(--dsw-alias-state-success-primary) 18%,transparent)}
.dsh-si-status[data-state="starting"] .dsh-si-dot{background:var(--dsw-alias-state-warn-primary);box-shadow:0 0 0 3px color-mix(in srgb,var(--dsw-alias-state-warn-primary) 18%,transparent)}
.dsh-si-status[data-state="error"] .dsh-si-dot{background:var(--dsw-alias-state-error-primary);box-shadow:0 0 0 3px color-mix(in srgb,var(--dsw-alias-state-error-primary) 18%,transparent)}
.dsh-si-status-title{font-size:13px;line-height:1.45;font-weight:600;color:var(--dsw-alias-label-primary)}
.dsh-si-status-hint{margin-top:3px;font-size:12px;line-height:1.6;color:var(--dsw-alias-label-secondary)}
.dsh-si-banner{margin-top:12px;padding:9px 12px;border:1px solid var(--dsw-alias-border-l1);border-radius:10px;background:var(--dsw-alias-bg-layer-1);font-size:12px;line-height:1.6;color:var(--dsw-alias-state-error-primary)}
.dsh-si-section{display:flex;align-items:center;justify-content:space-between;gap:12px;margin:26px 2px 10px}
.dsh-si-section-title{margin:0;font-size:15px;line-height:1.4;font-weight:600;color:var(--dsw-alias-label-primary)}
.dsh-si-list{list-style:none;margin:0;padding:0;border:1px solid var(--dsw-alias-border-l1);border-radius:14px;overflow:hidden;background:var(--dsw-alias-bg-layer-1)}
.dsh-si-row{display:flex;align-items:center;gap:14px;flex-wrap:wrap;padding:12px 14px;border-top:1px solid var(--dsw-alias-border-l1)}
.dsh-si-row:first-child{border-top:0}
.dsh-si-thumb{width:104px;height:72px;flex:0 0 auto;display:grid;place-items:center;border:1px solid var(--dsw-alias-border-l1);border-radius:8px;overflow:hidden;background:var(--dsw-alias-bg-base)}
.dsh-si-thumb img{display:block;width:100%;height:100%;object-fit:contain}
.dsh-si-row-main{flex:1 1 220px;min-width:0;display:flex;flex-direction:column;gap:5px}
.dsh-si-row-title-line{display:flex;align-items:center;gap:8px;flex-wrap:wrap}
.dsh-si-row-title{font-size:13.5px;line-height:1.4;font-weight:600;color:var(--dsw-alias-label-primary)}
.dsh-si-row-meta{font-size:12px;line-height:1.5;color:var(--dsw-alias-label-secondary)}
.dsh-si-row-actions{margin-left:auto;display:flex;align-items:center;gap:6px;flex:0 0 auto}
.dsh-si-badge{display:inline-flex;align-items:center;padding:1px 7px;border:1px solid var(--dsw-alias-border-l1);border-radius:999px;font-size:11px;line-height:1.6;color:var(--dsw-alias-label-secondary);white-space:nowrap}
.dsh-si-badge[data-status="new"]{border-color:color-mix(in srgb,var(--dsw-alias-brand-primary) 34%,transparent);background:color-mix(in srgb,var(--dsw-alias-brand-primary) 9%,transparent);color:var(--dsw-alias-brand-primary)}
.dsh-si-badge[data-status="added"]{border-color:color-mix(in srgb,var(--dsw-alias-state-success-primary) 34%,transparent);background:color-mix(in srgb,var(--dsw-alias-state-success-primary) 9%,transparent);color:var(--dsw-alias-state-success-primary)}
.dsh-si-empty{padding:38px 20px;border:1px dashed var(--dsw-alias-border-l2);border-radius:14px;background:var(--dsw-alias-bg-layer-1);text-align:center;color:var(--dsw-alias-label-secondary)}
.dsh-si-empty-icon{display:inline-grid;place-items:center;width:48px;height:48px;border:1px solid var(--dsw-alias-border-l1);border-radius:13px;background:var(--dsw-alias-bg-layer-2);color:var(--dsw-alias-brand-primary)}
.dsh-si-empty-title{margin:12px 0 0;font-size:14px;line-height:1.5;font-weight:600;color:var(--dsw-alias-label-primary)}
.dsh-si-empty-desc{margin:5px 0 0;font-size:12.5px;line-height:1.65;color:var(--dsw-alias-label-secondary)}
.dsh-si-privacy{margin:18px 2px 0;font-size:12px;line-height:1.7;color:var(--dsw-alias-label-secondary)}
@media (max-width:640px){
  .dsh-si-page{padding:24px 16px 56px}
  .dsh-si-page-title{font-size:21px}
  .dsh-si-thumb{width:84px;height:60px}
  .dsh-si-row-actions{margin-left:auto}
  .dsh-si-overlay{right:12px;top:calc(var(--dsh-frame-overlay-top,var(--dsh-frame-top-clearance,48px)) + 8px);width:min(356px,calc(100vw - 24px))}
}
@media (prefers-reduced-motion:reduce){
  .dsh-si-card{animation:none}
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

    function Styles() {
      return h('style', null, CSS)
    }

    function captureGlyph(size = 18) {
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
          d: 'M4 8V6a2 2 0 0 1 2-2h2M16 4h2a2 2 0 0 1 2 2v2M20 16v2a2 2 0 0 1-2 2h-2M8 20H6a2 2 0 0 1-2-2v-2',
          stroke: 'currentColor',
          strokeWidth: 1.9,
          strokeLinecap: 'round',
        }),
        h('rect', {
          x: 7,
          y: 7,
          width: 10,
          height: 8.2,
          rx: 1.8,
          stroke: 'currentColor',
          strokeWidth: 1.8,
        }),
        h('circle', { cx: 10, cy: 10, r: 1, fill: 'currentColor' }),
        h('path', {
          d: 'm8.4 13.5 2.3-2.1 1.9 1.7 1.4-1.2 1.8 1.8',
          stroke: 'currentColor',
          strokeWidth: 1.5,
          strokeLinecap: 'round',
          strokeLinejoin: 'round',
        }),
        h('path', {
          d: 'M18.3 15.2v4.2M16.2 17.3h4.2',
          stroke: 'currentColor',
          strokeWidth: 1.9,
          strokeLinecap: 'round',
        }),
      )
    }

    function PanelIcon({ size, active }) {
      return h('span', {
        style: {
          display: 'inline-flex',
          color: active ? 'var(--dsw-alias-brand-primary)' : 'inherit',
        },
      }, captureGlyph(size || 18))
    }

    function imageUrl(id) {
      return `/api/screenshot-inbox/image?id=${encodeURIComponent(id)}`
    }

    function formatBytes(bytes) {
      if (typeof bytes !== 'number' || !Number.isFinite(bytes) || bytes < 0) return ''
      if (bytes < 1024) return `${bytes} B`
      if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(bytes < 10240 ? 1 : 0)} KB`
      return `${(bytes / (1024 * 1024)).toFixed(1)} MB`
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

    function ScreenshotPrompt({ store, addScreenshot, dismissScreenshot, t }) {
      const snapshot = useSignal(store)
      const data = snapshot.data
      const latest = data && data.latest
      const active = Boolean(latest && data.pendingId && data.pendingId === latest.id && latest.status === 'new')
      let prompt = null

      if (active) {
        const busy = snapshot.busyId === latest.id
        const anyBusy = snapshot.busyId !== null
        prompt = h('div', { className: 'dsh-si-overlay' },
          h('section', {
            className: 'dsh-si-card',
            role: 'region',
            'aria-labelledby': 'dsh-si-prompt-title',
            'aria-describedby': 'dsh-si-prompt-desc',
            onKeyDown: event => {
              if (event.key !== 'Escape' || anyBusy) return
              event.preventDefault()
              event.stopPropagation()
              void dismissScreenshot(latest.id)
            },
          },
            h('div', { className: 'dsh-si-head' },
              h('span', { className: 'dsh-si-icon', 'aria-hidden': true }, captureGlyph(19)),
              h('div', { style: { minWidth: 0, flex: '1 1 auto' } },
                h('div', { className: 'dsh-si-title', id: 'dsh-si-prompt-title' }, t('overlay.ask')),
                h('p', { className: 'dsh-si-hint', id: 'dsh-si-prompt-desc' }, t('overlay.hint')),
              ),
              h('button', {
                type: 'button',
                className: 'dsh-si-close',
                'aria-label': t('overlay.close'),
                title: t('overlay.close'),
                disabled: anyBusy,
                onClick: () => { void dismissScreenshot(latest.id) },
              }, '×'),
            ),
            h('div', { className: 'dsh-si-preview' },
              h('img', {
                src: imageUrl(latest.id),
                alt: t('overlay.thumbAlt'),
                draggable: false,
              }),
            ),
            h('div', { className: 'dsh-si-foot' },
              h('div', { className: 'dsh-si-meta' },
                t('overlay.meta', {
                  width: latest.width,
                  height: latest.height,
                  time: formatWhen(latest.at),
                }),
              ),
              h('div', { className: 'dsh-si-actions' },
                h('button', {
                  type: 'button',
                  className: 'dsh-si-btn',
                  disabled: anyBusy,
                  onClick: () => { void dismissScreenshot(latest.id) },
                }, t('overlay.dismiss')),
                h('button', {
                  type: 'button',
                  className: 'dsh-si-btn dsh-si-btn-primary',
                  disabled: anyBusy,
                  onClick: () => { void addScreenshot(latest.id) },
                }, busy ? t('overlay.adding') : t('overlay.add')),
              ),
            ),
            snapshot.actionError ? h('div', { className: 'dsh-si-error', role: 'alert' }, snapshot.actionError) : null,
          ),
        )
      }

      return h(React.Fragment, null,
        h(Styles),
        h('div', {
          className: 'dsh-si-announcer',
          role: 'status',
          'aria-live': 'polite',
          'aria-atomic': 'true',
        }, active ? `${t('overlay.ask')} ${t('overlay.hint')}` : ''),
        prompt,
      )
    }

    function statusFor(snapshot, t) {
      if (snapshot.error && !snapshot.data) {
        return {
          state: 'error',
          title: t('status.offline'),
          hint: t('status.offlineHint', { message: snapshot.error }),
        }
      }
      if (snapshot.error) {
        return {
          state: 'error',
          title: t('status.offline'),
          hint: t('status.offlineHint', { message: snapshot.error }),
        }
      }
      const data = snapshot.data
      if (!data) {
        return { state: 'starting', title: t('status.starting'), hint: t('status.readyHint') }
      }
      if (!data.supported || data.errorCode === 'unsupported') {
        return { state: 'error', title: t('status.unsupported'), hint: '' }
      }
      if (data.errorCode === 'storage-unavailable') {
        return { state: 'error', title: t('status.stopped', { message: data.error || '' }), hint: '' }
      }
      if (data.detecting) {
        return {
          state: 'listening',
          title: t('status.listening'),
          hint: data.error ? t('status.lastError', { message: data.error }) : t('status.readyHint'),
        }
      }
      if (data.error) {
        return {
          state: 'starting',
          title: t('status.restarting'),
          hint: t('status.retryHint', { message: data.error }),
        }
      }
      return { state: 'starting', title: t('status.starting'), hint: t('status.readyHint') }
    }

    function ScreenshotInboxPanel({ store, addScreenshot, refreshScreenshot, t }) {
      const snapshot = useSignal(store)
      const data = snapshot.data
      const items = data && Array.isArray(data.items) ? data.items : []
      const status = statusFor(snapshot, t)
      const busy = snapshot.busyId !== null

      return h(React.Fragment, null,
        h(Styles),
        h('div', { className: 'dsh-si-panel' },
          h('div', { className: 'dsh-si-page' },
            h('header', { className: 'dsh-si-hero' },
              h('div', { className: 'dsh-si-hero-main' },
                h('div', { className: 'dsh-si-hero-icon', 'aria-hidden': true }, captureGlyph(24)),
                h('div', { style: { minWidth: 0 } },
                  h('h1', { className: 'dsh-si-page-title' }, t('panel.title')),
                  h('p', { className: 'dsh-si-desc' }, t('panel.desc')),
                ),
              ),
              h('button', {
                type: 'button',
                className: 'dsh-si-btn',
                disabled: snapshot.refreshing,
                onClick: () => { void refreshScreenshot() },
              }, t('panel.refresh')),
            ),
            h('div', {
              className: 'dsh-si-status',
              'data-state': status.state,
              role: 'status',
              'aria-live': 'polite',
            },
              h('span', { className: 'dsh-si-dot', 'aria-hidden': true }),
              h('div', { style: { minWidth: 0 } },
                h('div', { className: 'dsh-si-status-title' }, status.title),
                status.hint ? h('div', { className: 'dsh-si-status-hint' }, status.hint) : null,
              ),
            ),
            snapshot.actionError
              ? h('div', { className: 'dsh-si-banner', role: 'alert' }, snapshot.actionError)
              : null,
            h('div', { className: 'dsh-si-section' },
              h('h2', { className: 'dsh-si-section-title' }, t('panel.history')),
            ),
            items.length === 0
              ? h('div', { className: 'dsh-si-empty' },
                  h('span', { className: 'dsh-si-empty-icon', 'aria-hidden': true }, captureGlyph(26)),
                  h('p', { className: 'dsh-si-empty-title' },
                    snapshot.loaded || snapshot.error ? t('panel.emptyTitle') : t('panel.loading'),
                  ),
                  snapshot.loaded ? h('p', { className: 'dsh-si-empty-desc' }, t('panel.emptyDesc')) : null,
                )
              : h('ul', { className: 'dsh-si-list' },
                  items.map(item => h('li', { className: 'dsh-si-row', key: item.id },
                    h('div', { className: 'dsh-si-thumb' },
                      h('img', {
                        src: imageUrl(item.id),
                        alt: t('panel.thumbAlt', { time: formatWhen(item.at) }),
                        loading: 'lazy',
                        draggable: false,
                      }),
                    ),
                    h('div', { className: 'dsh-si-row-main' },
                      h('div', { className: 'dsh-si-row-title-line' },
                        h('span', { className: 'dsh-si-row-title' },
                          t('panel.captureAt', { time: formatWhen(item.at) }),
                        ),
                        h('span', { className: 'dsh-si-badge', 'data-status': item.status },
                          t(`statusLabel.${item.status}`),
                        ),
                      ),
                      h('span', { className: 'dsh-si-row-meta' },
                        t('panel.itemMeta', {
                          width: item.width,
                          height: item.height,
                          bytes: formatBytes(item.bytes),
                        }),
                      ),
                    ),
                    h('div', { className: 'dsh-si-row-actions' },
                      h('button', {
                        type: 'button',
                        className: 'dsh-si-btn dsh-si-btn-primary',
                        disabled: busy,
                        'aria-label': t('panel.addAria', {
                          time: formatWhen(item.at),
                          width: item.width,
                          height: item.height,
                        }),
                        onClick: () => { void addScreenshot(item.id) },
                      }, snapshot.busyId === item.id
                        ? t('panel.adding')
                        : item.status === 'added' ? t('panel.addAgain') : t('panel.add')),
                    ),
                  )),
                ),
            h('p', { className: 'dsh-si-privacy' }, t('panel.privacy')),
          ),
        ),
      )
    }

    function sleep(ms) {
      return new Promise(resolve => setTimeout(resolve, ms))
    }

    return {
      inject: ['slots', 'locale', 'sessions'],
      apply(ctx) {
        const sessions = ctx.get('sessions')
        if (!sessions?.list) return
        const t = ctx.locale.bind(NS)

        ctx.effect(
          () => ctx.locale.register(NS, { en: EN, zh: ZH }),
          'screenshot-inbox: dictionaries',
        )

        const store = createSignal({
          loaded: false,
          data: null,
          error: null,
          busyId: null,
          actionError: null,
          refreshing: false,
        })
        let lastMainId = null
        let refreshInFlight = null
        let retryInFlight = null
        // Local decisions survive stale/repeated host state until the Host
        // acknowledges them. This prevents a second "Add" prompt from inviting
        // a duplicate attachment when a refresh or ACK request fails.
        const localDecisions = new Map()

        function apiErrorFrom(status, body) {
          let message = ''
          if (body && typeof body === 'object') message = body.error || body.message || ''
          const error = new Error(message || `HTTP ${status}`)
          error.status = status
          return error
        }

        async function postJson(path, body) {
          const response = await fetch(`/api/screenshot-inbox${path}`, {
            method: 'POST',
            credentials: 'same-origin',
            cache: 'no-store',
            headers: { 'content-type': 'application/json' },
            body: JSON.stringify(body),
          })
          let payload = null
          try {
            payload = await response.json()
          } catch {
            payload = null
          }
          if (!response.ok) throw apiErrorFrom(response.status, payload)
          return payload
        }

        function failureText(reason) {
          if (reason && typeof reason.status === 'number') {
            return t('error.requestFailed', { status: reason.status })
          }
          if (reason && reason.message) return String(reason.message)
          return t('error.hostUnreachable')
        }

        function mainSessionIds() {
          let list
          try {
            list = sessions.list.getSnapshot()
          } catch {
            return []
          }
          if (!list || !Array.isArray(list.ids)) return []
          return list.ids.filter(id => {
            const summary = list.byId && list.byId[id]
            return summary && summary.retainedBy && (summary.retainedBy.mainView || 0) > 0
          })
        }

        function rememberMainSession() {
          const ids = mainSessionIds()
          if (ids.length > 0 && !ids.includes(lastMainId)) lastMainId = ids[0]
          return ids
        }

        function applyOverrides(next) {
          if (localDecisions.size === 0) return next
          let data = next
          for (const [id, status] of [...localDecisions]) {
            const sourceItem = Array.isArray(next.items)
              ? next.items.find(candidate => candidate.id === id)
              : null
            if (!sourceItem) {
              localDecisions.delete(id)
              continue
            }
            if (sourceItem.status === status) {
              localDecisions.delete(id)
              continue
            }
            const index = data.items.findIndex(candidate => candidate.id === id)
            if (index < 0) continue
            const items = data.items.slice()
            items[index] = { ...items[index], status }
            data = { ...data, items }
            if (data.pendingId === id) data = { ...data, pendingId: null }
            if (data.latest && data.latest.id === id) {
              data = { ...data, latest: { ...data.latest, status } }
            }
          }
          return data
        }

        function acceptState(next) {
          const reconciled = applyOverrides(next)
          const current = store.get()
          const previous = current.data
          const changed = JSON.stringify(previous) !== JSON.stringify(reconciled)
          const pendingChanged = Boolean(previous && previous.pendingId !== reconciled.pendingId)
          const nextActionError = pendingChanged
            ? null
            : current.actionError
          if (!changed && current.loaded && current.error === null && nextActionError === current.actionError) return
          store.set({
            ...current,
            data: changed ? reconciled : previous,
            loaded: true,
            error: null,
            actionError: nextActionError,
          })
        }

        function refreshNow() {
          if (refreshInFlight) return refreshInFlight
          refreshInFlight = (async () => {
            try {
              const response = await fetch('/api/screenshot-inbox/state', {
                credentials: 'same-origin',
                cache: 'no-store',
              })
              if (!response.ok) {
                let payload = null
                try { payload = await response.json() } catch { payload = null }
                throw apiErrorFrom(response.status, payload)
              }
              const next = await response.json()
              rememberMainSession()
              acceptState(next)
              return true
            } catch (reason) {
              const current = store.get()
              store.set({ ...current, error: failureText(reason) })
              return false
            }
          })().finally(() => { refreshInFlight = null })
          return refreshInFlight
        }

        function applyLocalDecision(id, status) {
          localDecisions.set(id, status)
          const current = store.get()
          const data = current.data
          if (!data || !Array.isArray(data.items) || !data.items.some(item => item.id === id)) return
          const items = data.items.map(item => item.id === id ? { ...item, status } : item)
          const latest = data.latest && data.latest.id === id
            ? { ...data.latest, status }
            : data.latest
          store.set({
            ...current,
            data: {
              ...data,
              items,
              latest,
              pendingId: data.pendingId === id ? null : data.pendingId,
            },
          })
        }

        function retryAcks() {
          if (retryInFlight || store.get().busyId !== null || localDecisions.size === 0) return retryInFlight
          retryInFlight = (async () => {
            for (const [id, status] of [...localDecisions]) {
              try {
                await postJson('/ack', { id, action: status })
                await refreshNow()
              } catch {
                break
              }
            }
          })().finally(() => { retryInFlight = null })
          return retryInFlight
        }

        async function refreshScreenshot() {
          const current = store.get()
          if (current.refreshing) return
          store.set({ ...current, refreshing: true })
          try {
            await refreshNow()
          } finally {
            store.set({ ...store.get(), refreshing: false })
          }
        }

        async function prepareConversation() {
          let ids = rememberMainSession()
          let target = lastMainId || ids[0] || null
          const layout = ctx.get('layout')
          let activePanel = null
          try {
            activePanel = layout?.panelInfo?.getSnapshot?.().activePanelId ?? null
          } catch {
            activePanel = null
          }
          if (activePanel !== null) {
            try {
              layout.selectPanel(null)
            } catch {
              // The conversation panel may already be selected by the time this runs.
            }
          }
          if (!target) {
            for (let i = 0; i < 16; i += 1) {
              await sleep(50)
              ids = rememberMainSession()
              target = lastMainId || ids[0] || null
              if (target) break
            }
          }
          if (!target) throw new Error(t('error.noConversation'))

          let opened = false
          for (let i = 0; i < 50; i += 1) {
            ids = mainSessionIds()
            if (ids.includes(target) && sessions.scope(target) && sessions.binding(target)) return target
            if (!opened && i >= 10) {
              opened = true
              try {
                ctx.get('uiWorkspace')?.openSession(target)
              } catch {
                // The wait loop below reports the failure as a localized error.
              }
            }
            await sleep(50)
          }
          ids = rememberMainSession()
          if (ids.length > 0 && sessions.scope(ids[0]) && sessions.binding(ids[0])) return ids[0]
          throw new Error(t('error.noConversation'))
        }

        async function addScreenshot(id) {
          const current = store.get()
          if (current.busyId !== null) return
          const data = current.data
          const item = data && Array.isArray(data.items)
            ? data.items.find(candidate => candidate.id === id)
            : null
          if (!item) {
            store.set({ ...current, actionError: t('error.noImage') })
            return
          }

          store.set({ ...current, busyId: id, actionError: null })
          let conversation = null
          let drafts = null
          let accepted = false
          try {
            const response = await fetch(`/api/screenshot-inbox/image?id=${encodeURIComponent(id)}`, {
              credentials: 'same-origin',
              cache: 'no-store',
            })
            if (!response.ok) {
              throw new Error(response.status === 404 ? t('error.noImage') : t('error.requestFailed', { status: response.status }))
            }
            const blob = await response.blob()
            if (blob.size === 0) throw new Error(t('error.noImage'))
            const file = new File([blob], item.name || 'screenshot.png', { type: blob.type || 'image/png' })

            const target = await prepareConversation()
            conversation = ctx.get('conversation')
            const scope = sessions.scope(target)
            const binding = sessions.binding(target)
            if (!conversation || typeof conversation.createDrafts !== 'function' || !scope || !binding) {
              throw new Error(t('error.attachUnavailable'))
            }
            let ordinary = true
            try {
              ordinary = binding.session.getSnapshot().subagent === null
            } catch {
              ordinary = true
            }
            drafts = Array.from(conversation.createDrafts(target, [file], ordinary))
            const input = conversation.input.for(scope)
            const attached = input.addAttachments(drafts.map(draft => draft.id))
            if (!attached) throw new Error(t('error.attachBlocked'))
            accepted = true
            applyLocalDecision(id, 'added')
            try { input.focus() } catch { /* Focus is a progressive enhancement. */ }

            try {
              await postJson('/ack', { id, action: 'added' })
              await refreshNow()
            } catch (reason) {
              console.warn('[screenshot-inbox] could not acknowledge the added screenshot', reason)
            }
          } catch (reason) {
            if (!accepted && drafts && conversation) {
              try { conversation.releaseDraftAttachments(drafts) } catch { /* Ignore cleanup failures. */ }
            }
            store.set({ ...store.get(), actionError: failureText(reason) })
          } finally {
            store.set({ ...store.get(), busyId: null })
          }
        }

        async function dismissScreenshot(id) {
          const current = store.get()
          if (current.busyId !== null) return
          store.set({ ...current, busyId: id, actionError: null })
          applyLocalDecision(id, 'dismissed')
          try {
            await postJson('/ack', { id, action: 'dismissed' })
            await refreshNow()
          } catch (reason) {
            console.warn('[screenshot-inbox] could not acknowledge the dismissed screenshot', reason)
          } finally {
            store.set({ ...store.get(), busyId: null })
          }
        }

        ctx.effect(() => {
          let alive = true
          const tick = () => {
            if (!alive) return
            void refreshNow()
            if (localDecisions.size > 0) void retryAcks()
          }
          tick()
          const timer = setInterval(tick, 900)
          window.addEventListener('focus', tick)
          const onVisibility = () => {
            if (document.visibilityState === 'visible') tick()
          }
          document.addEventListener('visibilitychange', onVisibility)
          return () => {
            alive = false
            clearInterval(timer)
            window.removeEventListener('focus', tick)
            document.removeEventListener('visibilitychange', onVisibility)
          }
        }, 'screenshot-inbox: state polling')

        ctx.slots.inject('sidebar.panellist', () => ctx.slots.register({
          name: 'sidebar.panellist',
          id: 'screenshot-inbox',
          order: 30,
          label: () => ctx.locale.bind(NS)('panel.title'),
          locale: NS,
        }, PanelIcon))

        ctx.slots.inject('main', () => ctx.slots.register({
          name: 'main',
          key: 'screenshot-inbox',
          locale: NS,
          inject: () => ({ store, addScreenshot, refreshScreenshot }),
        }, ScreenshotInboxPanel))

        ctx.slots.inject('shell.overlay', () => ctx.slots.register({
          name: 'shell.overlay',
          id: 'screenshot-inbox.prompt',
          order: 60,
          locale: NS,
          inject: () => ({ store, addScreenshot, dismissScreenshot }),
        }, ScreenshotPrompt))
      },
    }
}

function createCleanerFeature(require) {
    const React = require('react')
    const h = React.createElement

    const NS = 'dsh-session-cleaner'

    const EN = {
      'panel.title': 'Session Cleaner',
      'panel.desc': 'Archive a conversation to hide it from the sidebar, or delete it permanently from local storage. Permanent deletion asks for confirmation twice.',
      'panel.count': '{count} conversations',
      'panel.archivedCount': '{count} archived',
      'panel.empty': 'No conversations to clean up.',
      'panel.loading': 'Loading conversations…',
      'panel.archive': 'Archive',
      'panel.restore': 'Restore',
      'panel.archivedTitle': 'Archived',
      'panel.delete': 'Delete',
      'panel.workspaceLabel': 'Workspace',
      'panel.allWorkspaces': 'All workspaces',
      'panel.untitledWorkspace': 'Untitled workspace',
      'panel.ungrouped': 'Ungrouped',
      'panel.selectedCount': '{count} selected',
      'panel.selectAll': 'Select all in list',
      'panel.selectAllWorkspace': 'Select all in this workspace',
      'panel.selectSession': 'Select {title}',
      'panel.archiveSelected': 'Archive selected',
      'panel.deleteSelected': 'Delete selected',
      'panel.emptyWorkspace': 'No conversations to clean up in this workspace.',
      'panel.running': 'Running',
      'panel.restoreHint': 'Archived conversations stay on this device and can be shown again from the sidebar view options. Permanent deletion removes the local session log, projection cache, and workspace references.',
      'menu.archive': 'Archive conversation',
      'menu.unarchive': 'Unarchive',
      'menu.delete': 'Delete conversation',
      'dialog.archive.title': 'Archive conversation?',
      'dialog.archive.desc': '“{title}” will be removed from the sidebar and archived locally. You can restore it from the archived view.',
      'dialog.archive.confirm': 'Archive',
      'dialog.delete.title': 'Delete conversation?',
      'dialog.delete.desc': '“{title}” will be removed from DSH. This is permanent.',
      'dialog.deleteFinal.title': 'Permanently delete?',
      'dialog.deleteFinal.desc': 'This erases the local session log, projection cache, and workspace references for “{title}”.',
      'dialog.deleteFinal.warning': 'This action is irreversible. The conversation cannot be restored.',
      'dialog.deleteFinal.confirm': 'Delete permanently',
      'dialog.continue': 'Continue',
      'dialog.activeArchive': 'This conversation is still running. Stop its running work and archive it?',
      'dialog.archiveBatch.title': 'Archive selected conversations?',
      'dialog.archiveBatch.desc': '{count} conversations will be removed from the sidebar and archived locally. You can restore them from the archived section.',
      'dialog.activeArchiveBatch': 'Some of the selected conversations are still running. Stop their running work and archive them?',
      'dialog.deleteBatch.title': 'Delete selected conversations?',
      'dialog.deleteBatch.desc': '{count} conversations will be removed from DSH. This is permanent.',
      'dialog.deleteFinalBatch.title': 'Permanently delete selected conversations?',
      'dialog.deleteFinalBatch.desc': 'This erases the local session logs, projection caches, and workspace references for {count} conversations.',
      'dialog.cancel': 'Cancel',
      'dialog.stopAndArchive': 'Stop and archive',
      'dialog.working': 'Working…',
      'dialog.error': 'Could not complete this action: {message}',
      'dialog.protected': 'You cannot permanently delete the conversation you are currently viewing. Switch to another conversation first.',
      'unnamed': 'Untitled conversation',
    }

    const ZH = {
      'panel.title': '对话清理',
      'panel.desc': '归档会把对话从侧栏移除；彻底删除会从本机清除会话记录。彻底删除需要连续确认两次。',
      'panel.count': '{count} 个对话',
      'panel.archivedCount': '{count} 个已归档',
      'panel.empty': '没有可清理的对话。',
      'panel.loading': '正在加载对话…',
      'panel.archive': '归档',
      'panel.restore': '恢复',
      'panel.archivedTitle': '已归档',
      'panel.delete': '删除',
      'panel.workspaceLabel': '工作区',
      'panel.allWorkspaces': '全部工作区',
      'panel.untitledWorkspace': '未命名工作区',
      'panel.ungrouped': '未分组',
      'panel.selectedCount': '已选 {count} 条',
      'panel.selectAll': '全选当前列表',
      'panel.selectAllWorkspace': '全选此工作区',
      'panel.selectSession': '选择 {title}',
      'panel.archiveSelected': '归档所选',
      'panel.deleteSelected': '彻底删除所选',
      'panel.emptyWorkspace': '此工作区没有可清理的对话。',
      'panel.running': '运行中',
      'panel.restoreHint': '已归档的对话仍保存在本机，可在侧栏视图选项中重新显示。彻底删除会移除本地会话日志、投影缓存和工作区引用。',
      'menu.archive': '归档此对话',
      'menu.unarchive': '取消归档',
      'menu.delete': '删除对话',
      'dialog.archive.title': '归档这条对话？',
      'dialog.archive.desc': '“{title}”将从侧栏移除，并在本机归档保留。可从已归档视图恢复。',
      'dialog.archive.confirm': '归档',
      'dialog.delete.title': '删除这条对话？',
      'dialog.delete.desc': '“{title}”将从 DSH 移除。这是不可恢复的操作。',
      'dialog.deleteFinal.title': '彻底删除？',
      'dialog.deleteFinal.desc': '这将清除“{title}”的本地会话日志、投影缓存和工作区引用。',
      'dialog.deleteFinal.warning': '此操作不可撤销，对话无法恢复。',
      'dialog.deleteFinal.confirm': '彻底删除',
      'dialog.continue': '继续',
      'dialog.activeArchive': '该对话仍在运行。要停止它并归档吗？',
      'dialog.archiveBatch.title': '归档所选对话？',
      'dialog.archiveBatch.desc': '将把所选的 {count} 条对话从侧栏移除，并在本机归档保留。可在已归档区域恢复。',
      'dialog.activeArchiveBatch': '所选对话中有仍在运行的项目。要停止它们并归档吗？',
      'dialog.deleteBatch.title': '删除所选对话？',
      'dialog.deleteBatch.desc': '将把所选的 {count} 条对话从 DSH 移除。这是不可恢复的操作。',
      'dialog.deleteFinalBatch.title': '彻底删除所选对话？',
      'dialog.deleteFinalBatch.desc': '这将清除所选的 {count} 条对话的本地会话日志、投影缓存和工作区引用。',
      'dialog.cancel': '取消',
      'dialog.stopAndArchive': '停止并归档',
      'dialog.working': '处理中…',
      'dialog.error': '操作失败：{message}',
      'dialog.protected': '不能彻底删除当前正在查看的对话。请先切换到其他对话。',
      'unnamed': '未命名对话',
    }

    const C = {
      base: 'var(--dsw-alias-bg-base)',
      layer1: 'var(--dsw-alias-bg-layer-1)',
      layer2: 'var(--dsw-alias-bg-layer-2)',
      overlay: 'var(--dsw-alias-bg-overlay)',
      border1: 'var(--dsw-alias-border-l1)',
      border2: 'var(--dsw-alias-border-l2)',
      text: 'var(--dsw-alias-label-primary)',
      muted: 'var(--dsw-alias-label-secondary)',
      brand: 'var(--dsw-alias-brand-primary)',
      danger: 'var(--dsw-alias-state-error-primary)',
    }

    const S = {
      panel: {
        height: '100%',
        overflowY: 'auto',
        boxSizing: 'border-box',
        background: C.base,
        color: C.text,
      },
      panelInner: {
        maxWidth: 880,
        margin: '0 auto',
        padding: '36px 32px 72px',
        boxSizing: 'border-box',
      },
      hero: {
        display: 'flex',
        alignItems: 'flex-start',
        gap: 16,
      },
      heroIcon: {
        width: 46,
        height: 46,
        flex: '0 0 auto',
        display: 'grid',
        placeItems: 'center',
        color: C.brand,
        background: C.layer2,
        border: '1px solid ' + C.border1,
        borderRadius: 13,
      },
      title: {
        margin: 0,
        fontSize: 24,
        lineHeight: 1.25,
        fontWeight: 650,
        letterSpacing: '-0.01em',
        color: C.text,
      },
      desc: {
        maxWidth: 680,
        margin: '9px 0 0',
        fontSize: 13,
        lineHeight: 1.75,
        color: C.muted,
      },
      statRow: {
        display: 'flex',
        flexWrap: 'wrap',
        gap: 8,
        marginTop: 20,
      },
      stat: {
        padding: '5px 10px',
        border: '1px solid ' + C.border1,
        borderRadius: 999,
        background: C.layer1,
        color: C.muted,
        fontSize: 12,
        lineHeight: 1.4,
      },
      list: {
        listStyle: 'none',
        margin: '22px 0 0',
        padding: 0,
        overflow: 'hidden',
        border: '1px solid ' + C.border1,
        borderRadius: 14,
        background: C.layer1,
      },
      row: {
        display: 'flex',
        alignItems: 'center',
        gap: 14,
        padding: '13px 16px',
        borderTop: '1px solid ' + C.border1,
      },
      rowFirst: {
        borderTop: 'none',
      },
      rowMain: {
        flex: '1 1 auto',
        minWidth: 0,
        display: 'flex',
        flexDirection: 'column',
        gap: 4,
        margin: 0,
        padding: 0,
        border: 'none',
        background: 'transparent',
        color: 'inherit',
        font: 'inherit',
        textAlign: 'left',
        cursor: 'pointer',
        borderRadius: 6,
      },
      rowTitle: {
        overflow: 'hidden',
        textOverflow: 'ellipsis',
        whiteSpace: 'nowrap',
        fontSize: 14,
        fontWeight: 600,
        lineHeight: 1.4,
      },
      rowMeta: {
        overflow: 'hidden',
        textOverflow: 'ellipsis',
        whiteSpace: 'nowrap',
        fontSize: 12,
        lineHeight: 1.4,
        color: C.muted,
      },
      empty: {
        marginTop: 22,
        padding: '34px 20px',
        border: '1px dashed ' + C.border2,
        borderRadius: 14,
        color: C.muted,
        fontSize: 13,
        textAlign: 'center',
        background: C.layer1,
      },
      footnote: {
        margin: '18px 2px 0',
        fontSize: 12,
        lineHeight: 1.7,
        color: C.muted,
      },
      sectionTitle: {
        margin: '28px 2px 0',
        fontSize: 15,
        lineHeight: 1.4,
        fontWeight: 600,
        color: C.text,
      },
      checkbox: {
        width: 15,
        height: 15,
        margin: 0,
        accentColor: C.brand,
        cursor: 'pointer',
      },
      batchHeader: {
        display: 'flex',
        alignItems: 'center',
        gap: 12,
        flexWrap: 'wrap',
        marginTop: 22,
      },
      selectLabel: {
        display: 'flex',
        alignItems: 'center',
        gap: 8,
        fontSize: 12,
        color: C.muted,
        fontWeight: 500,
      },
      select: {
        minHeight: 32,
        boxSizing: 'border-box',
        padding: '5px 10px',
        border: '1px solid ' + C.border2,
        borderRadius: 8,
        background: C.layer1,
        color: C.text,
        font: 'inherit',
        fontSize: 13,
        cursor: 'pointer',
      },
      batchBar: {
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        gap: 12,
        flexWrap: 'wrap',
        marginTop: 12,
        padding: '10px 12px',
        border: '1px solid ' + C.border1,
        borderRadius: 10,
        background: C.layer1,
      },
      checkLabel: {
        display: 'inline-flex',
        alignItems: 'center',
        gap: 8,
        color: C.text,
        fontSize: 13,
        cursor: 'pointer',
      },
      batchActions: {
        display: 'flex',
        alignItems: 'center',
        gap: 8,
        flexWrap: 'wrap',
      },
      buttonBase: {
        display: 'inline-flex',
        alignItems: 'center',
        justifyContent: 'center',
        minHeight: 30,
        boxSizing: 'border-box',
        padding: '5px 12px',
        border: '1px solid ' + C.border2,
        borderRadius: 8,
        background: C.layer1,
        color: C.text,
        font: 'inherit',
        fontSize: 13,
        lineHeight: '18px',
        cursor: 'pointer',
        whiteSpace: 'nowrap',
      },
      buttonOutlineHover: {
        background: C.layer2,
      },
      buttonDanger: {
        borderColor: C.danger,
        background: 'color-mix(in srgb, ' + C.danger + ' 12%, transparent)',
        color: C.danger,
      },
      buttonDangerHover: {
        background: 'color-mix(in srgb, ' + C.danger + ' 20%, transparent)',
      },
      buttonDisabled: {
        opacity: 0.55,
        cursor: 'default',
      },
      menuItem: {
        display: 'flex',
        alignItems: 'center',
        gap: 7,
        width: '100%',
        boxSizing: 'border-box',
        margin: 0,
        padding: '4px 7px',
        border: 'none',
        borderRadius: 'var(--dsw-radius-md)',
        background: 'transparent',
        color: C.text,
        font: 'inherit',
        fontSize: 'calc(var(--dsh-content-font-size-secondary, 13px) - 1px)',
        lineHeight: '20px',
        textAlign: 'left',
        cursor: 'pointer',
      },
      menuItemHover: {
        background: 'var(--dsw-alias-interactive-bg-hover)',
      },
      backdrop: {
        position: 'fixed',
        inset: 0,
        zIndex: 2000,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        boxSizing: 'border-box',
        padding: 24,
        background: 'color-mix(in srgb, ' + C.base + ' 58%, transparent)',
        pointerEvents: 'auto',
      },
      dialog: {
        width: 'min(440px, 100%)',
        maxHeight: 'calc(100vh - 48px)',
        overflowY: 'auto',
        boxSizing: 'border-box',
        padding: 22,
        border: '1px solid ' + C.border1,
        borderRadius: 15,
        background: C.overlay,
        color: C.text,
        boxShadow: '0 18px 48px color-mix(in srgb, ' + C.base + ' 35%, transparent)',
      },
      dialogHead: {
        display: 'flex',
        alignItems: 'center',
        gap: 10,
      },
      dialogIcon: {
        width: 32,
        height: 32,
        flex: '0 0 auto',
        display: 'grid',
        placeItems: 'center',
        borderRadius: 9,
        color: C.danger,
        background: 'color-mix(in srgb, ' + C.danger + ' 12%, transparent)',
      },
      dialogTitle: {
        margin: 0,
        fontSize: 17,
        lineHeight: 1.4,
        fontWeight: 650,
        color: C.text,
      },
      dialogDesc: {
        margin: '14px 0 0',
        fontSize: 13,
        lineHeight: 1.75,
        color: C.muted,
        overflowWrap: 'anywhere',
      },
      dialogNotice: {
        margin: '12px 0 0',
        padding: '9px 11px',
        border: '1px solid color-mix(in srgb, ' + C.danger + ' 35%, ' + C.border1 + ')',
        borderRadius: 9,
        background: 'color-mix(in srgb, ' + C.danger + ' 9%, transparent)',
        color: C.text,
        fontSize: 13,
        lineHeight: 1.6,
      },
      errorBox: {
        margin: '12px 0 0',
        padding: '9px 11px',
        border: '1px solid color-mix(in srgb, ' + C.danger + ' 45%, ' + C.border1 + ')',
        borderRadius: 9,
        background: 'color-mix(in srgb, ' + C.danger + ' 11%, transparent)',
        color: C.danger,
        fontSize: 12,
        lineHeight: 1.6,
        overflowWrap: 'anywhere',
      },
      status: {
        margin: '12px 0 0',
        fontSize: 12,
        color: C.muted,
      },
      dialogActions: {
        display: 'flex',
        justifyContent: 'flex-end',
        gap: 8,
        marginTop: 22,
      },
    }

    function sessionGlyph(size, color) {
      return h('svg', {
        viewBox: '0 0 64 64',
        width: size,
        height: size,
        fill: 'none',
        'aria-hidden': true,
        style: { display: 'block', color: color || 'currentColor' },
      },
        h('rect', {
          x: 7, y: 9, width: 50, height: 36, rx: 11,
          stroke: 'currentColor', strokeWidth: 4,
        }),
        h('path', {
          d: 'M19 44 L16 54 L30 46',
          stroke: 'currentColor', strokeWidth: 4, strokeLinejoin: 'round',
        }),
        h('path', {
          d: 'M24 22h16M29 22v-3h6v3M27 27h10l-1 13h-8z',
          stroke: 'currentColor', strokeWidth: 3,
          strokeLinecap: 'round', strokeLinejoin: 'round',
        }),
        h('path', {
          d: 'M30 30v7M34 30v7',
          stroke: 'currentColor', strokeWidth: 2.4, strokeLinecap: 'round',
        }),
      )
    }

    function archiveGlyph(size) {
      return h('svg', {
        viewBox: '0 0 16 16',
        width: size,
        height: size,
        fill: 'none',
        'aria-hidden': true,
        style: { display: 'block', color: 'var(--dsw-alias-menu-icon)' },
      },
        h('rect', {
          x: 2, y: 5, width: 12, height: 8.5, rx: 1.5,
          stroke: 'currentColor', strokeWidth: 1.2,
        }),
        h('path', {
          d: 'M1.5 5h13M6 2.5h4v2.5H6z',
          stroke: 'currentColor', strokeWidth: 1.2,
          strokeLinecap: 'round', strokeLinejoin: 'round',
        }),
        h('path', {
          d: 'M6.5 8.5h3',
          stroke: 'currentColor', strokeWidth: 1.2, strokeLinecap: 'round',
        }),
      )
    }

    function unarchiveGlyph(size) {
      return h('svg', {
        viewBox: '0 0 16 16',
        width: size,
        height: size,
        fill: 'none',
        'aria-hidden': true,
        style: { display: 'block', color: 'var(--dsw-alias-menu-icon)' },
      },
        h('rect', {
          x: 2, y: 5, width: 12, height: 8.5, rx: 1.5,
          stroke: 'currentColor', strokeWidth: 1.2,
        }),
        h('path', {
          d: 'M1.5 5h13M6 2.5h4v2.5H6z',
          stroke: 'currentColor', strokeWidth: 1.2,
          strokeLinecap: 'round', strokeLinejoin: 'round',
        }),
        h('path', {
          d: 'M8 11V7.5M6.3 9.2L8 7.5l1.7 1.7',
          stroke: 'currentColor', strokeWidth: 1.2,
          strokeLinecap: 'round', strokeLinejoin: 'round',
        }),
      )
    }

    function trashGlyph(size) {
      return h('svg', {
        viewBox: '0 0 16 16',
        width: size,
        height: size,
        fill: 'none',
        'aria-hidden': true,
        style: { display: 'block', color: 'var(--dsw-alias-menu-icon)' },
      },
        h('path', {
          d: 'M3 4h10M6 4V2.5h4V4M4.5 4l.7 9.5h5.6L11.5 4M6.5 6.5v5M9.5 6.5v5',
          stroke: 'currentColor', strokeWidth: 1.2,
          strokeLinecap: 'round', strokeLinejoin: 'round',
        }),
      )
    }

    function createSignal(initial) {
      let value = initial
      const listeners = new Set()
      return {
        get: () => value,
        set: (next) => {
          value = typeof next === 'function' ? next(value) : next
          for (const listener of listeners) listener()
        },
        subscribe: (listener) => {
          listeners.add(listener)
          return () => listeners.delete(listener)
        },
      }
    }

    function useSignal(signal) {
      return React.useSyncExternalStore(signal.subscribe, signal.get, signal.get)
    }

    function useHover() {
      const [hovered, setHovered] = React.useState(false)
      return [
        hovered,
        {
          onMouseEnter: () => setHovered(true),
          onMouseLeave: () => setHovered(false),
        },
      ]
    }

    function Button({ children, onClick, disabled, variant, buttonRef }) {
      const [hovered, hoverProps] = useHover()
      const danger = variant === 'danger'
      return h('button', {
        ref: buttonRef,
        type: 'button',
        disabled,
        ...hoverProps,
        style: {
          ...S.buttonBase,
          ...(danger ? S.buttonDanger : null),
          ...(hovered && !disabled ? (danger ? S.buttonDangerHover : S.buttonOutlineHover) : null),
          ...(disabled ? S.buttonDisabled : null),
        },
        onClick,
      }, children)
    }

    function PanelIcon({ size, active }) {
      return h('span', {
        style: {
          display: 'inline-flex',
          color: active ? C.brand : 'inherit',
        },
      }, sessionGlyph(size || 18))
    }

    function ArchiveSessionMenuItem({
      sessionId, displayTitle, useMenuOpenState, useWorkspaces, requestAction, unarchiveSession, t,
    }) {
      const [hovered, hoverProps] = useHover()
      const [, setMenuOpen] = useMenuOpenState()
      const archived = useWorkspaces((snapshot) => Array.isArray(snapshot && snapshot.archivedSessionIds)
        && snapshot.archivedSessionIds.includes(sessionId))
      const title = displayTitle && displayTitle.trim() ? displayTitle : t('unnamed')

      return h('button', {
        type: 'button',
        role: 'menuitem',
        ...hoverProps,
        style: {
          ...S.menuItem,
          ...(hovered ? S.menuItemHover : null),
        },
        onClick: () => {
          setMenuOpen(false)
          if (archived) unarchiveSession(sessionId)
          else requestAction({ kind: 'archive', sessionId, displayTitle: title })
        },
      },
        archived ? unarchiveGlyph(14) : archiveGlyph(14),
        h('span', null, t(archived ? 'menu.unarchive' : 'menu.archive')),
      )
    }

    function DeleteSessionMenuItem({
      sessionId, displayTitle, useMenuOpenState, requestAction, t,
    }) {
      const [hovered, hoverProps] = useHover()
      const [, setMenuOpen] = useMenuOpenState()

      return h('button', {
        type: 'button',
        role: 'menuitem',
        ...hoverProps,
        style: {
          ...S.menuItem,
          ...(hovered ? S.menuItemHover : null),
        },
        onClick: () => {
          setMenuOpen(false)
          requestAction({
            kind: 'delete',
            sessionId,
            displayTitle: displayTitle && displayTitle.trim() ? displayTitle : t('unnamed'),
          })
        },
      },
        trashGlyph(14),
        h('span', null, t('menu.delete')),
      )
    }

    function SessionRow({
      session, first, archived, checked, onToggle, requestAction, unarchiveSession, openSession, t,
    }) {
      const [hovered, hoverProps] = useHover()
      const title = session.displayTitle && session.displayTitle.trim()
        ? session.displayTitle
        : t('unnamed')
      const meta = [formatTime(session.updatedAt), session.running ? t('panel.running') : null]
        .filter(Boolean)
        .join(' · ')

      return h('li', {
        style: {
          ...S.row,
          ...(first ? S.rowFirst : null),
        },
      },
        !archived && onToggle
          ? h('input', {
              type: 'checkbox',
              checked: Boolean(checked),
              onChange: () => onToggle(session.id),
              'aria-label': t('panel.selectSession', { title }),
              style: { ...S.checkbox, flex: '0 0 auto' },
            })
          : null,
        archived
          ? h('div', { style: S.rowMain },
              h('span', { style: S.rowTitle }, title),
              h('span', { style: S.rowMeta }, meta),
            )
          : h('button', {
              type: 'button',
              ...hoverProps,
              style: S.rowMain,
              onClick: () => openSession(session.id),
            },
              h('span', {
                style: {
                  ...S.rowTitle,
                  color: hovered ? C.brand : C.text,
                },
              }, title),
              h('span', { style: S.rowMeta }, meta),
            ),
        h('div', { style: { display: 'flex', flex: '0 0 auto', gap: 6 } },
          archived
            ? h(Button, {
                onClick: () => unarchiveSession(session.id),
              }, t('panel.restore'))
            : h(Button, {
                onClick: () => requestAction({ kind: 'archive', sessionId: session.id, displayTitle: title }),
              }, t('panel.archive')),
          h(Button, {
            variant: 'danger',
            onClick: () => requestAction({ kind: 'delete', sessionId: session.id, displayTitle: title }),
          }, t('panel.delete')),
        ),
      )
    }

    function SessionCleanerPanel({
      useSessions, useWorkspaces, requestAction, unarchiveSession, openSession, t,
    }) {
      const list = useSessions((snapshot) => snapshot)
      const workspace = useWorkspaces((snapshot) => snapshot)
      const archived = React.useMemo(() => {
        const ids = workspace && Array.isArray(workspace.archivedSessionIds)
          ? workspace.archivedSessionIds
          : []
        return new Set(ids)
      }, [workspace])

      const activeSessions = React.useMemo(() => {
        const byId = (list && list.byId) || {}
        const ids = list && Array.isArray(list.ids) ? list.ids : Object.keys(byId)
        return ids
          .map((id) => byId[id])
          .filter((session) => session
            && session.origin !== 'subagent'
            && session.blank !== true
            && !archived.has(session.id))
          .sort((a, b) => (b.updatedAt || 0) - (a.updatedAt || 0))
      }, [list, archived])

      const archivedSessions = React.useMemo(() => {
        const byId = (list && list.byId) || {}
        const ids = list && Array.isArray(list.ids) ? list.ids : Object.keys(byId)
        return ids
          .map((id) => byId[id])
          .filter((session) => session
            && session.origin !== 'subagent'
            && session.blank !== true
            && archived.has(session.id))
          .sort((a, b) => (b.updatedAt || 0) - (a.updatedAt || 0))
      }, [list, archived])

      const workspaceItems = React.useMemo(
        () => (workspace && Array.isArray(workspace.items) ? workspace.items : []),
        [workspace],
      )
      const membership = React.useMemo(() => {
        const map = new Map()
        for (const item of workspaceItems) {
          if (!item || !Array.isArray(item.sessionIds)) continue
          for (const sessionId of item.sessionIds) map.set(sessionId, item.workspaceId)
        }
        return map
      }, [workspaceItems])

      const workspaceOptions = React.useMemo(() => {
        const options = [{ id: 'all', title: t('panel.allWorkspaces'), count: activeSessions.length }]
        for (const item of workspaceItems) {
          const count = activeSessions.filter((session) => membership.get(session.id) === item.workspaceId).length
          if (count === 0) continue
          options.push({
            id: item.workspaceId,
            title: item.title || item.path || t('panel.untitledWorkspace'),
            count,
          })
        }
        const ungrouped = activeSessions.filter((session) => !membership.has(session.id)).length
        if (ungrouped > 0) options.push({ id: '__ungrouped__', title: t('panel.ungrouped'), count: ungrouped })
        return options
      }, [activeSessions, workspaceItems, membership, t])

      const [workspaceFilter, setWorkspaceFilter] = React.useState('all')
      const [selectedIds, setSelectedIds] = React.useState([])
      const selectedSet = React.useMemo(() => new Set(selectedIds), [selectedIds])

      const filteredSessions = React.useMemo(() => {
        if (workspaceFilter === 'all') return activeSessions
        if (workspaceFilter === '__ungrouped__') {
          return activeSessions.filter((session) => !membership.has(session.id))
        }
        return activeSessions.filter((session) => membership.get(session.id) === workspaceFilter)
      }, [activeSessions, workspaceFilter, membership])

      const visibleKey = filteredSessions.map((session) => session.id).join('|')
      React.useEffect(() => {
        const allowed = new Set(visibleKey ? visibleKey.split('|') : [])
        setSelectedIds((previous) => {
          const next = previous.filter((id) => allowed.has(id))
          return next.length === previous.length ? previous : next
        })
      }, [visibleKey])

      const loading = !list || list.phase === 'loading'
      const allSelected = filteredSessions.length > 0
        && filteredSessions.every((session) => selectedSet.has(session.id))
      const toggleAll = () => {
        setSelectedIds(allSelected ? [] : filteredSessions.map((session) => session.id))
      }
      const toggleOne = (sessionId) => {
        setSelectedIds((previous) => previous.includes(sessionId)
          ? previous.filter((id) => id !== sessionId)
          : [...previous, sessionId])
      }
      const changeWorkspace = (event) => {
        setWorkspaceFilter(event.target.value)
        setSelectedIds([])
      }
      const selectedCount = selectedIds.length

      return h('div', { style: S.panel },
        h('div', { style: S.panelInner },
          h('div', { style: S.hero },
            h('div', { style: S.heroIcon }, sessionGlyph(28)),
            h('div', { style: { minWidth: 0 } },
              h('h1', { style: S.title }, t('panel.title')),
              h('p', { style: S.desc }, t('panel.desc')),
            ),
          ),
          h('div', { style: S.statRow },
            h('span', { style: S.stat }, t('panel.count', { count: activeSessions.length })),
            archivedSessions.length > 0
              ? h('span', { style: S.stat }, t('panel.archivedCount', { count: archivedSessions.length }))
              : null,
          ),
          loading
            ? h('div', { style: S.empty }, t('panel.loading'))
            : activeSessions.length === 0
              ? h('div', { style: S.empty }, t('panel.empty'))
              : h(React.Fragment, null,
                  h('div', { style: S.batchHeader },
                    h('label', { style: S.selectLabel },
                      h('span', null, t('panel.workspaceLabel')),
                      h('select', {
                        value: workspaceFilter,
                        onChange: changeWorkspace,
                        style: S.select,
                      }, workspaceOptions.map((option) => h('option', {
                        key: option.id,
                        value: option.id,
                      }, `${option.title} (${option.count})`))),
                    ),
                    h('span', { style: S.stat }, t('panel.selectedCount', { count: selectedCount })),
                  ),
                  h('div', { style: S.batchBar },
                    h('label', { style: S.checkLabel },
                      h('input', {
                        type: 'checkbox',
                        checked: allSelected,
                        onChange: toggleAll,
                        disabled: filteredSessions.length === 0,
                        style: S.checkbox,
                      }),
                      h('span', null, workspaceFilter === 'all'
                        ? t('panel.selectAll')
                        : t('panel.selectAllWorkspace')),
                    ),
                    h('div', { style: S.batchActions },
                      h(Button, {
                        disabled: selectedCount === 0,
                        onClick: () => requestAction({ kind: 'archive', sessionIds: selectedIds }),
                      }, t('panel.archiveSelected')),
                      h(Button, {
                        variant: 'danger',
                        disabled: selectedCount === 0,
                        onClick: () => requestAction({ kind: 'delete', sessionIds: selectedIds }),
                      }, t('panel.deleteSelected')),
                    ),
                  ),
                  filteredSessions.length === 0
                    ? h('div', { style: S.empty }, t('panel.emptyWorkspace'))
                    : h('ul', { style: S.list },
                        filteredSessions.map((session, index) => h(SessionRow, {
                          key: session.id,
                          session,
                          first: index === 0,
                          archived: false,
                          checked: selectedSet.has(session.id),
                          onToggle: toggleOne,
                          requestAction,
                          unarchiveSession,
                          openSession,
                          t,
                        })),
                      ),
                ),
          archivedSessions.length > 0
            ? h('div', null,
                h('h2', { style: S.sectionTitle }, t('panel.archivedTitle')),
                h('ul', { style: S.list },
                  archivedSessions.map((session, index) => h(SessionRow, {
                    key: session.id,
                    session,
                    first: index === 0,
                    archived: true,
                    requestAction,
                    unarchiveSession,
                    openSession,
                    t,
                  })),
                ),
              )
            : null,
          h('p', { style: S.footnote }, t('panel.restoreHint')),
        ),
      )
    }

    function ActionDialog({ action, archiveSessions, hardDelete, isProtectedSession, t }) {
      const request = useSignal(action)
      const [busy, setBusy] = React.useState(false)
      const [error, setError] = React.useState(null)
      const [needsStop, setNeedsStop] = React.useState(false)
      const [pendingActiveIds, setPendingActiveIds] = React.useState([])
      const [step, setStep] = React.useState(1)
      const cancelRef = React.useRef(null)
      const sessionIds = request
        ? (Array.isArray(request.sessionIds)
            ? request.sessionIds
            : request.sessionId ? [request.sessionId] : [])
        : []
      const requestedBatch = Boolean(request && Array.isArray(request.sessionIds))
      const requestKey = sessionIds.join('|')
      const kind = request ? request.kind : null

      React.useEffect(() => {
        setBusy(false)
        setError(null)
        setNeedsStop(false)
        setPendingActiveIds([])
        setStep(1)
      }, [requestKey, kind])

      React.useEffect(() => {
        if (sessionIds.length === 0) return undefined
        const previous = document.body.style.overflow
        document.body.style.overflow = 'hidden'
        return () => {
          document.body.style.overflow = previous
        }
      }, [requestKey])

      React.useEffect(() => {
        if (sessionIds.length === 0) return undefined
        const onKeyDown = (event) => {
          if (event.key === 'Escape' && !busy) action.set(null)
        }
        window.addEventListener('keydown', onKeyDown)
        return () => window.removeEventListener('keydown', onKeyDown)
      }, [requestKey, busy, action])

      React.useEffect(() => {
        if (sessionIds.length > 0 && cancelRef.current) cancelRef.current.focus()
      }, [requestKey])

      if (request === null) return null

      const close = () => {
        if (!busy) action.set(null)
      }

      const runArchive = async (stopActivity) => {
        setBusy(true)
        setError(null)
        const ids = stopActivity && pendingActiveIds.length > 0 ? pendingActiveIds : sessionIds
        try {
          await archiveSessions(ids, stopActivity ? { stopActivity: true } : undefined)
          action.set(null)
        } catch (reason) {
          const activeIds = reason && Array.isArray(reason.activeSessionIds) ? reason.activeSessionIds : []
          if (!stopActivity && activeIds.length > 0) {
            setPendingActiveIds(activeIds)
            setNeedsStop(true)
          } else {
            setError(reason instanceof Error ? reason.message : String(reason))
          }
        } finally {
          setBusy(false)
        }
      }

      const runDelete = async () => {
        setBusy(true)
        setError(null)
        try {
          await hardDelete(sessionIds)
          action.set(null)
        } catch (reason) {
          setError(reason instanceof Error ? reason.message : String(reason))
        } finally {
          setBusy(false)
        }
      }

      const isDelete = request.kind === 'delete'
      const finalStep = isDelete && step === 2
      const title = request.kind === 'archive'
        ? t(requestedBatch ? 'dialog.archiveBatch.title' : 'dialog.archive.title')
        : finalStep
          ? t(requestedBatch ? 'dialog.deleteFinalBatch.title' : 'dialog.deleteFinal.title')
          : t(requestedBatch ? 'dialog.deleteBatch.title' : 'dialog.delete.title')
      const desc = request.kind === 'archive'
        ? t(requestedBatch ? 'dialog.archiveBatch.desc' : 'dialog.archive.desc', {
            title: request.displayTitle,
            count: sessionIds.length,
          })
        : finalStep
          ? t(requestedBatch ? 'dialog.deleteFinalBatch.desc' : 'dialog.deleteFinal.desc', {
              title: request.displayTitle,
              count: sessionIds.length,
            })
          : t(requestedBatch ? 'dialog.deleteBatch.desc' : 'dialog.delete.desc', {
              title: request.displayTitle,
              count: sessionIds.length,
            })
      const confirmLabel = request.kind === 'archive'
        ? needsStop ? t('dialog.stopAndArchive') : t('dialog.archive.confirm')
        : finalStep
          ? t('dialog.deleteFinal.confirm')
          : t('dialog.continue')

      return h('div', {
        style: S.backdrop,
        onMouseDown: (event) => {
          if (event.target === event.currentTarget) close()
        },
      },
        h('div', {
          role: 'dialog',
          'aria-modal': 'true',
          'aria-labelledby': 'dsc-dialog-title',
          'aria-describedby': 'dsc-dialog-desc',
          style: S.dialog,
          onKeyDown: (event) => {
            if (event.key !== 'Tab') return
            const buttons = Array.from(event.currentTarget.querySelectorAll('button:not([disabled])'))
            if (buttons.length === 0) return
            const first = buttons[0]
            const last = buttons[buttons.length - 1]
            if (event.shiftKey && document.activeElement === first) {
              event.preventDefault()
              last.focus()
            } else if (!event.shiftKey && document.activeElement === last) {
              event.preventDefault()
              first.focus()
            }
          },
        },
          h('div', { style: S.dialogHead },
            h('div', {
              style: isDelete
                ? S.dialogIcon
                : {
                    ...S.dialogIcon,
                    color: C.brand,
                    background: 'color-mix(in srgb, ' + C.brand + ' 12%, transparent)',
                  },
            }, isDelete ? trashGlyph(19) : archiveGlyph(19)),
            h('h2', { id: 'dsc-dialog-title', style: S.dialogTitle }, title),
          ),
          h('p', { id: 'dsc-dialog-desc', style: S.dialogDesc }, desc),
          finalStep ? h('p', { style: S.dialogNotice }, t('dialog.deleteFinal.warning')) : null,
          !isDelete && needsStop
            ? h('p', { style: S.dialogNotice }, t(requestedBatch ? 'dialog.activeArchiveBatch' : 'dialog.activeArchive', {
                count: pendingActiveIds.length || sessionIds.length,
              }))
            : null,
          error !== null ? h('div', { role: 'alert', style: S.errorBox },
            t('dialog.error', { message: error })) : null,
          busy
            ? h('div', { role: 'status', style: S.status }, t('dialog.working'))
            : null,
          h('div', { style: S.dialogActions },
            h(Button, {
              buttonRef: cancelRef,
              disabled: busy,
              onClick: close,
            }, t('dialog.cancel')),
            h(Button, {
              variant: isDelete && finalStep ? 'danger' : undefined,
              disabled: busy,
              onClick: () => {
                if (isDelete && !finalStep) {
                  if (sessionIds.some(isProtectedSession)) {
                    setError(t('dialog.protected'))
                    return
                  }
                  setStep(2)
                } else if (isDelete) {
                  void runDelete()
                } else {
                  void runArchive(needsStop)
                }
              },
            }, busy ? t('dialog.working') : confirmLabel),
          ),
        ),
      )
    }

    function isActiveRefusal(reason) {
      return Boolean(reason)
        && reason.name === 'WorkspaceArchiveError'
        && reason.rpcError
        && reason.rpcError.code === 'workspace/session-active'
    }

    function formatTime(value) {
      if (typeof value !== 'number' || !Number.isFinite(value)) return ''
      try {
        return new Date(value).toLocaleString()
      } catch {
        return ''
      }
    }

    return {
      inject: ['slots', 'locale', 'uiWorkspace', 'sessions'],
      apply(ctx) {
        const uiWorkspace = ctx.get('uiWorkspace')
        const sessions = ctx.get('sessions')
        if (!uiWorkspace || !sessions) return

        ctx.effect(
          () => ctx.locale.register(NS, { en: EN, zh: ZH }),
          'session-cleaner: dictionaries',
        )

        const hideArchived = () => {
          const view = uiWorkspace.view
          if (view && typeof view.setArchivedFilter === 'function') {
            try {
              view.setArchivedFilter('default')
            } catch {
              // A future client may not expose the view store; archive still
              // removed the Session from the Host list.
            }
          }
        }

        const action = createSignal(null)
        const requestAction = (target) => action.set(target)

        const archiveSessions = async (sessionIdOrIds, options) => {
          const sessionIds = Array.isArray(sessionIdOrIds) ? sessionIdOrIds : [sessionIdOrIds]
          const activeSessionIds = []
          let firstOtherError = null
          for (const sessionId of sessionIds) {
            try {
              await uiWorkspace.archiveSession(sessionId, options)
            } catch (reason) {
              if (isActiveRefusal(reason)) activeSessionIds.push(sessionId)
              else if (firstOtherError === null) firstOtherError = reason
            }
          }
          hideArchived()
          if (firstOtherError !== null) throw firstOtherError
          if (activeSessionIds.length > 0) {
            const error = new Error('workspace/session-active')
            error.activeSessionIds = activeSessionIds
            throw error
          }
        }

        const unarchiveSession = (sessionId) => {
          uiWorkspace.unarchiveSession(sessionId).catch((reason) => {
            console.warn('session-cleaner: unarchive rejected', reason)
          })
        }

        let deleteUrl = '/api/session-cleaner/delete'
        try {
          const remote = ctx.get('remote')
          const advertised = remote && remote.$host && remote.$host.advertisedUrl
          const base = typeof advertised === 'string' && advertised ? advertised : window.location.origin
          deleteUrl = new URL('/api/session-cleaner/delete', base).toString()
        } catch {
          deleteUrl = '/api/session-cleaner/delete'
        }

        const mainSessionId = () => {
          const snapshot = sessions.list && sessions.list.getSnapshot ? sessions.list.getSnapshot() : null
          if (!snapshot || !Array.isArray(snapshot.ids)) return undefined
          return snapshot.ids.find((id) => {
            const summary = snapshot.byId && snapshot.byId[id]
            return summary && (summary.retainedBy && summary.retainedBy.mainView ? summary.retainedBy.mainView : 0) > 0
          })
        }
        const isProtectedSession = (sessionId) => sessionId === mainSessionId()

        const hardDelete = async (sessionIdOrIds) => {
          const sessionIds = Array.isArray(sessionIdOrIds) ? sessionIdOrIds : [sessionIdOrIds]
          if (sessionIds.length === 0) return
          if (sessionIds.some(isProtectedSession)) {
            throw new Error(ctx.locale.bind(NS)('dialog.protected'))
          }
          // Stop running work and hide the rows before touching local storage.
          await archiveSessions(sessionIds, { stopActivity: true })
          const response = await fetch(deleteUrl, {
            method: 'POST',
            credentials: 'same-origin',
            headers: { 'content-type': 'application/json' },
            body: JSON.stringify({ sessionIds }),
          })
          let payload = null
          try {
            payload = await response.json()
          } catch {
            payload = null
          }
          // The Host may have deleted some rows even when another row failed.
          try {
            await sessions.refresh()
          } catch {
            // A failed rebaseline must not turn a successful deletion into an error.
          }
          hideArchived()
          if (!response.ok) {
            throw new Error(payload && payload.error ? payload.error : `HTTP ${response.status}`)
          }
          if (!payload || payload.ok !== true) {
            const failed = payload && Array.isArray(payload.failed) ? payload.failed : []
            const first = failed[0] && failed[0].error
            throw new Error(first || (payload && payload.error) || 'delete failed')
          }
        }

        const openSession = (sessionId) => uiWorkspace.openSession(sessionId)
        const label = () => ctx.locale.bind(NS)('panel.title')

        ctx.slots.inject('sidebar.panellist', () => ctx.slots.register({
          name: 'sidebar.panellist',
          id: 'session-cleaner',
          order: 20,
          label,
          locale: NS,
        }, PanelIcon))

        ctx.slots.inject('main', () => ctx.slots.register({
          name: 'main',
          key: 'session-cleaner',
          locale: NS,
          inject: () => ({ requestAction, unarchiveSession, openSession }),
        }, SessionCleanerPanel))

        // Replace the shipped "Archive" row so the menu has one archive action
        // with the clearer "Archive conversation" label.
        ctx.slots.inject('sidebar.workspaces.session.menu.item', () => ctx.slots.register({
          name: 'sidebar.workspaces.session.menu.item',
          id: 'archive',
          order: 400,
          priority: -1,
          locale: NS,
          inject: () => ({ requestAction, unarchiveSession }),
        }, ArchiveSessionMenuItem))

        ctx.slots.inject('sidebar.workspaces.session.menu.item', () => ctx.slots.register({
          name: 'sidebar.workspaces.session.menu.item',
          id: 'session-cleaner.delete',
          order: 500,
          locale: NS,
          inject: () => ({ requestAction }),
        }, DeleteSessionMenuItem))

        ctx.slots.inject('shell.overlay', () => ctx.slots.register({
          name: 'shell.overlay',
          id: 'session-cleaner.action-dialog',
          order: 40,
          locale: NS,
          inject: () => ({ action, archiveSessions, hardDelete, isProtectedSession }),
        }, ActionDialog))
      },
    }
}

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

    // ===== BetterDSH shell and control panel =====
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
  },
})
