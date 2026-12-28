import { spawn } from 'node:child_process'
import { createHash } from 'node:crypto'
import { existsSync, mkdirSync, rmSync } from 'node:fs'
import { mkdir, readFile, unlink, writeFile } from 'node:fs/promises'
import { homedir } from 'node:os'
import { join } from 'node:path'
import { createInterface } from 'node:readline'
import { fileURLToPath } from 'node:url'

const API_PREFIX = '/api/screenshot-inbox'
const MAX_ITEMS = 24
const MAX_IMAGE_BYTES = 32 * 1024 * 1024
const WATCHER_SCRIPT = fileURLToPath(new URL('../clipboard-watcher.ps1', import.meta.url))
const PNG_SIGNATURE = Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a])

function noStoreJson(data, status = 200) {
  return Response.json(data, {
    status,
    headers: { 'cache-control': 'no-store' },
  })
}

function errorMessage(error) {
  return error instanceof Error ? error.message : String(error)
}

function localStamp(ms) {
  const value = new Date(ms)
  const part = number => String(number).padStart(2, '0')
  return `${value.getFullYear()}${part(value.getMonth() + 1)}${part(value.getDate())}-${part(value.getHours())}${part(value.getMinutes())}${part(value.getSeconds())}`
}

function publicItem(item) {
  return {
    id: item.id,
    at: item.at,
    width: item.width,
    height: item.height,
    bytes: item.bytes,
    name: item.name,
    hash: item.hash,
    status: item.status,
  }
}

/**
 * Screenshot inbox: a host-side clipboard watcher, a small authenticated HTTP
 * surface for the browser half, and a transient on-disk image cache.
 *
 * `options.initialEnabled` mirrors the persisted BetterDSH feature switch.
 * `setEnabled(false)` stops the hidden clipboard watcher and drops the
 * in-memory inbox without tearing down the HTTP API.
 */
export function createScreenshotFeature(ctx, options = {}) {
  const supported = process.platform === 'win32'
  const dshHome = process.env.DSH_HOME || join(homedir(), '.dsh')
  const dataDir = join(dshHome, 'screenshot-inbox')

  let disposed = false
  let enabled = options.initialEnabled !== false
  let seq = 0
  let detecting = false
  let error = null
  let errorCode = null
  let pendingId = null
  let items = []
  const files = new Map()
  let captureChain = Promise.resolve()

  let child = null
  let reader = null
  let restartTimer = null
  let stderrTail = ''

  const logInfo = message => {
    try {
      ctx.logger?.info?.(`[screenshot-inbox] ${message}`)
    } catch {
      // Logging must never break capture handling.
    }
  }
  const logWarn = message => {
    try {
      console.warn(`[screenshot-inbox] ${message}`)
    } catch {
      // Ignore logging failures.
    }
  }

  try {
    rmSync(dataDir, { recursive: true, force: true })
    mkdirSync(dataDir, { recursive: true })
  } catch (reason) {
    errorCode = 'storage-unavailable'
    error = errorMessage(reason)
    logWarn(`cannot prepare image cache: ${error}`)
  }

  if (!supported) {
    errorCode = 'unsupported'
    error = 'Screenshot detection is available on Windows only.'
  }

  function snapshot() {
    return {
      version: 1,
      revision: seq,
      enabled,
      detecting,
      supported,
      error,
      errorCode,
      pendingId,
      latest: items.length > 0 ? publicItem(items[0]) : null,
      items: items.map(publicItem),
      updatedAt: Date.now(),
    }
  }

  function touch() {
    seq += 1
  }

  function setWatcherError(code, message) {
    errorCode = code
    error = message
    touch()
  }

  function clearWatcherError() {
    if (errorCode === null) return
    errorCode = null
    error = null
    touch()
  }

  async function saveCapture(message) {
    if (disposed || !enabled) return
    if (typeof message.png !== 'string' || message.png.length === 0) {
      throw new Error('clipboard watcher returned no image data')
    }
    const bytes = Buffer.from(message.png, 'base64')
    if (bytes.length < PNG_SIGNATURE.length || !bytes.subarray(0, PNG_SIGNATURE.length).equals(PNG_SIGNATURE)) {
      throw new Error('clipboard watcher returned an invalid PNG')
    }
    if (bytes.length > MAX_IMAGE_BYTES) {
      throw new Error(`screenshot is too large (${bytes.length} bytes)`)
    }

    const width = Number(message.width)
    const height = Number(message.height)
    if (!Number.isInteger(width) || width <= 0 || !Number.isInteger(height) || height <= 0) {
      throw new Error('clipboard watcher returned invalid dimensions')
    }

    const at = Date.now()
    const hash = typeof message.hash === 'string' && message.hash
      ? message.hash.toLowerCase()
      : createHash('sha1').update(bytes).digest('hex')
    const id = `${at.toString(36)}-${hash.slice(0, 10)}-${Math.random().toString(36).slice(2, 7)}`
    const name = `screenshot-${localStamp(at)}.png`
    const filePath = join(dataDir, `${id}.png`)

    await writeFile(filePath, bytes, { flag: 'wx' })
    if (disposed || !enabled) {
      await unlink(filePath).catch(() => {})
      return
    }

    for (const item of items) {
      if (item.status === 'new') item.status = 'skipped'
    }
    const item = { id, at, width, height, bytes: bytes.length, name, hash, status: 'new' }
    items.unshift(item)
    files.set(id, filePath)
    pendingId = id
    while (items.length > MAX_ITEMS) {
      const removed = items.pop()
      files.delete(removed.id)
      await unlink(filePathFor(removed.id)).catch(() => {})
    }
    detecting = true
    clearWatcherError()
    touch()
    logInfo(`captured ${id} ${width}x${height} ${bytes.length} bytes`)
  }

  function filePathFor(id) {
    return files.get(id) ?? join(dataDir, `${id}.png`)
  }

  function handleWatcherLine(line) {
    if (disposed || !enabled) return
    const text = line.trim()
    if (!text.startsWith('{')) return
    let message
    try {
      message = JSON.parse(text)
    } catch {
      logWarn('ignored malformed clipboard watcher output')
      return
    }

    if (message.type === 'ready') {
      detecting = true
      clearWatcherError()
      logInfo('clipboard watcher ready')
      return
    }
    if (message.type === 'error') {
      setWatcherError('watcher-error', typeof message.message === 'string' ? message.message : 'Clipboard watcher error')
      logWarn(`clipboard watcher error: ${error}`)
      return
    }
    if (message.type === 'image') {
      captureChain = captureChain
        .then(() => saveCapture(message))
        .catch(reason => {
          if (disposed) return
          setWatcherError('capture-failed', errorMessage(reason))
          logWarn(`capture failed: ${error}`)
        })
    }
  }

  function scheduleRestart() {
    if (disposed || !enabled || restartTimer !== null) return
    restartTimer = setTimeout(() => {
      restartTimer = null
      startWatcher()
    }, 1800)
    restartTimer.unref?.()
  }

  function startWatcher() {
    if (disposed || !enabled || !supported || errorCode === 'storage-unavailable') return
    detecting = false
    stderrTail = ''
    const systemRoot = process.env.SystemRoot || process.env.windir
    const bundledPowerShell = systemRoot ? join(systemRoot, 'System32', 'WindowsPowerShell', 'v1.0', 'powershell.exe') : ''
    const executable = bundledPowerShell && existsSync(bundledPowerShell) ? bundledPowerShell : 'powershell.exe'

    let spawned
    try {
      spawned = spawn(executable, [
        '-NoLogo',
        '-NoProfile',
        '-NonInteractive',
        '-STA',
        '-WindowStyle', 'Hidden',
        '-ExecutionPolicy', 'Bypass',
        '-File', WATCHER_SCRIPT,
      ], {
        windowsHide: true,
        stdio: ['ignore', 'pipe', 'pipe'],
      })
    } catch (reason) {
      setWatcherError('watcher-start-failed', errorMessage(reason))
      logWarn(`cannot start clipboard watcher: ${error}`)
      scheduleRestart()
      return
    }
    child = spawned

    spawned.stderr?.setEncoding('utf8')
    spawned.stderr?.on('data', chunk => {
      stderrTail = (stderrTail + chunk).slice(-4000)
    })

    reader = createInterface({ input: spawned.stdout, crlfDelay: Infinity })
    reader.on('line', handleWatcherLine)

    spawned.once('error', reason => {
      if (disposed || !enabled || child !== spawned) return
      if (child === spawned) child = null
      detecting = false
      setWatcherError('watcher-start-failed', errorMessage(reason))
      logWarn(`clipboard watcher failed: ${error}`)
      scheduleRestart()
    })
    spawned.once('exit', (code, signal) => {
      if (disposed || !enabled || child !== spawned) return
      if (child === spawned) child = null
      reader?.close()
      reader = null
      detecting = false
      const detail = stderrTail.trim().split(/\r?\n/).slice(-3).join(' ').trim()
      const status = signal ? `signal ${signal}` : `exit code ${code ?? 'unknown'}`
      setWatcherError('watcher-stopped', detail ? `${status}: ${detail}` : status)
      logWarn(`clipboard watcher stopped (${status})`)
      scheduleRestart()
    })
    logInfo('clipboard watcher starting')
  }

  function stopWatcher() {
    if (restartTimer !== null) {
      clearTimeout(restartTimer)
      restartTimer = null
    }
    reader?.close()
    reader = null
    const running = child
    child = null
    if (running !== null) {
      try {
        running.kill()
      } catch {
        // The process may have exited already.
      }
    }
  }

  function clearItems() {
    for (const item of items) {
      const filePath = files.get(item.id) ?? join(dataDir, `${item.id}.png`)
      try { rmSync(filePath, { force: true }) } catch { /* Cache cleanup is best-effort. */ }
    }
    files.clear()
    items = []
    pendingId = null
    detecting = false
    touch()
  }

  function setEnabled(next) {
    if (disposed) return
    const value = Boolean(next)
    if (value === enabled) return
    enabled = value
    if (!enabled) {
      stopWatcher()
      clearItems()
      errorCode = null
      error = null
      touch()
      logInfo('feature disabled')
      return
    }
    errorCode = null
    error = null
    touch()
    startWatcher()
  }

  async function ack(request) {
    let body
    try {
      body = await request.json()
    } catch {
      return noStoreJson({ ok: false, error: 'invalid JSON body' }, 400)
    }
    const id = body && typeof body.id === 'string' ? body.id : ''
    const action = body && body.action
    if (!id || (action !== 'added' && action !== 'dismissed')) {
      return noStoreJson({ ok: false, error: 'id and action (added|dismissed) are required' }, 400)
    }
    const item = items.find(candidate => candidate.id === id)
    if (!item) return noStoreJson({ ok: false, error: 'screenshot not found' }, 404)
    // Any inbox item can be (re)added from the panel, including one that was
    // previously skipped, dismissed, or already added once. Keep this
    // idempotent so the client can safely retry an ACK after a network error.
    // Dismissal, however, applies only to the still-pending capture: a late
    // retried dismissal must not overwrite a newer successful re-add.
    if (action === 'added') {
      if (item.status !== 'added') item.status = 'added'
    } else if (item.status === 'new') {
      item.status = 'dismissed'
    }
    if (pendingId === id) pendingId = null
    touch()
    return noStoreJson({ ok: true, state: snapshot() })
  }

  async function image(request) {
    const id = new URL(request.url, 'http://localhost').searchParams.get('id') || ''
    const item = items.find(candidate => candidate.id === id)
    if (!item) return noStoreJson({ ok: false, error: 'screenshot not found' }, 404)
    let bytes
    try {
      bytes = await readFile(filePathFor(id))
    } catch {
      return noStoreJson({ ok: false, error: 'screenshot is no longer available' }, 404)
    }
    return new Response(bytes, {
      status: 200,
      headers: {
        'content-type': 'image/png',
        'content-length': String(bytes.length),
        'cache-control': 'no-store',
      },
    })
  }

  const connection = ctx.connection ?? ctx.get?.('connection')
  if (!connection?.fetch?.register) {
    logWarn('connection.fetch is unavailable; screenshot inbox routes were not registered')
    return
  }

  ctx.effect(() => {
    const routes = [
      connection.fetch.register({
        path: `${API_PREFIX}/state`,
        methods: ['GET'],
        requestBody: 'buffered',
        fetch: async () => noStoreJson(snapshot()),
      }),
      connection.fetch.register({
        path: `${API_PREFIX}/ack`,
        methods: ['POST'],
        requestBody: 'buffered',
        fetch: ack,
      }),
      connection.fetch.register({
        path: `${API_PREFIX}/image`,
        methods: ['GET'],
        requestBody: 'buffered',
        fetch: image,
      }),
    ]
    return () => {
      for (const dispose of routes) {
        try {
          dispose?.()
        } catch {
          // Registration teardown should not block plugin disposal.
        }
      }
    }
  }, 'screenshot-inbox: routes')

  ctx.effect(() => {
    if (enabled && supported && errorCode !== 'storage-unavailable') startWatcher()
    return () => {
      disposed = true
      stopWatcher()
    }
  }, 'screenshot-inbox: clipboard watcher')

  return {
    setEnabled,
    get enabled() { return enabled },
  }
}
