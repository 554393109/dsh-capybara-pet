/**
 * Host half of dsh-capybara-pet.
 *
 * The Client half owns the DSH sidebar entry and the onsen dashboard. This
 * Host half owns only a local, cross-window desktop companion: a transparent
 * always-on-top Tkinter window on Windows, started and stopped with this
 * plugin's lifecycle. There are no model requests, external calls, or tools.
 */
import { spawn } from 'node:child_process'
import { existsSync, mkdirSync, readFileSync, statSync, writeFileSync } from 'node:fs'
import { createConnection } from 'node:net'
import { createServer } from 'node:net'
import { homedir } from 'node:os'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'

const PACKAGE_DIR = dirname(fileURLToPath(import.meta.url))
const PYTHON_CANDIDATES = []
const DSH_HOME = process.env.DSH_HOME || join(homedir(), '.dsh')
const RUNTIME_PYTHON = join(DSH_HOME, 'dsh-runtimes', 'dsh-primary-runtime', 'dependencies', 'python', 'python.exe')
if (process.env.DSH_PYTHON_EXECUTABLE) PYTHON_CANDIDATES.push(process.env.DSH_PYTHON_EXECUTABLE)
PYTHON_CANDIDATES.push(RUNTIME_PYTHON, 'python', 'py')

const WINDOW_SCRIPT = join(PACKAGE_DIR, 'desktop', 'pet_window.py')
const START_TIMEOUT_MS = 12000
const HEARTBEAT_MS = 30000
const ROUTE = '/dsh-capybara-pet/control'
// The browser owns the pet state in localStorage. At DSH startup the page may
// not be connected yet, so the Host remembers the last appearance/roaming
// settings pushed by the page and seeds the companion with them immediately.
const SETTINGS_FILE = join(DSH_HOME, 'capybara-pet', 'desktop-settings.json')
const SIZE_OPTIONS = ['small', 'medium', 'large', 'xlarge']
const MOVE_SPEED_OPTIONS = ['slow', 'medium', 'fast']
const MOVE_INTERVAL_OPTIONS = [1, 3, 5, 15, 30, 60, 180, 300]
const MOVE_RANGE_OPTIONS = [30, 50, 100]
const DEFAULT_MOTION = { speed: 'slow', interval: 30, range: 30 }

function sanitizeMotion(value, fallback = DEFAULT_MOTION) {
  const out = { ...fallback }
  if (value === null || typeof value !== 'object') return out
  if (MOVE_SPEED_OPTIONS.includes(value.speed)) out.speed = value.speed
  if (MOVE_INTERVAL_OPTIONS.includes(value.interval)) out.interval = value.interval
  if (MOVE_RANGE_OPTIONS.includes(value.range)) out.range = value.range
  return out
}

function normalizeDesktopSettings(raw) {
  if (raw === null || typeof raw !== 'object' || Array.isArray(raw)) return {}
  const settings = {}
  if (SIZE_OPTIONS.includes(raw.size)) settings.size = raw.size
  if (raw.motion !== null && typeof raw.motion === 'object' && !Array.isArray(raw.motion)) {
    settings.motion = sanitizeMotion(raw.motion)
  }
  return settings
}

/** Merge a partial `config` command into the cached settings, mirroring pet_window.py's fallbacks. */
function mergeDesktopSettings(current, patch) {
  const base = normalizeDesktopSettings(current)
  const next = { ...base }
  if (patch === null || typeof patch !== 'object' || Array.isArray(patch)) return next
  if (SIZE_OPTIONS.includes(patch.size)) next.size = patch.size
  if (patch.motion !== null && typeof patch.motion === 'object' && !Array.isArray(patch.motion)) {
    next.motion = sanitizeMotion(patch.motion, base.motion ?? DEFAULT_MOTION)
  }
  return next
}

function readDesktopSettings(file = SETTINGS_FILE) {
  try {
    return normalizeDesktopSettings(JSON.parse(readFileSync(file, 'utf8')))
  } catch {
    // Missing, unreadable, or corrupted cache: the companion falls back to its defaults.
    return {}
  }
}

function writeDesktopSettings(settings, file = SETTINGS_FILE) {
  try {
    mkdirSync(dirname(file), { recursive: true })
    writeFileSync(file, `${JSON.stringify(settings, null, 2)}\n`, 'utf8')
    return true
  } catch {
    // A read-only home must never prevent the pet from working; the cache is best-effort.
    return false
  }
}

function resolvePython() {
  for (const candidate of PYTHON_CANDIDATES) {
    if (candidate === 'python' || candidate === 'py') return candidate
    try {
      if (existsSync(candidate) && statSync(candidate).isFile()) return candidate
    } catch {
      // Keep looking.
    }
  }
  return undefined
}

function pickPort() {
  return new Promise((resolve, reject) => {
    const server = createServer()
    server.once('error', reject)
    server.listen(0, '127.0.0.1', () => {
      const address = server.address()
      server.close(() => resolve(typeof address === 'object' && address ? address.port : 0))
    })
  })
}

function rpc(port, payload, timeoutMs = 2500) {
  return new Promise((resolve, reject) => {
    const socket = createConnection({ host: '127.0.0.1', port })
    let data = ''
    const timer = setTimeout(() => {
      socket.destroy()
      reject(new Error('capybara window request timed out'))
    }, timeoutMs)
    socket.setEncoding('utf8')
    socket.on('data', chunk => { data += chunk })
    socket.on('end', () => {
      clearTimeout(timer)
      try { resolve(JSON.parse(data)) } catch (error) { reject(error) }
    })
    socket.on('error', error => {
      clearTimeout(timer)
      reject(error)
    })
    socket.end(JSON.stringify(payload))
  })
}

function sleep(ms) {
  return new Promise(resolve => setTimeout(resolve, ms))
}

export const inject = ['webServer']

export function apply(ctx) {
  if (process.platform !== 'win32') return
  const python = resolvePython()
  if (python === undefined || !existsSync(WINDOW_SCRIPT)) {
    console.warn('[dsh-capybara-pet] desktop companion unavailable: python or window script missing')
    return
  }

  let child = undefined
  let port = 0
  let disposed = false
  let heartbeat = undefined
  let settings = readDesktopSettings()

  const launch = async () => {
    if (disposed || child !== undefined) return
    port = await pickPort()
    // Seed the very first frame with the last known size and roaming preferences.
    const payload = JSON.stringify({ position: null, locale: 'zh', enabled: true, ...settings })
    child = spawn(python, [WINDOW_SCRIPT, String(port), payload], {
      cwd: PACKAGE_DIR,
      windowsHide: true,
      stdio: 'ignore',
      env: { ...process.env, PYTHONIOENCODING: 'utf-8' },
    })
    child.on('exit', () => {
      child = undefined
      if (!disposed) {
        // If the companion exits unexpectedly, do not respawn in a tight loop.
        console.warn('[dsh-capybara-pet] desktop companion exited')
      }
    })
    const deadline = Date.now() + START_TIMEOUT_MS
    while (Date.now() < deadline && !disposed && child !== undefined) {
      try {
        const reply = await rpc(port, { cmd: 'ping' }, 1000)
        if (reply?.ok) break
      } catch {
        await sleep(200)
      }
    }
    if (child !== undefined && !disposed) {
      heartbeat = setInterval(() => {
        if (child === undefined) return
        rpc(port, { cmd: 'ping' }, 1200).catch(() => {})
      }, HEARTBEAT_MS)
    }
  }

  ctx.effect(() => {
    launch().catch(error => {
      if (!disposed) console.warn('[dsh-capybara-pet] cannot start desktop companion:', error)
    })
    return () => {
      disposed = true
      if (heartbeat !== undefined) clearInterval(heartbeat)
      if (child !== undefined) {
        if (port > 0) rpc(port, { cmd: 'quit' }, 800).catch(() => {})
        try { child.kill() } catch {}
        child = undefined
      }
    }
  }, 'capybara-pet: desktop companion')

  const allowed = new Set(['ping', 'config', 'pet', 'feed', 'bath', 'nap', 'wake', 'wander',
    'reset', 'move', 'visible', 'state', 'quit'])
  ctx.effect(() => ctx.webServer.register({
    kind: 'exact',
    path: ROUTE,
    handler(req, res) {
      if (req.method !== 'POST') {
        res.writeHead(405, { allow: 'POST' })
        res.end()
        return
      }
      const chunks = []
      let size = 0
      req.on('data', chunk => {
        size += chunk.length
        if (size <= 4096) chunks.push(chunk)
      })
      req.on('end', async () => {
        const json = (status, value) => {
          res.writeHead(status, { 'content-type': 'application/json; charset=utf-8', 'cache-control': 'no-store' })
          res.end(JSON.stringify(value))
        }
        try {
          const body = JSON.parse(Buffer.concat(chunks).toString('utf8'))
          const cmd = typeof body?.cmd === 'string' ? body.cmd : ''
          if (cmd === 'config' && !disposed) {
            const next = mergeDesktopSettings(settings, body)
            if (JSON.stringify(next) !== JSON.stringify(settings)) {
              settings = next
              writeDesktopSettings(settings)
            }
          }
          if (!allowed.has(cmd) || disposed || child === undefined || port === 0) {
            json(200, { ok: false })
            return
          }
          json(200, await rpc(port, body))
        } catch {
          json(200, { ok: false })
        }
      })
    },
  }), 'capybara-pet: control route')
}

export const __test = {
  SETTINGS_FILE, DEFAULT_MOTION, sanitizeMotion, normalizeDesktopSettings,
  mergeDesktopSettings, readDesktopSettings, writeDesktopSettings,
}
