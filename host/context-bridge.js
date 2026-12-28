/**
 * dsh-session-context-bridge
 *
 * A Host-only DSH plugin that gives the model two tools:
 *   - session_find: read-only search of ordinary conversations by a natural-language description
 *   - session_inject_context: deliver a text context into a chosen conversation (wake or silent)
 *
 * It deliberately uses only the Host services available to a Web/Desktop profile
 * and avoids imports from DSH packages, so the workspace bundle stays self-contained.
 */

import { randomUUID } from 'node:crypto'
import { buildTerms, rankCandidates } from '../search.js'

const DEFAULT_LIMIT = 8
const MAX_LIMIT = 20
const TITLE_SCAN_LIMIT = 300
const EXCERPT_SCAN_LIMIT = 80
const RECENT_HUMAN_MESSAGES = 3
const EXCERPT_OUTPUT_CHARS = 480
const MATCH_TEXT_CHARS = 4000

/** Wait for shared controller work but stop the tool at cancellation. */
async function untilAborted(operation, signal) {
  signal.throwIfAborted()
  const aborted = Promise.withResolvers()
  const onAbort = () => { aborted.reject(signal.reason) }
  signal.addEventListener('abort', onAbort, { once: true })
  try {
    return await Promise.race([operation, aborted.promise])
  } finally {
    signal.removeEventListener('abort', onAbort)
  }
}

/**
 * Resolve the wake flag for one session_inject_context call. An explicit
 * boolean is a per-call override; otherwise the user's default from the
 * BetterDSH control panel applies.
 * @param {boolean | undefined} explicitWake - `args.wake`, already validated.
 * @param {boolean} defaultWake - read live from the panel setting.
 * @returns {boolean} whether the target is woken and steered.
 */
export function resolveInjectionWake(explicitWake, defaultWake) {
  if (explicitWake === true) return true
  if (explicitWake === false) return false
  return defaultWake !== false
}

function clip(text, max) {
  return text.length <= max ? text : `${text.slice(0, max - 1)}…`
}

function normalizeText(text) {
  return text.replace(/\s+/g, ' ').trim()
}

function extractUserText(message) {
  if (!message || message.role !== 'user' || !Array.isArray(message.content)) return ''
  const parts = []
  for (const block of message.content) {
    if (block && block.type === 'text' && typeof block.text === 'string') parts.push(block.text)
  }
  return normalizeText(parts.join(' '))
}

/** Return the matching fields for one session without replaying the whole log in the caller. */
async function readHumanExcerpt(sessionQuery, sessionId, signal) {
  const snapshot = await sessionQuery.readSession(sessionId)
  signal.throwIfAborted()
  const events = snapshot && Array.isArray(snapshot.events) ? snapshot.events : []
  const texts = []
  for (let i = events.length - 1; i >= 0 && texts.length < RECENT_HUMAN_MESSAGES; i -= 1) {
    const event = events[i]
    if (!event || event.type !== 'user/message') continue
    const message = event.data
    // Only prompts typed by a human, not relayed agent messages or injected context.
    if (!message || !message.source || message.source.kind !== 'user') continue
    const text = extractUserText(message)
    if (text.length > 0) texts.unshift(text)
  }
  const joined = normalizeText(texts.join(' … '))
  return {
    excerpt: clip(joined, EXCERPT_OUTPUT_CHARS),
    searchText: clip(joined, MATCH_TEXT_CHARS),
  }
}

/** Create one immutable user-role message attributed to the calling session, like the built-in session tool does. */
function createContextMessage(callerId, context) {
  const content = Object.freeze([
    Object.freeze({ type: 'text', text: `Context from session ${callerId}: ` }),
    Object.freeze({ type: 'text', text: context }),
  ])
  const message = {
    id: randomUUID(),
    role: 'user',
    content,
    // The same durable attribution the built-in session_send_message uses for
    // model-authored cross-session input. The sender id comes from the runtime,
    // never from a tool argument.
    source: { kind: 'agent-message', form: 'relay', senderSessionId: callerId },
  }
  return Object.freeze(message)
}

function isArchived(ctx, sessionId) {
  const ids = ctx.workspaceRegistry && ctx.workspaceRegistry.archivedSessionIds
  return Array.isArray(ids) && ids.includes(sessionId)
}

function asArgs(value) {
  if (value === null || typeof value !== 'object' || Array.isArray(value)) {
    throw new Error('invalid arguments: expected a JSON object')
  }
  return value
}

function defaultRender(_args, value) {
  return [{ type: 'text', text: JSON.stringify(value) }]
}

export function createContextBridgeFeature(ctx, options = {}) {
  let enabled = options.initialEnabled !== false
  let registered = false
  let disposers = []

  // ---------------------------------------------------------------------------
  // Read-only discovery: find ordinary conversations from the user's description.
  // ---------------------------------------------------------------------------
  const findTool = {
    name: 'session_find',
    host: 'independent',
    description: [
      'Find ordinary conversations (DSH sessions) by a natural-language description of the target.',
      'Searches session titles, workspace paths, ids, and recent human-authored messages, and returns candidates with their Session ids.',
      'The current session, archived sessions, and subagent sessions are excluded.',
      'This tool is read-only. Use session_inject_context afterward with the chosen Session id.',
    ].join(' '),
    parameters: {
      type: 'object',
      properties: {
        description: {
          type: 'string',
          description: "The user's description of the target conversation, e.g. 'the conversation about the login page' or '负责部署的那个对话'. Leave empty to list the most recent conversations. Do not put the context to inject here.",
        },
        limit: {
          type: 'integer',
          default: DEFAULT_LIMIT,
          description: `Maximum number of candidates to return (1-${MAX_LIMIT}, default ${DEFAULT_LIMIT}).`,
        },
      },
    },
    output: {
      schema: {
        type: 'object',
        additionalProperties: false,
        properties: {
          sessions: {
            type: 'array',
            items: {
              type: 'object',
              additionalProperties: false,
              properties: {
                id: { type: 'string' },
                title: { type: 'string' },
                cwd: { type: 'string' },
                created_at: { type: 'string' },
                excerpt: { type: 'string' },
              },
              required: ['id', 'title', 'cwd', 'created_at', 'excerpt'],
            },
          },
          total: { type: 'integer' },
        },
        required: ['sessions', 'total'],
      },
      render: defaultRender,
    },
    presentCall(rawArgs) {
      const args = (rawArgs && typeof rawArgs === 'object') ? rawArgs : {}
      const description = typeof args.description === 'string' ? args.description.trim() : ''
      return {
        card: 'generic',
        kind: 'other',
        title: 'Find conversations',
        rawInput: clip(description, 120),
        content: [{ type: 'text', text: description || 'Most recent conversations' }],
      }
    },
    async execute(rawArgs, exec) {
      if (!enabled) throw new Error('跨对话上下文注入已在 BetterDSH 控制面板中关闭')
      const caller = exec.agent
      if (caller === undefined) throw new Error('session_find requires a calling agent')
      const args = asArgs(rawArgs)

      let limit = DEFAULT_LIMIT
      if (args.limit !== undefined) {
        if (!Number.isInteger(args.limit) || args.limit < 1 || args.limit > MAX_LIMIT) {
          throw new Error(`limit must be an integer from 1 to ${MAX_LIMIT}`)
        }
        limit = args.limit
      }
      let description = ''
      if (args.description !== undefined) {
        if (typeof args.description !== 'string') throw new Error('description must be a string')
        description = args.description.trim()
      }

      const signal = exec.signal
      const records = await ctx.sessionQuery.listSessions(signal)
      signal.throwIfAborted()

      const archivedIds = new Set(
        Array.isArray(ctx.workspaceRegistry.archivedSessionIds) ? ctx.workspaceRegistry.archivedSessionIds : [],
      )
      const eligible = records.filter(record =>
        record && record.header && typeof record.header.id === 'string'
        && record.header.id !== caller.id
        && !archivedIds.has(record.header.id)
        && record.header.origin !== 'subagent',
      )
      const pool = eligible.slice(0, TITLE_SCAN_LIMIT)

      let titleObservations = []
      try {
        titleObservations = await ctx.sessionQuery.readTitleSnapshots(pool.map(r => r.header.id), signal)
      } catch (error) {
        if (signal.aborted) throw error
        // Titles are helpful but not required: the excerpt scan below can still resolve the target.
      }
      signal.throwIfAborted()

      const titles = new Map()
      for (const observation of titleObservations) {
        if (!observation || observation.status !== 'fulfilled') continue
        const title = observation.value && observation.value.title && observation.value.title.title
        if (typeof title === 'string' && title.trim().length > 0) titles.set(observation.sessionId, title.trim())
      }

      const docs = pool.map(record => ({
        id: record.header.id,
        title: titles.get(record.header.id) ?? '',
        cwd: record.header.cwd ?? '',
        createdAt: record.header.createdAt,
        excerpt: '',
        searchText: '',
      }))

      const terms = buildTerms(description)
      const wantsRecentList = description.length === 0 || terms.length === 0
      // Search excerpts of the newest eligible conversations. Titles of the wider
      // pool are still scored, so a clearly titled older session is not missed.
      const excerptsToRead = wantsRecentList ? Math.min(docs.length, limit) : Math.min(docs.length, EXCERPT_SCAN_LIMIT)
      for (let i = 0; i < excerptsToRead; i += 1) {
        try {
          const found = await readHumanExcerpt(ctx.sessionQuery, docs[i].id, signal)
          docs[i].excerpt = found.excerpt
          docs[i].searchText = found.searchText
        } catch (error) {
          if (signal.aborted) throw error
          // One unreadable session should not make every candidate disappear.
        }
      }
      signal.throwIfAborted()

      const chosen = wantsRecentList
        ? docs.slice(0, limit)
        : rankCandidates({ docs, description, limit })

      return {
        total: chosen.length,
        sessions: chosen.map(doc => ({
          id: doc.id,
          title: doc.title || '(untitled)',
          cwd: doc.cwd,
          created_at: new Date(doc.createdAt).toISOString(),
          excerpt: doc.excerpt || '',
        })),
      }
    },
  }

  // ---------------------------------------------------------------------------
  // Delivery: inject text context into a chosen ordinary conversation.
  // ---------------------------------------------------------------------------
  const injectTool = {
    name: 'session_inject_context',
    host: 'independent',
    description: [
      'Share context into another ordinary conversation. Use this tool only when the user explicitly asks you to pass information or context to another conversation.',
      'If you do not have the target Session id, call session_find first with the user\'s description; ask the user to disambiguate if the candidates are unclear.',
      'The call returns once the target inbox accepts the message; it does not wait for the target to reply or finish.',
      'When wake is omitted, the default mode chosen by the user in the BetterDSH control panel applies: either a waking message (steering) or silent injection. Pass wake only when the user explicitly asks to override that default for this call.',
    ].join(' '),
    parameters: {
      type: 'object',
      properties: {
        session_id: {
          type: 'string',
          description: 'Exact target Session id from session_find or the user. Must not be the current session, an archived session, or a subagent session.',
        },
        context: {
          type: 'string',
          description: 'The context to inject. Write a self-contained brief that the target conversation can use on its own.',
        },
        wake: {
          type: 'boolean',
          description: 'Optional per-call override; omit to use the default chosen in the BetterDSH control panel. true: wake the target and steer it at its next input boundary. false: add context silently without waking; an idle target sees it only on a later turn, and cancellation may discard it.',
        },
      },
      required: ['session_id', 'context'],
    },
    output: {
      schema: {
        type: 'object',
        additionalProperties: false,
        properties: {
          delivered: { type: 'boolean' },
          session_id: { type: 'string' },
          message_id: { type: 'string' },
          mode: { type: 'string', enum: ['steer', 'inject'] },
        },
        required: ['delivered', 'session_id', 'message_id', 'mode'],
      },
      render: defaultRender,
    },
    presentCall(rawArgs) {
      const args = (rawArgs && typeof rawArgs === 'object') ? rawArgs : {}
      const sessionId = typeof args.session_id === 'string' ? args.session_id : ''
      const context = typeof args.context === 'string' ? args.context : ''
      return {
        card: 'generic',
        kind: 'other',
        title: 'Inject context',
        rawInput: sessionId,
        content: [{ type: 'text', text: clip(context, 500) }],
      }
    },
    async execute(rawArgs, exec) {
      if (!enabled) throw new Error('跨对话上下文注入已在 BetterDSH 控制面板中关闭')
      const caller = exec.agent
      if (caller === undefined) throw new Error('session_inject_context requires a calling agent')
      const args = asArgs(rawArgs)

      if (typeof args.session_id !== 'string' || args.session_id.trim().length === 0) {
        throw new Error('session_id must be a non-empty string')
      }
      const targetId = args.session_id.trim()
      if (typeof args.context !== 'string' || args.context.trim().length === 0) {
        throw new Error('context must contain non-whitespace text')
      }
      if (args.wake !== undefined && typeof args.wake !== 'boolean') {
        throw new Error('wake must be a boolean')
      }
      const defaultWake = typeof options.getWake === 'function' ? options.getWake() : true
      const wake = resolveInjectionWake(args.wake, defaultWake)

      if (targetId === caller.id) {
        throw new Error('cannot inject context into the current session; choose another conversation')
      }
      if (isArchived(ctx, targetId)) {
        throw new Error(`session "${targetId}" is archived; unarchive it in the UI before injecting context`)
      }

      // The controller shares one restoration among callers and keeps the restored
      // Agent owned, exactly as the built-in cross-session message tool does.
      const found = await untilAborted(ctx.sessionController.resolveAgent(targetId), exec.signal)
      if (found && found.error) {
        if (found.error.code === 'session/agent-busy') {
          throw new Error(`session "${targetId}" is not available: it is subagent-owned or busy and cannot receive injected context`)
        }
        throw found.error
      }
      exec.signal.throwIfAborted()
      if (isArchived(ctx, targetId)) {
        throw new Error(`session "${targetId}" became archived before the context could be delivered`)
      }

      const message = createContextMessage(caller.id, args.context)
      if (wake) found.agent.steer(message)
      else found.agent.inject(message)

      return {
        delivered: true,
        session_id: targetId,
        message_id: message.id,
        mode: wake ? 'steer' : 'inject',
      }
    },
  }

  function mount() {
    if (registered) return
    const registeredDisposers = [ctx.tools.register(findTool), ctx.tools.register(injectTool)]
    disposers = registeredDisposers.filter(dispose => typeof dispose === 'function')
    registered = true
  }

  function unmount() {
    const pending = disposers
    disposers = []
    registered = false
    for (const dispose of pending) {
      try { dispose() } catch { /* Teardown must not block a feature switch. */ }
    }
  }

  function setEnabled(next) {
    const value = Boolean(next)
    if (value === enabled) return
    enabled = value
    if (enabled) mount()
    else unmount()
  }

  if (enabled) mount()

  return {
    setEnabled,
    get enabled() { return enabled },
  }
}
