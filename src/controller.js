/*
 * Pet model: a tiny external store shared by the sidebar icon, the main page,
 * and the floating overlay. Everything here is local to the browser.
 */
const STORAGE_KEY = 'dsh-capybara-pet:v1'
const MAX_NAME_LENGTH = 12
const MAX_LOGS = 6
const MAX_OFFLINE_MS = 6 * 60 * 60 * 1000
const MAX_DATE_MS = 8640000000000000
const SAVE_EVERY_MS = 12000

const DECAY_PER_MINUTE = {
  fullness: 0.11,
  energy: 0.06,
  clean: 0.055,
}
const NAP_RECOVERY_PER_SECOND = 0.65
const MODE_DURATIONS = {
  happy: 2600,
  eating: 3600,
  bath: 7000,
  nap: 12000,
}
const BUBBLE_DURATIONS = {
  happy: 3400,
  eating: 3200,
  bath: 3600,
  nap: 3000,
  drag: 2200,
  drop: 3200,
  rename: 3200,
  reset: 3000,
  show: 3200,
}
const LOG_KINDS = new Set(['welcome', 'pet', 'feed', 'bath', 'nap', 'wake'])
const MOVE_SPEED_OPTIONS = ['slow', 'medium', 'fast']
const MOVE_INTERVAL_OPTIONS = [1, 3, 5, 15, 30, 60, 180, 300]
const MOVE_RANGE_OPTIONS = [30, 50, 100]
const DEFAULT_MOTION = { speed: 'slow', interval: 30, range: 30 }
const SIZE_OPTIONS = ['small', 'medium', 'large', 'xlarge']
const SIZE_SCALES = { small: 0.5, medium: 1.0, large: 1.5, xlarge: 2.0 }
const DEFAULT_SIZE = 'medium'

function clamp(value, min = 0, max = 100) {
  if (!Number.isFinite(value)) return min
  return Math.min(max, Math.max(min, value))
}

function roundStat(value) {
  return Math.round(clamp(value) * 1000) / 1000
}

function finiteNumber(value, fallback, min = -Infinity, max = Infinity) {
  return typeof value === 'number' && Number.isFinite(value) ? clamp(value, min, max) : fallback
}

function normalizeName(value) {
  if (typeof value !== 'string') return ''
  const cleaned = value.replace(/[\u0000-\u001f\u007f]/g, '').trim()
  return Array.from(cleaned).slice(0, MAX_NAME_LENGTH).join('').trim()
}

function sanitizePosition(value) {
  if (value === null || typeof value !== 'object') return null
  if (!Number.isFinite(value.x) || !Number.isFinite(value.y)) return null
  return { x: Math.round(value.x * 10) / 10, y: Math.round(value.y * 10) / 10 }
}

/** Keep only valid discrete options; unknown fields fall back to the previous/default value. */
function sanitizeMotion(value, fallback = DEFAULT_MOTION) {
  const out = { ...fallback }
  if (value === null || typeof value !== 'object') return out
  if (MOVE_SPEED_OPTIONS.includes(value.speed)) out.speed = value.speed
  if (MOVE_INTERVAL_OPTIONS.includes(value.interval)) out.interval = value.interval
  if (MOVE_RANGE_OPTIONS.includes(value.range)) out.range = value.range
  return out
}

function sanitizeSize(value, fallback = DEFAULT_SIZE) {
  return SIZE_OPTIONS.includes(value) ? value : fallback
}

function sanitizeLogs(value, fallbackNow) {
  if (!Array.isArray(value)) return [{ kind: 'welcome', at: fallbackNow }]
  const logs = []
  for (const entry of value) {
    if (logs.length >= MAX_LOGS) break
    if (entry === null || typeof entry !== 'object') continue
    if (!LOG_KINDS.has(entry.kind) || !Number.isFinite(entry.at) || Math.abs(entry.at) > MAX_DATE_MS) continue
    logs.push({ kind: entry.kind, at: entry.at })
  }
  return logs.length > 0 ? logs : [{ kind: 'welcome', at: fallbackNow }]
}

function createDefaultState(now = Date.now()) {
  return {
    version: 1,
    name: '',
    enabled: true,
    fullness: 86,
    energy: 78,
    clean: 90,
    bond: 18,
    position: null,
    motion: { ...DEFAULT_MOTION },
    size: DEFAULT_SIZE,
    lastTick: now,
    logs: [{ kind: 'welcome', at: now }],
    // Transient, never persisted: the pet always wakes up refreshed after a reload.
    mode: 'idle',
    modeUntil: 0,
    messageKey: null,
    messageParams: null,
    messageUntil: 0,
  }
}

function sanitizeState(raw, now = Date.now()) {
  const base = createDefaultState(now)
  if (raw === null || typeof raw !== 'object') return base
  return {
    ...base,
    name: normalizeName(raw.name),
    enabled: typeof raw.enabled === 'boolean' ? raw.enabled : true,
    fullness: roundStat(finiteNumber(raw.fullness, base.fullness)),
    energy: roundStat(finiteNumber(raw.energy, base.energy)),
    clean: roundStat(finiteNumber(raw.clean, base.clean)),
    bond: roundStat(finiteNumber(raw.bond, base.bond)),
    position: sanitizePosition(raw.position),
    motion: sanitizeMotion(raw.motion, DEFAULT_MOTION),
    size: sanitizeSize(raw.size, DEFAULT_SIZE),
    lastTick: finiteNumber(raw.lastTick, now, 0, now),
    logs: sanitizeLogs(raw.logs, now),
  }
}

function durableSnapshot(state) {
  return {
    version: 1,
    name: state.name,
    enabled: state.enabled,
    fullness: roundStat(state.fullness),
    energy: roundStat(state.energy),
    clean: roundStat(state.clean),
    bond: roundStat(state.bond),
    position: state.position,
    motion: sanitizeMotion(state.motion, DEFAULT_MOTION),
    size: sanitizeSize(state.size, DEFAULT_SIZE),
    lastTick: state.lastTick,
    logs: state.logs,
  }
}

function deriveStatus(state) {
  if (state.mode !== 'idle') return state.mode
  if (state.fullness < 25) return 'hungry'
  if (state.energy < 25) return 'tired'
  if (state.clean < 25) return 'dirty'
  return 'idle'
}

function deriveLevel(bond) {
  if (bond >= 75) return 3
  if (bond >= 50) return 2
  if (bond >= 25) return 1
  return 0
}

class PetController {
  constructor(options = {}) {
    this.storage = options.storage ?? null
    this.now = options.now ?? (() => Date.now())
    this.random = options.random ?? Math.random
    this.onAction = options.onAction ?? (() => {})
    this.listeners = new Set()
    this.timer = null
    this.disposed = false
    this.dragOrigin = null
    this.subscribe = this.subscribe.bind(this)
    this.getSnapshot = this.getSnapshot.bind(this)
    this.onPageHide = this.onPageHide.bind(this)
    this.onVisibilityChange = this.onVisibilityChange.bind(this)
    const now = this.now()
    this.state = this.load(now)
    // Catch up gently after the page was closed; offline time is capped at six hours.
    this.state = this.advance(this.state, now)
    this.lastSavedAt = now
  }

  load(now) {
    if (this.storage === null) return createDefaultState(now)
    let text = null
    try {
      text = this.storage.getItem(STORAGE_KEY)
    } catch {
      return createDefaultState(now)
    }
    if (typeof text !== 'string' || text.length === 0) return createDefaultState(now)
    try {
      return sanitizeState(JSON.parse(text), now)
    } catch {
      return createDefaultState(now)
    }
  }

  subscribe(listener) {
    if (this.disposed || typeof listener !== 'function') return () => {}
    this.listeners.add(listener)
    return () => { this.listeners.delete(listener) }
  }

  getSnapshot() {
    return this.state
  }

  emit() {
    for (const listener of [...this.listeners]) {
      try {
        listener()
      } catch (error) {
        console.error('[dsh-capybara-pet] listener failed:', error)
      }
    }
  }

  start() {
    if (this.disposed || this.timer !== null) return
    this.timer = setInterval(() => this.tick(), 1000)
    if (typeof window !== 'undefined' && typeof window.addEventListener === 'function') {
      window.addEventListener('pagehide', this.onPageHide)
    }
    if (typeof document !== 'undefined' && typeof document.addEventListener === 'function') {
      document.addEventListener('visibilitychange', this.onVisibilityChange)
    }
  }

  dispose() {
    if (this.disposed) return
    this.disposed = true
    if (this.timer !== null) {
      clearInterval(this.timer)
      this.timer = null
    }
    if (typeof window !== 'undefined' && typeof window.removeEventListener === 'function') {
      window.removeEventListener('pagehide', this.onPageHide)
    }
    if (typeof document !== 'undefined' && typeof document.removeEventListener === 'function') {
      document.removeEventListener('visibilitychange', this.onVisibilityChange)
    }
    this.save()
    this.listeners.clear()
  }

  onPageHide() {
    this.save()
  }

  onVisibilityChange() {
    if (typeof document !== 'undefined' && document.visibilityState === 'hidden') this.save()
  }

  save() {
    if (this.storage === null) return
    try {
      this.storage.setItem(STORAGE_KEY, JSON.stringify(durableSnapshot(this.state)))
    } catch {
      // Storage can be disabled or full; the pet keeps working for this session.
    }
    this.lastSavedAt = this.now()
  }

  pick(base, count) {
    const raw = Math.floor(clamp(this.random(), 0, 0.999999) * count)
    return `${base}.${Math.max(0, Math.min(count - 1, raw))}`
  }

  appendLog(logs, kind, at) {
    return [{ kind, at }, ...logs].slice(0, MAX_LOGS)
  }

  /**
   * Pure-ish progression step. Returns the same state object when nothing changed.
   * During a nap, only the portion that falls inside the nap window recovers energy.
   */
  advance(state, now) {
    let changed = false
    const next = { ...state }
    let elapsed = now - state.lastTick
    if (!Number.isFinite(elapsed) || elapsed < 0) {
      elapsed = 0
      next.lastTick = now
      changed = true
    }

    if (elapsed > 0) {
      const capped = Math.min(elapsed, MAX_OFFLINE_MS)
      const minutes = capped / 60000
      next.fullness = roundStat(next.fullness - minutes * DECAY_PER_MINUTE.fullness)
      next.clean = roundStat(next.clean - minutes * DECAY_PER_MINUTE.clean)
      if (state.mode === 'nap') {
        const napMs = Math.max(0, Math.min(capped, state.modeUntil - state.lastTick))
        const awakeMs = Math.max(0, capped - napMs)
        next.energy = roundStat(
          next.energy + (napMs / 1000) * NAP_RECOVERY_PER_SECOND - (awakeMs / 60000) * DECAY_PER_MINUTE.energy,
        )
      } else {
        next.energy = roundStat(next.energy - minutes * DECAY_PER_MINUTE.energy)
      }
      next.lastTick = now
      changed = true
    }

    if (state.mode !== 'idle' && state.mode !== 'dragging' && state.modeUntil > 0 && now >= state.modeUntil) {
      next.mode = 'idle'
      next.modeUntil = 0
      changed = true
      if (state.mode === 'nap') {
        next.energy = roundStat(next.energy + 0.4)
        next.bond = roundStat(next.bond + 0.6)
        next.logs = this.appendLog(next.logs, 'wake', now)
        next.messageKey = this.pick('bubble.wake', 2)
        next.messageParams = null
        next.messageUntil = now + 3400
      }
    }

    // A natural wake-up above installs a fresh bubble; only expire the old one when it was not replaced.
    if (next.messageKey === state.messageKey && state.messageKey !== null && state.messageUntil > 0 && now >= state.messageUntil) {
      next.messageKey = null
      next.messageParams = null
      next.messageUntil = 0
      changed = true
    }

    return changed ? next : state
  }

  tick() {
    if (this.disposed) return
    const now = this.now()
    const next = this.advance(this.state, now)
    if (next !== this.state) {
      this.state = next
      this.emit()
    }
    if (now - this.lastSavedAt >= SAVE_EVERY_MS) this.save()
  }

  commit(next, persist = true) {
    if (this.disposed) return
    if (next.mode !== 'dragging') this.dragOrigin = null
    this.state = next
    this.emit()
    if (persist) this.save()
  }

  /** Advance pending decay before an interaction so rewards apply on fresh values. */
  fresh(now) {
    return this.advance(this.state, now)
  }

  /** A gentle early wake-up: small energy and bond bonuses, plus a wake note. */
  wakeFrom(base, now) {
    return {
      ...base,
      mode: 'idle',
      modeUntil: 0,
      energy: roundStat(base.energy + 0.8),
      bond: roundStat(base.bond + 0.3),
      messageKey: this.pick('bubble.wake', 2),
      messageParams: null,
      messageUntil: now + 3400,
      logs: this.appendLog(base.logs, 'wake', now),
    }
  }

  pet() {
    const now = this.now()
    const base = this.fresh(now)
    // Petting a sleeping capybara wakes it gently instead of startling it.
    if (base.mode === 'nap') {
      this.commit(this.wakeFrom(base, now))
      return
    }
    const next = {
      ...base,
      mode: 'happy',
      modeUntil: now + MODE_DURATIONS.happy,
      bond: roundStat(base.bond + 2.2),
      messageKey: this.pick('bubble.pet', 3),
      messageParams: null,
      messageUntil: now + BUBBLE_DURATIONS.happy,
      logs: this.appendLog(base.logs, 'pet', now),
    }
    this.commit(next)
    this.onAction('pet', {})
  }

  feed() {
    const now = this.now()
    const base = this.fresh(now)
    const next = {
      ...base,
      mode: 'eating',
      modeUntil: now + MODE_DURATIONS.eating,
      fullness: roundStat(base.fullness + 17),
      clean: roundStat(base.clean - 0.9),
      bond: roundStat(base.bond + 1.3),
      messageKey: this.pick('bubble.feed', 2),
      messageParams: null,
      messageUntil: now + BUBBLE_DURATIONS.eating,
      logs: this.appendLog(base.logs, 'feed', now),
    }
    this.commit(next)
    this.onAction('feed', {})
  }

  bath() {
    const now = this.now()
    const base = this.fresh(now)
    const next = {
      ...base,
      mode: 'bath',
      modeUntil: now + MODE_DURATIONS.bath,
      clean: roundStat(base.clean + 24),
      energy: roundStat(base.energy + 1.5),
      bond: roundStat(base.bond + 1.5),
      messageKey: this.pick('bubble.bath', 2),
      messageParams: null,
      messageUntil: now + BUBBLE_DURATIONS.bath,
      logs: this.appendLog(base.logs, 'bath', now),
    }
    this.commit(next)
    this.onAction('bath', {})
  }

  nap() {
    const now = this.now()
    const base = this.fresh(now)
    if (base.mode === 'nap') {
      this.commit(this.wakeFrom(base, now))
      this.onAction('wake', {})
      return
    }
    const next = {
      ...base,
      mode: 'nap',
      modeUntil: now + MODE_DURATIONS.nap,
      messageKey: this.pick('bubble.nap', 1),
      messageParams: null,
      messageUntil: now + BUBBLE_DURATIONS.nap,
      logs: this.appendLog(base.logs, 'nap', now),
    }
    this.commit(next)
    this.onAction('nap', {})
  }

  startDrag() {
    if (this.disposed) return
    const now = this.now()
    const base = this.fresh(now)
    if (base.mode === 'dragging') return
    // Keep the pre-drag mood in memory so a cancelled gesture can restore it without writing anything.
    this.dragOrigin = {
      mode: base.mode,
      modeUntil: base.modeUntil,
      messageKey: base.messageKey,
      messageParams: base.messageParams,
      messageUntil: base.messageUntil,
    }
    const next = {
      ...base,
      mode: 'dragging',
      modeUntil: 0,
      messageKey: this.pick('bubble.drag', 2),
      messageParams: null,
      messageUntil: now + BUBBLE_DURATIONS.drag,
    }
    // Dragging is transient; persist only when the pet lands.
    this.commit(next, false)
  }

  endDrag(position) {
    const now = this.now()
    const base = this.fresh(now)
    const landed = sanitizePosition(position)
    const next = {
      ...base,
      position: landed ?? base.position,
      mode: 'happy',
      modeUntil: now + 1900,
      messageKey: this.pick('bubble.drop', 2),
      messageParams: null,
      messageUntil: now + BUBBLE_DURATIONS.drop,
    }
    this.commit(next)
  }

  /** Pointer capture was lost or the gesture was cancelled: put the pet back as it was, without saving a landing. */
  cancelDrag() {
    if (this.disposed) return
    const now = this.now()
    const origin = this.dragOrigin
    this.dragOrigin = null
    const base = this.fresh(now)
    let next = { ...base }
    if (origin !== null) {
      next.mode = origin.mode
      next.modeUntil = origin.modeUntil
      next.messageKey = origin.messageKey
      next.messageParams = origin.messageParams
      next.messageUntil = origin.messageUntil
    } else if (next.mode === 'dragging') {
      next.mode = 'idle'
      next.modeUntil = 0
      next.messageKey = null
      next.messageParams = null
      next.messageUntil = 0
    }
    // Let restored moods/bubbles settle immediately if their deadline passed during the gesture.
    next = this.advance(next, now)
    this.commit(next)
  }

  wander() {
    this.onAction('wander', {})
  }

  resetPosition() {
    const now = this.now()
    const base = this.fresh(now)
    const next = {
      ...base,
      position: null,
      mode: base.mode === 'dragging' ? 'idle' : base.mode,
      modeUntil: base.mode === 'dragging' ? 0 : base.modeUntil,
      messageKey: 'bubble.reset.0',
      messageParams: null,
      messageUntil: now + BUBBLE_DURATIONS.reset,
    }
    this.commit(next)
    this.onAction('reset', {})
  }

  setEnabled(enabled) {
    const now = this.now()
    const base = this.fresh(now)
    const nextEnabled = Boolean(enabled)
    if (nextEnabled === base.enabled) return
    if (!nextEnabled) {
      this.commit({
        ...base,
        enabled: false,
        mode: base.mode === 'dragging' ? 'idle' : base.mode,
        modeUntil: base.mode === 'dragging' ? 0 : base.modeUntil,
        messageKey: null,
        messageParams: null,
        messageUntil: 0,
      })
      this.onAction('visible', { value: false })
      return
    }
    this.commit({
      ...base,
      enabled: true,
      mode: 'happy',
      modeUntil: now + 1900,
      messageKey: 'bubble.show.0',
      messageParams: null,
      messageUntil: now + BUBBLE_DURATIONS.show,
    })
    this.onAction('visible', { value: true })
  }

  setName(rawName) {
    const now = this.now()
    const base = this.fresh(now)
    const name = normalizeName(rawName)
    const next = {
      ...base,
      name,
      messageKey: 'bubble.rename.0',
      // null means "use the localized default name at render time", so the bubble follows a live language switch.
      messageParams: { name: name || null },
      messageUntil: now + BUBBLE_DURATIONS.rename,
    }
    this.commit(next)
    this.onAction('state', {})
  }

  /** Update any subset of desktop roaming preferences, persist them, and push to the companion. */
  setMotion(patch) {
    if (patch === null || typeof patch !== 'object') return
    const base = this.fresh(this.now())
    const current = sanitizeMotion(base.motion, DEFAULT_MOTION)
    const nextMotion = sanitizeMotion({ ...current, ...patch }, current)
    if (nextMotion.speed === current.speed && nextMotion.interval === current.interval && nextMotion.range === current.range) return
    this.commit({ ...base, motion: nextMotion })
    this.onAction('config', { motion: nextMotion })
  }

  /** Change the pet's display size: small 0.5x / medium 1.0x / large 1.5x / xlarge 2.0x. */
  setSize(size) {
    const base = this.fresh(this.now())
    const current = sanitizeSize(base.size, DEFAULT_SIZE)
    const next = sanitizeSize(size, current)
    if (next === current) return
    this.commit({ ...base, size: next })
    this.onAction('config', { size: next })
  }
}

/* ----- Floating overlay geometry (shared by the component and its tests) ----- */
const OVERLAY_SIZE = 152
const OVERLAY_EDGE = 34
const OVERLAY_TOP_SAFE = 108

function clampOverlayPosition(position, viewport, size = OVERLAY_SIZE) {
  const width = Math.max(0, Number.isFinite(viewport?.width) ? viewport.width : 0)
  const height = Math.max(0, Number.isFinite(viewport?.height) ? viewport.height : 0)
  const overlaySize = Number.isFinite(size) && size > 0 ? size : OVERLAY_SIZE
  const minX = Math.min(OVERLAY_EDGE, Math.max(0, width - overlaySize))
  const maxX = Math.max(minX, width - overlaySize - OVERLAY_EDGE)
  const bottomGap = 18
  const top = Math.min(OVERLAY_TOP_SAFE, Math.max(10, height - overlaySize - bottomGap))
  const bottom = Math.max(top, height - overlaySize - bottomGap)
  return {
    x: Math.round(clamp(position?.x ?? minX, minX, maxX) * 10) / 10,
    y: Math.round(clamp(position?.y ?? top, top, bottom) * 10) / 10,
  }
}

function resolveOverlayPosition(stored, viewport, size = OVERLAY_SIZE) {
  const width = Math.max(0, Number.isFinite(viewport?.width) ? viewport.width : 1280)
  const height = Math.max(0, Number.isFinite(viewport?.height) ? viewport.height : 800)
  const safeViewport = { width, height }
  const overlaySize = Number.isFinite(size) && size > 0 ? size : OVERLAY_SIZE
  if (stored !== null && stored !== undefined) return clampOverlayPosition(stored, safeViewport, overlaySize)
  return clampOverlayPosition({
    x: width - overlaySize - OVERLAY_EDGE,
    y: height - overlaySize - OVERLAY_TOP_SAFE,
  }, safeViewport, overlaySize)
}
