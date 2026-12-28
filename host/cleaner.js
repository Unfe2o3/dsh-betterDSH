import { readdir, rm, stat } from 'node:fs/promises'
import { dirname, join } from 'node:path'

const ROUTE = '/api/session-cleaner/delete'
const SESSION_ID = /^(?:session-)?[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i
const MAX_BATCH = 200

function sleep(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms))
}

async function findSessionDirs(root, sessionId) {
  let entries
  try {
    entries = await readdir(root, { withFileTypes: true })
  } catch {
    return []
  }
  const dirs = []
  for (const entry of entries) {
    if (!entry.isDirectory()) continue
    const candidate = join(root, entry.name, sessionId)
    try {
      if ((await stat(candidate)).isDirectory()) dirs.push(candidate)
    } catch {
      // Not this project directory.
    }
  }
  return dirs
}

async function removeSessionDirs(root, sessionId) {
  const dirs = await findSessionDirs(root, sessionId)
  for (const dir of dirs) {
    try {
      await rm(dir, { recursive: true, force: true })
    } catch {
      await sleep(250)
      await rm(dir, { recursive: true, force: true })
    }
  }
  return dirs.length
}

async function disposeAgent(ctx, sessionId) {
  const agent = ctx.agents.get(sessionId)
  if (agent === undefined) return

  const scope = agent.scope
  const context = agent.ctx
  try {
    if (scope && typeof scope.dispose === 'function') await scope.dispose()
    else if (context && context.fiber && typeof context.fiber.dispose === 'function') await context.fiber.dispose()
    else if (typeof agent.cancel === 'function') agent.cancel({ kind: 'user' })
  } catch (error) {
    console.warn('session-cleaner: agent disposal failed', error)
  }

  // The scope stops the driver, but the lifecycle entry is owned by a parent
  // effect. Detach the exact live entries so writers release the files before
  // removal and so the client list drops the Session immediately.
  if (ctx.agents.get(sessionId) !== undefined) {
    try {
      const agentEntry = ctx.agents.store && typeof ctx.agents.store.get === 'function'
        ? ctx.agents.store.get(sessionId)
        : undefined
      if (agentEntry && typeof ctx.agents.detachEntered === 'function') {
        ctx.agents.detachEntered(agentEntry)
      }
      const sessions = ctx.get('sessions')
      const sessionEntry = sessions && sessions.store && typeof sessions.store.get === 'function'
        ? sessions.store.get(sessionId)
        : undefined
      if (sessionEntry && typeof sessions.detachEntered === 'function') {
        sessions.detachEntered(sessionEntry)
      }
    } catch (error) {
      console.warn('session-cleaner: forced agent detach failed', error)
    }
  }

  const deadline = Date.now() + 8000
  while (ctx.agents.get(sessionId) !== undefined && Date.now() < deadline) await sleep(50)
  if (ctx.agents.get(sessionId) !== undefined) throw new Error('该对话仍在运行，无法释放会话')
  // Let the persistence writer observe session/disposed and close its handle.
  await sleep(150)
}

async function cleanupWorkspace(ctx, sessionId) {
  const registry = ctx.workspaceRegistry
  const entities = registry.entities
  if (entities && typeof entities.values === 'function') {
    for (const entity of entities.values()) {
      const record = entity && entity.record
      if (!record || !Array.isArray(record.sessionIds) || !record.sessionIds.includes(sessionId)) continue
      try {
        await entity.detachSession(sessionId)
      } catch (error) {
        console.warn('session-cleaner: workspace detach failed', error)
      }
    }
  }
  if (Array.isArray(registry.archivedSessionIds) && registry.archivedSessionIds.includes(sessionId)) {
    await registry.unarchiveSession(sessionId)
  }
  if (Array.isArray(registry.pinnedSessionIds) && registry.pinnedSessionIds.includes(sessionId)) {
    await registry.unpinSession(sessionId)
  }
}

async function hardDelete(ctx, sessionId) {
  await disposeAgent(ctx, sessionId)
  await cleanupWorkspace(ctx, sessionId)

  const root = ctx.sessionPersistence.root
  if (typeof root !== 'string' || root.length === 0) {
    throw new Error('当前会话存储不支持本地彻底删除')
  }
  const deletedDirs = await removeSessionDirs(root, sessionId)

  const cacheFile = join(dirname(root), 'storages', 'session_projcache', 'sessions', `${sessionId}.json`)
  await rm(cacheFile, { force: true }).catch(() => {})

  return { ok: true, deleted: deletedDirs > 0 }
}

export function createCleanerFeature(ctx, options = {}) {
  const isEnabled = typeof options.isEnabled === 'function' ? options.isEnabled : () => true
  ctx.effect(() => ctx.connection.fetch.register({
    path: ROUTE,
    methods: ['POST'],
    requestBody: 'buffered',
    fetch: async (request) => {
      if (!isEnabled()) {
        return Response.json({ ok: false, error: '对话清理已在 BetterDSH 控制面板中关闭。' }, { status: 403 })
      }
      const contentType = request.headers.get('content-type') || ''
      if (!contentType.toLowerCase().startsWith('application/json')) {
        return Response.json({ ok: false, error: 'Content-Type must be application/json' }, { status: 415 })
      }

      let body
      try {
        body = await request.json()
      } catch {
        return Response.json({ ok: false, error: 'invalid JSON' }, { status: 400 })
      }

      const raw = body && Array.isArray(body.sessionIds)
        ? body.sessionIds
        : body && typeof body.sessionId === 'string'
          ? [body.sessionId]
          : []
      const sessionIds = [...new Set(raw)]
      if (sessionIds.length === 0) {
        return Response.json({ ok: false, error: 'no session ids' }, { status: 400 })
      }
      if (sessionIds.length > MAX_BATCH) {
        return Response.json({ ok: false, error: `at most ${MAX_BATCH} sessions per batch` }, { status: 400 })
      }
      if (sessionIds.some((id) => typeof id !== 'string' || !SESSION_ID.test(id))) {
        return Response.json({ ok: false, error: 'invalid session id' }, { status: 400 })
      }

      const deleted = []
      const failed = []
      for (const sessionId of sessionIds) {
        try {
          await hardDelete(ctx, sessionId)
          deleted.push(sessionId)
        } catch (error) {
          failed.push({
            sessionId,
            error: error instanceof Error ? error.message : String(error),
          })
        }
      }

      if (deleted.length > 0) {
        const query = ctx.get('sessionQuery')
        if (query && typeof query.listSessions === 'function') {
          try {
            await query.listSessions()
          } catch {
            // The next search/list reconciles the index if this pass fails.
          }
        }
      }

      return Response.json({
        ok: failed.length === 0,
        deleted,
        failed,
      })
    },
  }), 'betterdsh: session-cleaner delete route')
}
