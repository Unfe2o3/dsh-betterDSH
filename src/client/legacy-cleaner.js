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
