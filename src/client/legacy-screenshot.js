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
