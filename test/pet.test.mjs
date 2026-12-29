import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { createRequire } from 'node:module'
import { dirname, join } from 'node:path'
import test from 'node:test'
import { fileURLToPath } from 'node:url'
import vm from 'node:vm'

const root = dirname(dirname(fileURLToPath(import.meta.url)))
// DSH 0.4 provides React as a browser module instead of a profile package, so the
// tests use the matching development-only copies installed in this project.
const projectRequire = createRequire(import.meta.url)
const profileRequire = createRequire(join(process.env.DSH_PROFILE_DIR || join(root, 'package.json'), 'package.json'))
function requireTestModule(name) {
  try {
    return projectRequire(name)
  } catch (error) {
    if (error?.code !== 'MODULE_NOT_FOUND') throw error
    try {
      return profileRequire(name)
    } catch {
      throw new Error(`Missing test dependency "${name}". Run "npm install" in ${root} first.`, { cause: error })
    }
  }
}
const React = requireTestModule('react')
const ReactDOMServer = requireTestModule('react-dom/server')

let captured
globalThis.window = { __ModuleLoader__: { load(definition) { captured = definition } } }
vm.runInThisContext(readFileSync(join(root, 'client.js'), 'utf8'), { filename: 'client.js' })
delete globalThis.window
const plugin = captured.factory(name => {
  if (name === 'react') return React
  throw new Error(`Unexpected browser module: ${name}`)
})
const lib = plugin.__test

class MemoryStorage {
  constructor() { this.map = new Map() }
  getItem(key) { return this.map.has(key) ? this.map.get(key) : null }
  setItem(key, value) { this.map.set(key, String(value)) }
  removeItem(key) { this.map.delete(key) }
}

function setup(initialNow = 1_000_000) {
  let now = initialNow
  const clock = {
    get now() { return now },
    advance(ms) { now += ms; return now },
    set(value) { now = value },
  }
  const storage = new MemoryStorage()
  const make = () => new lib.PetController({ storage, now: () => now, random: () => 0 })
  return { clock, storage, make, controller: make() }
}

function render(component, props = {}) {
  return ReactDOMServer.renderToStaticMarkup(React.createElement(component, props))
}

function zh(key, params) {
  const template = lib.DICTS.zh[key]
  assert.notEqual(template, undefined, `missing zh key ${key}`)
  return params ? template.replace(/\{(\w+)\}/g, (match, name) => (name in params ? String(params[name]) : match)) : template
}

function en(key, params) {
  const template = lib.DICTS.en[key]
  assert.notEqual(template, undefined, `missing en key ${key}`)
  return params ? template.replace(/\{(\w+)\}/g, (match, name) => (name in params ? String(params[name]) : match)) : template
}

function componentsFor(controller, translate, active = 'zh') {
  const snapshot = { active, revision: 1 }
  const store = { subscribe: () => () => {}, getSnapshot: () => snapshot }
  const desktop = { subscribe: () => () => {}, getSnapshot: () => false }
  return lib.createComponents(controller, translate, store, desktop)
}

test('bundle registers the expected module and plugin shape', () => {
  assert.equal(captured.id, 'dsh-capybara-pet')
  assert.deepEqual(plugin.inject, ['slots', 'locale'])
  assert.equal(typeof plugin.apply, 'function')
  assert.equal(typeof lib.CapybaraArt, 'function')
})

test('a fresh pet starts visible, cozy, and with a welcome note', () => {
  const { controller, storage } = setup()
  const state = controller.getSnapshot()
  assert.equal(state.enabled, true)
  assert.equal(state.mode, 'idle')
  assert.equal(state.name, '')
  assert.equal(state.position, null)
  assert.deepEqual({ fullness: state.fullness, energy: state.energy, clean: state.clean, bond: state.bond }, { fullness: 86, energy: 78, clean: 90, bond: 18 })
  assert.deepEqual(state.logs.map(entry => entry.kind), ['welcome'])
  assert.equal(lib.deriveStatus(state), 'idle')
  assert.equal(lib.deriveLevel(state.bond), 0)
  assert.equal(storage.getItem(lib.STORAGE_KEY), null, 'nothing is persisted until a change occurs')
})

test('petting raises bond, enters happy mode, and logs the moment', () => {
  const { controller, storage, clock } = setup()
  clock.advance(500)
  controller.pet()
  const state = controller.getSnapshot()
  assert.equal(state.mode, 'happy')
  assert.equal(state.modeUntil, clock.now + 2600)
  assert.equal(state.bond, 20.2)
  assert.equal(state.messageKey, 'bubble.pet.0')
  assert.equal(state.logs[0].kind, 'pet')
  assert.equal(lib.deriveStatus(state), 'happy')
  const saved = JSON.parse(storage.getItem(lib.STORAGE_KEY))
  assert.equal(saved.bond, 20.2)
  assert.equal(saved.mode, undefined, 'transient animation mode is not persisted')
  assert.equal(saved.logs[0].kind, 'pet')
})

test('feeding and bathing cap their stats at 100 and remember the activity', () => {
  const { controller } = setup()
  controller.feed()
  let state = controller.getSnapshot()
  assert.equal(state.mode, 'eating')
  assert.equal(state.fullness, 100)
  assert.equal(state.clean, 89.1)
  assert.equal(state.bond, 19.3)
  assert.equal(state.messageKey, 'bubble.feed.0')
  assert.equal(state.logs[0].kind, 'feed')

  controller.bath()
  state = controller.getSnapshot()
  assert.equal(state.mode, 'bath')
  assert.equal(state.clean, 100)
  assert.equal(state.energy, 79.5)
  assert.equal(state.bond, 20.8)
  assert.equal(state.messageKey, 'bubble.bath.0')
  assert.equal(state.logs[0].kind, 'bath')
})

test('a nap recovers energy over time and wakes on its own', () => {
  const { controller, clock } = setup()
  controller.nap()
  assert.equal(controller.getSnapshot().mode, 'nap')
  assert.equal(controller.getSnapshot().logs[0].kind, 'nap')
  clock.advance(1000)
  controller.tick()
  assert.equal(controller.getSnapshot().energy, 78.65)
  assert.equal(controller.getSnapshot().mode, 'nap')
  clock.advance(11000)
  controller.tick()
  const state = controller.getSnapshot()
  assert.equal(state.mode, 'idle')
  assert.equal(state.energy, 86.2)
  assert.equal(state.bond, 18.6)
  assert.equal(state.messageKey, 'bubble.wake.0')
  assert.deepEqual(state.logs.slice(0, 2).map(entry => entry.kind), ['wake', 'nap'])
})

test('pressing the nap action again wakes the pet early', () => {
  const { controller, clock } = setup()
  controller.nap()
  clock.advance(5000)
  controller.nap()
  const state = controller.getSnapshot()
  assert.equal(state.mode, 'idle')
  assert.equal(state.energy, 82.05)
  assert.equal(state.bond, 18.3)
  assert.equal(state.logs[0].kind, 'wake')
  assert.equal(state.messageKey, 'bubble.wake.0')
})

test('petting a sleeping capybara wakes it gently instead of startling it', () => {
  const { controller, clock } = setup()
  controller.nap()
  clock.advance(2000)
  controller.pet()
  const state = controller.getSnapshot()
  assert.equal(state.mode, 'idle')
  assert.equal(state.energy, 80.1)
  assert.equal(state.bond, 18.3)
  assert.equal(state.messageKey, 'bubble.wake.0')
  assert.deepEqual(state.logs.slice(0, 2).map(entry => entry.kind), ['wake', 'nap'])
})

test('happy, eating, and bath modes settle back to idle and bubbles expire', () => {
  for (const [action, duration, bubble] of [['pet', 2600, 3400], ['feed', 3600, 3200], ['bath', 7000, 3600]]) {
    const { controller, clock } = setup()
    controller[action]()
    clock.advance(duration - 1)
    controller.tick()
    assert.notEqual(controller.getSnapshot().mode, 'idle', `${action} should still be active one ms before its end`)
    clock.advance(1)
    controller.tick()
    assert.equal(controller.getSnapshot().mode, 'idle', `${action} should settle at ${duration}ms`)
    if (bubble <= duration) assert.equal(controller.getSnapshot().messageKey, null)
    clock.set(clock.now + 4000)
    controller.tick()
    assert.equal(controller.getSnapshot().messageKey, null)
  }
})

test('stats decay slowly while awake, with fractional time rounded for display', () => {
  const { controller, clock } = setup()
  clock.advance(10 * 60 * 1000)
  controller.tick()
  const state = controller.getSnapshot()
  assert.ok(Math.abs(state.fullness - (86 - 1.1)) < 0.001)
  assert.ok(Math.abs(state.clean - (90 - 0.55)) < 0.001)
  assert.ok(Math.abs(state.energy - (78 - 0.6)) < 0.001)
  assert.equal(controller.getSnapshot(), state)
})

test('long offline gaps are capped at six hours and corrupt storage falls back safely', () => {
  const now = 5_000_000_000
  const storage = new MemoryStorage()
  storage.setItem(lib.STORAGE_KEY, JSON.stringify({
    version: 1, name: '布丁', enabled: true, fullness: 80, energy: 80, clean: 80, bond: 18,
    position: { x: 420, y: 310 }, lastTick: now - 10 * 60 * 60 * 1000, logs: [{ kind: 'welcome', at: now - 1e9 }],
  }))
  const loaded = new lib.PetController({ storage, now: () => now })
  const state = loaded.getSnapshot()
  assert.equal(state.fullness, 40.4)
  assert.equal(state.clean, 60.2)
  assert.equal(state.energy, 58.4)
  assert.equal(state.name, '布丁')
  assert.deepEqual(state.position, { x: 420, y: 310 })
  assert.equal(state.mode, 'idle')

  const corrupt = new MemoryStorage()
  corrupt.setItem(lib.STORAGE_KEY, '{ not json')
  const fallback = new lib.PetController({ storage: corrupt, now: () => now }).getSnapshot()
  assert.equal(fallback.fullness, 86)
  assert.equal(fallback.logs[0].kind, 'welcome')
  const throwing = { getItem() { throw new Error('denied') }, setItem() { throw new Error('denied') } }
  const resilient = new lib.PetController({ storage: throwing, now: () => now })
  resilient.pet()
  assert.equal(resilient.getSnapshot().mode, 'happy')
})

test('sanitizeState tolerates odd persisted values', () => {
  const now = 123456
  const state = lib.sanitizeState({
    name: '  123456789012345  ', enabled: 'yes', fullness: 999, energy: -10, clean: 'lots', bond: null,
    position: { x: 'left', y: 2 }, lastTick: now + 100000, logs: [
      { kind: 'hack', at: 1 }, { kind: 'pet', at: 9 }, { kind: 'feed', at: 'x' },
      { kind: 'feed', at: 9e15 }, { kind: 'bath', at: 8.64e15 }, { kind: 'nap', at: -8.64e15 },
    ],
  }, now)
  assert.equal(state.name, '123456789012')
  assert.equal(state.enabled, true)
  assert.equal(state.fullness, 100)
  assert.equal(state.energy, 0)
  assert.equal(state.clean, 90)
  assert.equal(state.bond, 18)
  assert.equal(state.position, null)
  assert.equal(state.lastTick, now)
  assert.deepEqual(state.logs, [{ kind: 'pet', at: 9 }, { kind: 'bath', at: 8.64e15 }, { kind: 'nap', at: -8.64e15 }])
})

test('deriveStatus surfaces unmet needs only while the pet is otherwise idle', () => {
  const base = lib.createDefaultState(1)
  assert.equal(lib.deriveStatus({ ...base, fullness: 24.9 }), 'hungry')
  assert.equal(lib.deriveStatus({ ...base, energy: 10 }), 'tired')
  assert.equal(lib.deriveStatus({ ...base, clean: 10 }), 'dirty')
  assert.equal(lib.deriveStatus({ ...base, fullness: 10, mode: 'bath' }), 'bath')
  assert.equal(lib.deriveStatus({ ...base, fullness: 25 }), 'idle')
  assert.equal(lib.deriveLevel(24.99), 0)
  assert.equal(lib.deriveLevel(25), 1)
  assert.equal(lib.deriveLevel(50), 2)
  assert.equal(lib.deriveLevel(75), 3)
})

test('pet names are trimmed, limited to twelve characters, and can reset to the default', () => {
  assert.equal(lib.normalizeName('  小柚子  '), '小柚子')
  assert.equal(lib.normalizeName('😀'.repeat(14)), '😀'.repeat(12))
  assert.equal(lib.normalizeName('a\u0000b\nc'), 'abc')
  assert.equal(lib.normalizeName(null), '')

  const { controller, storage, clock } = setup()
  controller.setName('  小柚子  ')
  assert.equal(controller.getSnapshot().name, '小柚子')
  assert.equal(controller.getSnapshot().messageKey, 'bubble.rename.0')
  assert.deepEqual(controller.getSnapshot().messageParams, { name: '小柚子' })
  assert.equal(JSON.parse(storage.getItem(lib.STORAGE_KEY)).name, '小柚子')
  clock.advance(1000)
  controller.setName('   ')
  assert.equal(controller.getSnapshot().name, '')
  assert.deepEqual(controller.getSnapshot().messageParams, { name: null }, 'blank names resolve to the current locale at render time')
  const zhView = componentsFor(controller, zh, 'zh')
  const enView = componentsFor(controller, en, 'en')
  const zhPage = render(zhView.MainPage)
  const enPage = render(enView.MainPage)
  assert.ok(zhPage.includes('记住啦，以后我就叫柚子～'))
  assert.ok(enPage.includes('Got it! I’m Yuzu from now on~'))
  assert.ok(!enPage.includes('柚子'), 'the default name follows a live language switch')
  assert.ok(render(enView.Overlay).includes('Got it! I’m Yuzu from now on~'))
})

test('visibility toggle hides and restores the overlay state with feedback', () => {
  const { controller, storage } = setup()
  controller.setEnabled(false)
  let state = controller.getSnapshot()
  assert.equal(state.enabled, false)
  assert.equal(state.mode, 'idle')
  assert.equal(state.messageKey, null)
  assert.equal(JSON.parse(storage.getItem(lib.STORAGE_KEY)).enabled, false)
  controller.setEnabled(true)
  state = controller.getSnapshot()
  assert.equal(state.enabled, true)
  assert.equal(state.mode, 'happy')
  assert.equal(state.messageKey, 'bubble.show.0')
  assert.equal(JSON.parse(storage.getItem(lib.STORAGE_KEY)).enabled, true)
})

test('roaming preferences default to slow / 30s / 30% and only accept supported options', () => {
  const { controller } = setup()
  assert.deepEqual(controller.getSnapshot().motion, { speed: 'slow', interval: 30, range: 30 })
  assert.deepEqual(lib.DEFAULT_MOTION, { speed: 'slow', interval: 30, range: 30 })
  assert.deepEqual(lib.MOVE_SPEED_OPTIONS, ['slow', 'medium', 'fast'])
  assert.deepEqual(lib.MOVE_INTERVAL_OPTIONS, [1, 3, 5, 15, 30, 60, 180, 300])
  assert.deepEqual(lib.MOVE_RANGE_OPTIONS, [30, 50, 100])
  // Odd or unknown persisted values fall back field by field.
  assert.deepEqual(lib.sanitizeMotion(null), lib.DEFAULT_MOTION)
  assert.deepEqual(lib.sanitizeMotion({ speed: 'turbo', interval: 60, range: 10 }), { speed: 'slow', interval: 60, range: 30 })
  assert.deepEqual(lib.sanitizeMotion({ speed: 'fast', interval: '60', range: 100 }), { speed: 'fast', interval: 30, range: 100 })
  // The new short stops are valid; values that are not listed still fall back.
  assert.deepEqual(lib.sanitizeMotion({ interval: 1 }), { speed: 'slow', interval: 1, range: 30 })
  assert.deepEqual(lib.sanitizeMotion({ interval: 3 }), { speed: 'slow', interval: 3, range: 30 })
  assert.deepEqual(lib.sanitizeMotion({ interval: 2 }), lib.DEFAULT_MOTION)
  const state = lib.sanitizeState({ motion: { speed: 'medium', interval: 180, range: 50 } }, 1000)
  assert.deepEqual(state.motion, { speed: 'medium', interval: 180, range: 50 })
})

test('one- and three-second roaming intervals update state, notify the desktop, and persist', () => {
  const { controller, storage, clock, make } = setup()
  const actions = []
  controller.onAction = (cmd, payload) => actions.push([cmd, payload])
  controller.setMotion({ interval: 1 })
  assert.deepEqual(controller.getSnapshot().motion, { speed: 'slow', interval: 1, range: 30 })
  assert.deepEqual(actions.at(-1), ['config', { motion: { speed: 'slow', interval: 1, range: 30 } }])
  assert.equal(JSON.parse(storage.getItem(lib.STORAGE_KEY)).motion.interval, 1)
  controller.setMotion({ interval: 3 })
  assert.deepEqual(controller.getSnapshot().motion, { speed: 'slow', interval: 3, range: 30 })
  assert.deepEqual(actions.at(-1), ['config', { motion: { speed: 'slow', interval: 3, range: 30 } }])
  assert.equal(actions.length, 2)
  controller.dispose()
  clock.advance(5000)
  assert.deepEqual(make().getSnapshot().motion, { speed: 'slow', interval: 3, range: 30 })
})

test('changing roaming sliders updates state, notifies the desktop, and persists across reload', () => {
  const { controller, storage, clock, make } = setup()
  const actions = []
  controller.onAction = (cmd, payload) => actions.push([cmd, payload])
  controller.setMotion({ speed: 'fast' })
  assert.deepEqual(controller.getSnapshot().motion, { speed: 'fast', interval: 30, range: 30 })
  assert.deepEqual(actions.at(-1), ['config', { motion: { speed: 'fast', interval: 30, range: 30 } }])
  controller.setMotion({ interval: 300 })
  controller.setMotion({ range: 100 })
  assert.deepEqual(controller.getSnapshot().motion, { speed: 'fast', interval: 300, range: 100 })
  assert.equal(actions.length, 3)
  assert.equal(actions.at(-1)[0], 'config')
  assert.equal(actions.at(-1)[1].motion.range, 100)
  assert.deepEqual(JSON.parse(storage.getItem(lib.STORAGE_KEY)).motion, { speed: 'fast', interval: 300, range: 100 })
  // Setting the same value again is a no-op; invalid values never reach the desktop.
  controller.setMotion({ speed: 'fast' })
  controller.setMotion({ speed: 'turbo', interval: 7, range: 1 })
  controller.setMotion({ interval: 15, range: -1 })
  assert.equal(actions.length, 4)
  assert.deepEqual(controller.getSnapshot().motion, { speed: 'fast', interval: 15, range: 100 })
  assert.equal(actions.at(-1)[1].motion.interval, 15)
  // Reset to defaults in one step.
  controller.setMotion({ ...lib.DEFAULT_MOTION })
  assert.deepEqual(controller.getSnapshot().motion, lib.DEFAULT_MOTION)
  controller.setMotion({ speed: 'medium', interval: 60, range: 50 })
  controller.dispose()
  clock.advance(5000)
  const reloaded = make()
  assert.deepEqual(reloaded.getSnapshot().motion, { speed: 'medium', interval: 60, range: 50 })
})

test('legacy saved state without motion settings migrates to the defaults', () => {
  const now = 9_000_000
  const storage = new MemoryStorage()
  storage.setItem(lib.STORAGE_KEY, JSON.stringify({
    version: 1, name: '布丁', enabled: true, fullness: 80, energy: 80, clean: 80, bond: 20,
    position: null, lastTick: now, logs: [{ kind: 'welcome', at: now }],
  }))
  const loaded = new lib.PetController({ storage, now: () => now }).getSnapshot()
  assert.equal(loaded.name, '布丁')
  assert.deepEqual(loaded.motion, { speed: 'slow', interval: 30, range: 30 })
  assert.equal(loaded.size, 'medium', 'legacy saves without a size open at the original medium size')
})

test('pet size defaults to medium and only accepts small, medium, large and xlarge', () => {
  const { controller } = setup()
  assert.equal(controller.getSnapshot().size, 'medium')
  assert.equal(lib.DEFAULT_SIZE, 'medium')
  assert.deepEqual(lib.SIZE_OPTIONS, ['small', 'medium', 'large', 'xlarge'])
  assert.deepEqual(lib.SIZE_SCALES, { small: 0.5, medium: 1.0, large: 1.5, xlarge: 2.0 })
  assert.equal(lib.sanitizeSize('small'), 'small')
  assert.equal(lib.sanitizeSize('medium'), 'medium')
  assert.equal(lib.sanitizeSize('large'), 'large')
  assert.equal(lib.sanitizeSize('xlarge'), 'xlarge')
  for (const invalid of [null, undefined, '', 'tiny', 'huge', 'xl', 'extraLarge', 'Large', 2, 1.5, {}, []]) {
    assert.equal(lib.sanitizeSize(invalid), 'medium', `invalid size ${JSON.stringify(invalid)} falls back to medium`)
    assert.equal(lib.sanitizeSize(invalid, 'small'), 'small', 'explicit fallback is respected')
  }
  // Missing or invalid persisted values open at medium; valid ones survive reload sanitisation.
  assert.equal(lib.sanitizeState({}, 1000).size, 'medium')
  assert.equal(lib.sanitizeState({ size: 'tiny' }, 1000).size, 'medium')
  assert.equal(lib.sanitizeState({ size: 'large' }, 1000).size, 'large')
  assert.equal(lib.sanitizeState({ size: 'xlarge' }, 1000).size, 'xlarge')
  assert.equal(lib.createDefaultState(1000).size, 'medium')
})

test('changing the size slider updates state, notifies the desktop, and persists across reload', () => {
  const { controller, storage, clock, make } = setup()
  const actions = []
  controller.onAction = (cmd, payload) => actions.push([cmd, payload])
  controller.setSize('large')
  assert.equal(controller.getSnapshot().size, 'large')
  assert.deepEqual(actions, [['config', { size: 'large' }]])
  assert.equal(JSON.parse(storage.getItem(lib.STORAGE_KEY)).size, 'large')
  assert.deepEqual(controller.getSnapshot().motion, lib.DEFAULT_MOTION, 'resizing never changes roaming preferences')
  assert.equal(controller.getSnapshot().mode, 'idle')
  // Re-selecting the current size, or sending an unsupported one, is a no-op.
  controller.setSize('large')
  controller.setSize('tiny')
  controller.setSize(null)
  controller.setSize({ size: 'small' })
  assert.equal(actions.length, 1)
  assert.equal(controller.getSnapshot().size, 'large')
  controller.setSize('xlarge')
  assert.equal(controller.getSnapshot().size, 'xlarge')
  assert.deepEqual(actions.at(-1), ['config', { size: 'xlarge' }])
  assert.equal(JSON.parse(storage.getItem(lib.STORAGE_KEY)).size, 'xlarge')
  controller.setSize('small')
  assert.equal(controller.getSnapshot().size, 'small')
  assert.deepEqual(actions.at(-1), ['config', { size: 'small' }])
  assert.equal(JSON.parse(storage.getItem(lib.STORAGE_KEY)).size, 'small')
  controller.dispose()
  clock.advance(5000)
  const reloaded = make()
  assert.equal(reloaded.getSnapshot().size, 'small')
  // Invalid stored sizes are healed to the default on the next load.
  storage.setItem(lib.STORAGE_KEY, JSON.stringify({ ...JSON.parse(storage.getItem(lib.STORAGE_KEY)), size: 'giant' }))
  assert.equal(make().getSnapshot().size, 'medium')
})

test('the settings panel exposes a manual four-stop pet size slider', () => {
  const { controller } = setup()
  const { MainPage } = componentsFor(controller, zh, 'zh')
  let html = render(MainPage)
  assert.match(html, /data-capybara-pet="size-settings"/)
  assert.match(html, /id="capy-pet-size"[^>]*type="range"/)
  assert.match(html, /id="capy-pet-size"[^>]*min="0"[^>]*max="3"[^>]*step="1"/)
  assert.match(html, /id="capy-pet-size"[^>]*value="1"/)
  assert.match(html, /id="capy-pet-size"[^>]*aria-label="宠物大小"[^>]*aria-valuetext="中 · 1×"/)
  assert.match(html, /id="capy-pet-size"[^>]*style="--capy-slider-progress:33.33333333333333%"/)
  for (const tick of ['小', '中', '大', '加大']) {
    assert.ok(html.includes(`>${tick}</button>`), `size tick ${tick} should be present`)
  }
  assert.ok(html.includes('小 0.5×、中 1×、大 1.5×、加大 2×'))
  assert.match(html, /data-active="true"[^>]*aria-label="中"/)
  assert.doesNotMatch(html, /data-active="true"[^>]*aria-label="小"/)
  assert.doesNotMatch(html, /data-active="true"[^>]*aria-label="大"/)
  assert.doesNotMatch(html, /data-active="true"[^>]*aria-label="加大"/)
  // Changing the size is independent of the roaming reset button.
  controller.setSize('large')
  html = render(MainPage)
  assert.match(html, /id="capy-pet-size"[^>]*value="2"/)
  assert.match(html, /id="capy-pet-size"[^>]*aria-valuetext="大 · 1.5×"/)
  assert.match(html, /id="capy-pet-size"[^>]*style="--capy-slider-progress:66.66666666666666%"/)
  assert.match(html, /data-active="true"[^>]*aria-label="大"/)
  assert.match(html, /class="capy-motion-reset" disabled=""/, 'roaming defaults stay untouched by the size setting')
  controller.setSize('xlarge')
  html = render(MainPage)
  assert.match(html, /id="capy-pet-size"[^>]*value="3"/)
  assert.match(html, /id="capy-pet-size"[^>]*aria-valuetext="加大 · 2×"/)
  assert.match(html, /id="capy-pet-size"[^>]*style="--capy-slider-progress:100%"/)
  assert.match(html, /data-active="true"[^>]*aria-label="加大"/)
  assert.doesNotMatch(html, /data-active="true"[^>]*aria-label="大"/)
  assert.match(html, /class="capy-motion-reset" disabled=""/, 'roaming defaults stay untouched by the larger size setting')
  controller.setSize('small')
  html = render(MainPage)
  assert.match(html, /id="capy-pet-size"[^>]*value="0"/)
  assert.match(html, /id="capy-pet-size"[^>]*aria-valuetext="小 · 0.5×"/)
  assert.match(html, /id="capy-pet-size"[^>]*style="--capy-slider-progress:0%"/)
  assert.match(html, /data-active="true"[^>]*aria-label="小"/)
  assert.doesNotMatch(html, /undefined|NaN|\[object Object\]/)
})

test('the in-page fallback overlay scales with the chosen pet size', () => {
  const { controller } = setup()
  const { Overlay } = componentsFor(controller, zh, 'zh')
  let html = render(Overlay)
  assert.match(html, /style="left:1094px;top:540px;width:152px;height:152px"/)
  assert.match(html, /style="--capy-size:152px"/)
  controller.setSize('large')
  html = render(Overlay)
  assert.match(html, /style="left:1018px;top:464px;width:228px;height:228px"/)
  assert.match(html, /style="--capy-size:228px"/)
  controller.setSize('xlarge')
  html = render(Overlay)
  assert.match(html, /style="left:942px;top:388px;width:304px;height:304px"/)
  assert.match(html, /style="--capy-size:304px"/)
  controller.setSize('small')
  html = render(Overlay)
  assert.match(html, /style="left:1170px;top:616px;width:76px;height:76px"/)
  assert.match(html, /style="--capy-size:76px"/)
  // Saved positions are clamped against the scaled footprint, not the medium one.
  assert.deepEqual(lib.resolveOverlayPosition({ x: 9000, y: 9000 }, { width: 1280, height: 800 }, 228), { x: 1018, y: 554 })
  assert.deepEqual(lib.resolveOverlayPosition({ x: 9000, y: 9000 }, { width: 1280, height: 800 }, 76), { x: 1170, y: 706 })
  assert.deepEqual(lib.clampOverlayPosition({ x: -500, y: -500 }, { width: 1280, height: 800 }, 228), { x: 34, y: 108 })
  assert.deepEqual(lib.resolveOverlayPosition(null, { width: 1280, height: 800 }, 228), { x: 1018, y: 464 })
  assert.deepEqual(lib.resolveOverlayPosition(null, { width: 1280, height: 800 }, 76), { x: 1170, y: 616 })
  assert.deepEqual(lib.resolveOverlayPosition({ x: 9000, y: 9000 }, { width: 1280, height: 800 }, 304), { x: 942, y: 478 })
  assert.deepEqual(lib.resolveOverlayPosition(null, { width: 1280, height: 800 }, 304), { x: 942, y: 388 })
})

test('dragging gives live feedback, lands with a position, and resetting returns to default', () => {
  const { controller, storage, clock } = setup()
  controller.startDrag()
  assert.equal(controller.getSnapshot().mode, 'dragging')
  assert.equal(controller.getSnapshot().messageKey, 'bubble.drag.0')
  assert.equal(storage.getItem(lib.STORAGE_KEY), null, 'starting a drag is not persisted')
  clock.advance(400)
  controller.endDrag({ x: 512.34, y: 301.27 })
  let state = controller.getSnapshot()
  assert.equal(state.mode, 'happy')
  assert.deepEqual(state.position, { x: 512.3, y: 301.3 })
  assert.equal(state.messageKey, 'bubble.drop.0')
  assert.deepEqual(JSON.parse(storage.getItem(lib.STORAGE_KEY)).position, { x: 512.3, y: 301.3 })
  controller.resetPosition()
  state = controller.getSnapshot()
  assert.equal(state.position, null)
  assert.equal(state.messageKey, 'bubble.reset.0')
  assert.equal(JSON.parse(storage.getItem(lib.STORAGE_KEY)).position, null)
})

test('a cancelled drag restores the previous mood without saving a landing', () => {
  const { controller, storage, clock } = setup()
  controller.nap()
  clock.advance(1000)
  controller.tick()
  const before = controller.getSnapshot()
  clock.advance(400)
  controller.startDrag()
  assert.equal(controller.getSnapshot().mode, 'dragging')
  clock.advance(500)
  controller.cancelDrag()
  const state = controller.getSnapshot()
  assert.equal(state.mode, 'nap')
  assert.equal(state.modeUntil, before.modeUntil)
  assert.equal(state.messageKey, before.messageKey)
  assert.equal(state.position, null)
  const saved = JSON.parse(storage.getItem(lib.STORAGE_KEY))
  assert.equal(saved.position, null)
  assert.equal(saved.mode, undefined)
  assert.equal(saved.logs[0].kind, 'nap', 'no landing or extra log is recorded on cancel')

  const second = setup()
  second.controller.startDrag()
  second.controller.cancelDrag()
  assert.equal(second.controller.getSnapshot().mode, 'idle')
  assert.equal(second.controller.getSnapshot().messageKey, null)
  assert.equal(second.controller.getSnapshot().position, null)
})

test('state survives a save and reload while transient moods are cleared', () => {
  const { controller, storage, clock, make } = setup()
  controller.pet()
  controller.setName('布丁')
  controller.endDrag({ x: 500, y: 320 })
  controller.feed()
  const before = controller.getSnapshot()
  controller.dispose()
  assert.equal(before.mode, 'eating')
  clock.advance(60_000)
  const reloaded = make()
  const state = reloaded.getSnapshot()
  assert.equal(state.name, '布丁')
  assert.deepEqual(state.position, { x: 500, y: 320 })
  assert.equal(state.mode, 'idle')
  assert.equal(state.messageKey, null)
  assert.ok(Math.abs(state.fullness - 99.89) < 0.001, 'one offline minute of fullness decay is applied')
  assert.ok(state.bond > before.bond - 0.01)
  assert.deepEqual(state.logs.map(entry => entry.kind), before.logs.map(entry => entry.kind))
  assert.equal(JSON.parse(storage.getItem(lib.STORAGE_KEY)).mode, undefined)
})

test('overlay geometry keeps the pet, dock, and bubble inside the viewport', () => {
  assert.deepEqual(lib.resolveOverlayPosition(null, { width: 1280, height: 800 }), { x: 1094, y: 540 })
  assert.deepEqual(lib.clampOverlayPosition({ x: -500, y: -500 }, { width: 1280, height: 800 }), { x: 34, y: 108 })
  assert.deepEqual(lib.clampOverlayPosition({ x: 9000, y: 9000 }, { width: 1280, height: 800 }), { x: 1094, y: 630 })
  const narrow = lib.resolveOverlayPosition(null, { width: 300, height: 240 })
  assert.ok(narrow.x >= 0 && narrow.x + 152 <= 300)
  assert.ok(narrow.y >= 0 && narrow.y + 152 <= 240)
  assert.deepEqual(lib.clampOverlayPosition({ x: 5, y: 5 }, { width: 100, height: 100 }), { x: 0, y: 10 })
  assert.deepEqual(lib.clampOverlayPosition({ x: 200, y: 300 }, { width: 800, height: 600 }), { x: 200, y: 300 })
})

test('Chinese and English dictionaries have identical keys and placeholders', () => {
  const zhKeys = Object.keys(lib.DICTS.zh).sort()
  const enKeys = Object.keys(lib.DICTS.en).sort()
  assert.deepEqual(zhKeys, enKeys)
  const placeholders = value => [...value.matchAll(/\{(\w+)\}/g)].map(match => match[1]).sort()
  for (const key of zhKeys) {
    assert.ok(lib.DICTS.zh[key].length > 0, `empty zh value for ${key}`)
    assert.ok(lib.DICTS.en[key].length > 0, `empty en value for ${key}`)
    assert.deepEqual(placeholders(lib.DICTS.zh[key]), placeholders(lib.DICTS.en[key]), `placeholder mismatch in ${key}`)
  }
  for (const required of ['sidebar.label', 'page.title', 'overlay.petLabel', 'status.nap.desc', 'bubble.rename.0', 'log.wake']) {
    assert.ok(required in lib.DICTS.zh)
  }
})

test('plugin metadata and artwork exports are valid localized resources', () => {
  const pkg = JSON.parse(readFileSync(join(root, 'package.json'), 'utf8'))
  assert.equal(pkg.name, 'dsh-capybara-pet')
  assert.equal(pkg.dsh.bundle.patch, './cordis.patch.yml')
  assert.equal(pkg.exports['./client'], './client.js')
  assert.equal(pkg.exports['./icon'], './icon.svg')
  assert.equal(pkg.exports['./locale/*.json'], './locale/*.json')
  assert.equal(pkg.dsh.client.platform, 'web')
  for (const locale of ['zh', 'en']) {
    const meta = JSON.parse(readFileSync(join(root, 'locale', `${locale}.json`), 'utf8')).meta
    assert.ok(meta.title.length > 0)
    assert.ok(meta.description.length > 40)
    assert.equal(meta.detail, undefined)
  }
  const icon = readFileSync(join(root, 'icon.svg'), 'utf8')
  assert.match(icon, /^<svg xmlns="http:\/\/www.w3.org\/2000\/svg" width="36" height="36" viewBox="0 0 36 36">/)
  assert.ok(Buffer.byteLength(icon) < 256 * 1024)
  assert.doesNotMatch(icon, /<script|<style|<image|foreignObject|onload=/i)
  for (const file of ['index.js', 'client.js', 'cordis.patch.yml', 'icon.svg', 'LICENSE', 'README.md']) {
    assert.ok(pkg.files.includes(file), `${file} should be shipped`)
  }
})

test('styles are scoped, parse-balanced, and use only inspected DSH theme tokens', () => {
  const css = lib.STYLES
  assert.equal((css.match(/\{/g) || []).length, (css.match(/\}/g) || []).length, 'CSS braces should balance')
  assert.doesNotMatch(css, /@import|url\(\s*['"]?https?:/i)
  const allowed = new Set([
    'bg-base', 'bg-layer-1', 'bg-layer-2', 'bg-overlay', 'border-l1', 'border-l2', 'brand-primary',
    'label-primary', 'label-secondary', 'state-error-primary', 'state-idle-primary', 'state-success-primary', 'state-warn-primary',
  ])
  const used = new Set([...css.matchAll(/--dsw-alias-([a-z0-9-]+)/g)].map(match => match[1]))
  assert.ok(used.size > 0)
  for (const token of used) assert.ok(allowed.has(token), `unexpected theme token --dsw-alias-${token}`)
  const keyframes = new Set([...css.matchAll(/@keyframes\s+([a-z0-9-]+)/g)].map(match => match[1]))
  const referenced = new Set([...css.matchAll(/animation:\s*([a-z0-9-]+)/g)].map(match => match[1]).filter(name => name !== 'none'))
  for (const name of referenced) assert.ok(keyframes.has(name), `animation ${name} has no keyframes`)
  assert.match(css, /@container \(max-width: 820px\)/)
  assert.match(css, /prefers-reduced-motion: reduce/)
  assert.ok(css.includes('.capy-overlay:has(:focus-visible) .capy-overlay-dock'))
  assert.match(css, /\.capy-overlay-bubble\s*\{[^}]*transform:\s*translateX\(-50%\);/)
  assert.match(css, /\.capy-switch\s*\{[^}]*background:\s*var\(--dsw-alias-label-secondary\);/)
  assert.ok(css.includes('minmax(min(300px, 100%), 1fr)'))
  assert.ok(css.includes('.capy-hero-pet { --capy-size: clamp(204px, 42cqw, 272px); }'))
  assert.ok(css.includes('.capy-recall {'))
  assert.doesNotMatch(css, /\.capy-dock-btn\[data-tone="[^"]+"\]\s*\{[^}]*color:/, 'icon-only dock controls use the high-contrast label colour')
})

test('main page renders the full localized pet dashboard', () => {
  const { controller } = setup()
  const { MainPage } = componentsFor(controller, zh, 'zh')
  const html = render(MainPage)
  assert.match(html, /卡皮巴拉的小汤屋/)
  assert.match(html, /role="switch" aria-checked="true" aria-label="悬浮桌宠"/)
  assert.match(html, /role="status"/)
  assert.equal((html.match(/role="progressbar"/g) || []).length, 4)
  for (const text of ['摸摸头', '喂柚子', '泡温泉', '打个盹', '陪伴手账', '桌宠小屋', '记住名字', '回到初始位置', '柚子']) {
    assert.ok(html.includes(text), `main page should show ${text}`)
  }
  assert.match(html, /class="capy-visual capy-hero-pet"/)
  assert.match(html, /class="capy-art capy-art-svg"/)
  assert.match(html, /viewBox="0 0 240 240"/)
  assert.match(html, /M120 107V127\.5/, 'reference-based T-nose capybara philtrum is present')
  assert.match(html, /data-capybara-pet="panel"/)
  assert.match(html, /placeholder="柚子"/)
  assert.ok(html.indexOf('class="capy-actions"') < html.indexOf('class="capy-stats"'), 'primary actions come before stats in reading and tab order')
  assert.match(html, /disabled=""/, 'unchanged name and unmoved pet keep their buttons disabled')
  assert.doesNotMatch(html, />undefined<|>NaN<|\[object Object\]/)
})

test('settings panel offers sliders for move speed, interval and range', () => {
  const { controller } = setup()
  const { MainPage } = componentsFor(controller, zh, 'zh')
  let html = render(MainPage)
  assert.match(html, /data-capybara-pet="motion-settings"/)
  for (const label of ['桌面漫游', '移动速度', '移动间隔', '移动范围', '恢复默认']) {
    assert.ok(html.includes(label), `settings should show ${label}`)
  }
  for (const id of ['capy-move-speed', 'capy-move-interval', 'capy-move-range']) {
    assert.match(html, new RegExp(`id="${id}"[^>]*type="range"`), `${id} should be a range slider`)
  }
  assert.equal((html.match(/type="range"/g) || []).length, 4)
  // Defaults: slow, 30s, 30% of screen.
  assert.match(html, /id="capy-move-speed"[^>]*aria-valuetext="慢"/)
  assert.match(html, /id="capy-move-interval"[^>]*aria-valuetext="30 秒"/)
  assert.match(html, /id="capy-move-range"[^>]*aria-valuetext="屏幕的 30%"/)
  assert.match(html, /id="capy-move-speed"[^>]*value="0"/)
  assert.match(html, /id="capy-move-interval"[^>]*value="4"/)
  assert.match(html, /id="capy-move-range"[^>]*value="0"/)
  // Every discrete stop is labelled.
  for (const tick of ['慢', '中', '快', '1秒', '3秒', '5秒', '15秒', '30秒', '60秒', '180秒', '300秒', '30%', '50%', '100%']) {
    assert.ok(html.includes(`>${tick}</button>`), `slider tick ${tick} should be present`)
  }
  assert.match(html, /class="capy-motion-reset" disabled=""/, 'reset is disabled while already on defaults')
  // Active tick is highlighted for each slider.
  assert.match(html, /data-active="true"[^>]*aria-label="慢"/)
  assert.match(html, /data-active="true"[^>]*aria-label="30秒"/)
  assert.match(html, /data-active="true"[^>]*aria-label="30%"/)

  // The new short stops are selectable and map to their own slider positions.
  controller.setMotion({ interval: 1 })
  html = render(MainPage)
  assert.match(html, /id="capy-move-interval"[^>]*aria-valuetext="1 秒"[^>]*value="0"/)
  assert.match(html, /data-active="true"[^>]*aria-label="1秒"/)
  controller.setMotion({ interval: 3 })
  html = render(MainPage)
  assert.match(html, /id="capy-move-interval"[^>]*aria-valuetext="3 秒"[^>]*value="1"/)
  assert.match(html, /data-active="true"[^>]*aria-label="3秒"/)

  controller.setMotion({ speed: 'fast', interval: 180, range: 100 })
  html = render(MainPage)
  assert.match(html, /id="capy-move-speed"[^>]*aria-valuetext="快"[^>]*value="2"/)
  assert.match(html, /id="capy-move-interval"[^>]*aria-valuetext="180 秒"[^>]*value="6"/)
  assert.match(html, /id="capy-move-range"[^>]*aria-valuetext="屏幕的 100%"[^>]*value="2"/)
  assert.match(html, /id="capy-move-speed"[^>]*style="--capy-slider-progress:100%"/)
  assert.match(html, /id="capy-move-interval"[^>]*style="--capy-slider-progress:85\.71428571428571%"/)
  assert.doesNotMatch(html, /class="capy-motion-reset" disabled=""/)
  assert.match(html, /data-active="true"[^>]*aria-label="快"/)
  assert.match(html, /data-active="true"[^>]*aria-label="180秒"/)
  assert.match(html, /data-active="true"[^>]*aria-label="100%"/)
  assert.doesNotMatch(html, /undefined|NaN|\[object Object\]/)
})

test('roaming settings are localized in English', () => {
  const { controller } = setup()
  const { MainPage } = componentsFor(controller, en, 'en')
  const html = render(MainPage)
  for (const label of ['Desktop roaming', 'Move speed', 'Move interval', 'Move range', 'Reset to defaults', 'Move speed', 'Pet size', 'Small', 'Medium', 'Large', 'Extra large']) {
    assert.ok(html.includes(label), `English settings should show ${label}`)
  }
  assert.match(html, /id="capy-pet-size"[^>]*aria-label="Pet size"[^>]*aria-valuetext="Medium · 1×"/)
  assert.ok(html.includes('>Small</button>') && html.includes('>Medium</button>') && html.includes('>Large</button>') && html.includes('>Extra large</button>'))
  assert.ok(html.includes('Small 0.5×, Medium 1×, Large 1.5×, Extra large 2×'))
  controller.setSize('xlarge')
  const xlargeHtml = render(MainPage)
  assert.match(xlargeHtml, /id="capy-pet-size"[^>]*aria-valuetext="Extra large · 2×"/)
  assert.match(xlargeHtml, /data-active="true"[^>]*aria-label="Extra large"/)
  assert.match(html, /id="capy-move-speed"[^>]*aria-valuetext="Slow"/)
  assert.match(html, /id="capy-move-interval"[^>]*aria-valuetext="30 seconds"/)
  assert.match(html, /id="capy-move-range"[^>]*aria-valuetext="30% of screen"/)
  assert.ok(html.includes('>1s</button>') && html.includes('>3s</button>'))
  assert.ok(html.includes('>180s</button>'))
  assert.ok(html.includes('>100%</button>'))
  assert.doesNotMatch(html, /桌面漫游|移动速度/)
})

test('main page renders in English and follows locale copy', () => {
  const { controller } = setup()
  const { MainPage } = componentsFor(controller, en, 'en')
  const html = render(MainPage)
  for (const text of ['Capybara’s Little Onsen', 'Desktop pet', 'Head pats', 'Feed yuzu', 'Bath time', 'Take a nap', 'Companion journal', 'Pet nook', 'Save name', 'Reset position', 'Yuzu']) {
    assert.ok(html.includes(text), `English page should show ${text}`)
  }
  assert.doesNotMatch(html, /卡皮巴拉|摸摸头/)
})

test('overlay renders artwork, dock, and accessible controls at the default spot', () => {
  const { controller } = setup()
  const { Overlay } = componentsFor(controller, zh)
  const html = render(Overlay)
  assert.match(html, /data-capybara-pet="overlay"/)
  assert.match(html, /left:1094px;top:540px/)
  assert.match(html, /aria-label="摸摸柚子"/)
  assert.match(html, /aria-label="桌宠互动"/)
  for (const label of ['摸摸头', '喂柚子', '泡温泉', '打个盹', '隐藏桌宠']) {
    assert.ok(html.includes(`aria-label="${label}"`), `dock should have ${label}`)
  }
  assert.equal((html.match(/class="capy-dock-btn"/g) || []).length, 5)
  assert.ok(html.indexOf('class="capy-overlay-pet"') < html.indexOf('class="capy-overlay-dock"'), 'dock follows the pet button in DOM order for keyboard users')
  assert.match(html, /class="capy-visual"/)
  assert.match(html, /style="--capy-size:152px"/)
  assert.doesNotMatch(html, /class="capy-overlay-bubble"/)
  assert.doesNotMatch(html, /undefined|NaN/)
})

test('overlay disappears when hidden and returns with its welcome-back bubble', () => {
  const { controller } = setup()
  const { Overlay } = componentsFor(controller, zh)
  controller.setEnabled(false)
  assert.equal(render(Overlay), '')
  controller.setEnabled(true)
  const html = render(Overlay)
  assert.match(html, /class="capy-overlay-bubble"/)
  assert.match(html, /我回来啦！有没有想我呀～/)
  assert.match(html, /role="status"/)
})

test('the compact recall chip offers a localized way to bring the pet back', () => {
  const { controller } = setup()
  const zhView = componentsFor(controller, zh, 'zh')
  const enView = componentsFor(controller, en, 'en')
  const zhChip = render(zhView.RecallChip, { name: '柚子', onRestore() {} })
  assert.match(zhChip, /class="capy-recall"/)
  assert.match(zhChip, /data-capybara-pet="recall"/)
  assert.match(zhChip, /aria-label="桌宠已收起"/)
  assert.ok(zhChip.includes('柚子在小屋里等你'))
  assert.match(zhChip, /<button type="button" class="capy-recall-btn">/)
  assert.ok(zhChip.includes('请它出来'))
  assert.doesNotMatch(zhChip, /undefined|NaN/)
  const enChip = render(enView.RecallChip, { name: 'Yuzu', onRestore() {} })
  assert.ok(enChip.includes('Yuzu is cozy in the nook'))
  assert.ok(enChip.includes('Bring back'))
})

test('every interaction mode renders its dedicated artwork and feedback', () => {
  const { controller, clock } = setup()
  const { MainPage, Overlay } = componentsFor(controller, zh)
  const cases = [
    ['pet', 'happy', ['被摸得很开心', 'class="capy-overlay-bubble"']],
    ['feed', 'eating', ['正在享用柚子']],
    ['bath', 'bath', ['正在泡柚子浴']],
    ['nap', 'nap', ['capy-zzz', '正在做甜甜的梦', 'aria-pressed="true"', '叫醒它']],
  ]
  for (const [action, mode, needles] of cases) {
    controller[action]()
    assert.equal(controller.getSnapshot().mode, mode)
    const page = render(MainPage)
    const overlay = render(Overlay)
    assert.match(page, new RegExp(`data-mode="${mode}"`))
    assert.match(overlay, new RegExp(`data-mode="${mode}"`))
    for (const needle of needles) {
      assert.ok(page.includes(needle) || overlay.includes(needle), `${action} render should include ${needle}`)
    }
    clock.advance(15000)
    controller.tick()
    assert.equal(controller.getSnapshot().mode, 'idle')
  }
  controller.startDrag()
  const dragging = render(Overlay)
  assert.match(dragging, /data-mode="dragging"/)
  assert.match(dragging, /data-dragging="true"/)
  assert.match(dragging, /class="capy-overlay-bubble"/)
  controller.endDrag({ x: 500, y: 320 })
  const page = render(MainPage)
  assert.match(page, /data-mode="happy"/)
  assert.match(page, /稳稳落地/)
})

test('renamed and hungry/tired/dirty states show appropriate feedback', () => {
  const { controller, clock } = setup()
  const { MainPage, Overlay } = componentsFor(controller, zh)
  controller.setName('布丁')
  assert.match(render(MainPage), /布丁/)
  assert.match(render(MainPage), /以后我就叫布丁/)
  assert.match(render(Overlay), /aria-label="摸摸布丁"/)
  clock.advance(20 * 60 * 60 * 1000)
  controller.tick()
  clock.advance(6 * 60 * 60 * 1000)
  controller.tick()
  const state = controller.getSnapshot()
  assert.ok(state.fullness < 25)
  const html = render(MainPage)
  assert.match(html, /肚子有点咕咕叫/)
  assert.match(html, /也许一颗酸甜的小柚子/)
})

test('out-of-range log timestamps are rejected and can never crash a render', () => {
  const { controller } = setup()
  const { MainPage } = componentsFor(controller, zh)
  controller.state = {
    ...controller.getSnapshot(),
    logs: [{ kind: 'pet', at: 9e15 }, { kind: 'feed', at: -9e15 }, { kind: 'bath', at: Number.NaN }],
  }
  assert.doesNotThrow(() => render(MainPage))
  const sanitized = lib.sanitizeState({ logs: [{ kind: 'pet', at: 8.64e15 }, { kind: 'feed', at: -8.64e15 }, { kind: 'bath', at: 9e15 }] }, 1)
  assert.deepEqual(sanitized.logs.map(entry => entry.kind), ['pet', 'feed'])
})

test('artwork and small icons render standalone without invalid attributes', () => {
  for (const mode of ['idle', 'happy', 'eating', 'bath', 'nap', 'dragging']) {
    const svg = render(lib.CapybaraArt, { mode, idPrefix: `test-${mode}` })
    assert.match(svg, /^<div class="capy-art capy-art-svg" data-mode="[a-z]+"/)
    assert.match(svg, /<svg xmlns="http:\/\/www.w3.org\/2000\/svg" width="240" height="240" viewBox="0 0 240 240"/)
    assert.match(svg, /id="fur"/)
    assert.match(svg, /url\(#yuzu\)/)
    assert.match(svg, /stroke="#2b1b14"/)
    assert.doesNotMatch(svg, /undefined|NaN|Infinity/)
    const visual = render(lib.PetVisual, { mode, size: 120, idPrefix: 'v' })
    assert.match(visual, /--capy-size:120px/)
    if (mode === 'nap') assert.match(visual, /class="capy-zzz"/)
  }
  const backdrop = render(lib.StageBackdrop)
  assert.match(backdrop, /viewBox="0 0 560 460"/)
  assert.match(backdrop, /preserveAspectRatio="xMidYMid slice"/)
  for (const name of ['heart', 'citrus', 'droplet', 'moon', 'sun', 'eye', 'eyeOff', 'bolt', 'target', 'leaf', 'book', 'home', 'check']) {
    const icon = render(lib.CapyIcon, { name })
    assert.match(icon, /^<svg /, `${name} should render an svg`)
    assert.match(icon, /aria-hidden="true"/)
  }
  const panelIcon = render(lib.createComponents(setup().controller, zh, 'zh', { subscribe: () => () => {}, getSnapshot: () => false }).PanelIcon, { size: 20 })
  assert.match(panelIcon, /^<span class="capy-panel-icon"/)
  assert.match(panelIcon, /viewBox="0 0 36 36"/)
  assert.match(panelIcon, /M18 16\.05V19\.125/)
})

test('apply wires dictionaries and all three official slots, then cleans up', () => {
  const cleanups = []
  const registered = []
  const localeRegistered = []
  let localeSnapshot = { active: 'zh', revision: 1 }
  let effects = 0
  const ctx = {
    effect(fn, label) {
      effects += 1
      const dispose = fn()
      if (typeof dispose === 'function') cleanups.push({ label, dispose })
      return dispose
    },
    locale: {
      register(ns, dicts) {
        localeRegistered.push({ ns, keys: Object.keys(dicts) })
        return () => {}
      },
      bind(ns) {
        assert.equal(ns, lib.NS)
        return (key, params) => (localeSnapshot.active === 'en' ? en : zh)(key, params)
      },
      subscribe() { return () => {} },
      getSnapshot() { return localeSnapshot },
    },
    slots: {
      inject(name, callback) {
        assert.ok(['main', 'sidebar.panellist', 'shell.overlay'].includes(name))
        return callback()
      },
      register(options, component) {
        registered.push({ options, component })
        return () => { registered.splice(registered.indexOf(registered.find(entry => entry.options === options)), 1) }
      },
    },
  }
  plugin.apply(ctx)
  assert.equal(effects, 2)
  assert.deepEqual(localeRegistered, [{ ns: 'capybaraPet', keys: ['zh', 'en'] }])
  assert.equal(registered.length, 3)
  const main = registered.find(entry => entry.options.name === 'main')
  const icon = registered.find(entry => entry.options.name === 'sidebar.panellist')
  const overlay = registered.find(entry => entry.options.name === 'shell.overlay')
  assert.equal(main.options.key, 'capybara-pet')
  assert.equal(icon.options.id, 'capybara-pet')
  assert.equal(icon.options.order, 30)
  assert.equal(typeof icon.options.label, 'function')
  assert.equal(icon.options.label(), '卡皮巴拉')
  assert.equal(overlay.options.id, 'capybara-pet.overlay')
  assert.equal(typeof main.component, 'function')
  assert.equal(typeof icon.component, 'function')
  assert.equal(typeof overlay.component, 'function')
  const iconHtml = render(icon.component, { size: 18 })
  assert.match(iconHtml, /viewBox="0 0 36 36"/)
  assert.match(iconHtml, /aria-hidden="true"/)

  localeSnapshot = { active: 'en', revision: 2 }
  assert.equal(icon.options.label(), 'Capybara')
  for (const entry of cleanups.reverse()) entry.dispose()
  assert.equal(registered.length, 0, 'unloading removes every slot contribution')
})

test('apply pushes the saved size and roaming preferences to the desktop companion after the probe succeeds', async () => {
  const now = Date.now()
  const storage = new MemoryStorage()
  storage.setItem(lib.STORAGE_KEY, JSON.stringify({
    version: 1, name: '布丁', enabled: true, fullness: 80, energy: 80, clean: 80, bond: 20,
    position: null, motion: { speed: 'fast', interval: 60, range: 50 }, size: 'xlarge', lastTick: now,
    logs: [{ kind: 'welcome', at: now }],
  }))
  const calls = []
  const appended = []
  const previous = { window: globalThis.window, document: globalThis.document, fetch: globalThis.fetch }
  globalThis.window = { localStorage: storage }
  globalThis.document = {
    documentElement: { dataset: { platform: 'win32' } },
    querySelectorAll: () => [],
    createElement: () => ({ setAttribute() {}, remove() {}, textContent: '' }),
    head: { appendChild: element => appended.push(element) },
  }
  globalThis.fetch = async (route, init) => {
    assert.equal(route, '/dsh-capybara-pet/control')
    calls.push(JSON.parse(init.body))
    return { ok: true, json: async () => ({ ok: true }) }
  }
  const cleanups = []
  const registered = []
  try {
    plugin.apply({
      effect(fn) {
        const dispose = fn()
        if (typeof dispose === 'function') cleanups.push(dispose)
        return dispose
      },
      locale: {
        register: () => () => {},
        bind: () => zh,
        subscribe: () => () => {},
        getSnapshot: () => ({ active: 'zh', revision: 1 }),
      },
      slots: {
        inject: (name, callback) => callback(),
        register: options => { registered.push(options); return () => {} },
      },
    })
    for (let attempt = 0; attempt < 20 && !calls.some(call => call.cmd === 'config'); attempt += 1) {
      await new Promise(resolve => setTimeout(resolve, 0))
    }
    assert.equal(calls[0]?.cmd, 'ping')
    const configs = calls.filter(call => call.cmd === 'config')
    assert.equal(configs.length, 1, 'the saved preferences are pushed exactly once after connecting')
    assert.deepEqual(configs[0].motion, { speed: 'fast', interval: 60, range: 50 })
    assert.equal(configs[0].size, 'xlarge')
    assert.equal(registered.length, 3)
    assert.equal(appended.length, 1)
  } finally {
    for (const dispose of cleanups.reverse()) dispose()
    globalThis.window = previous.window
    globalThis.document = previous.document
    globalThis.fetch = previous.fetch
  }
})

function applyCtx() {
  const cleanups = []
  const registered = []
  return {
    cleanups,
    registered,
    ctx: {
      effect(fn) {
        const dispose = fn()
        if (typeof dispose === 'function') cleanups.push(dispose)
        return dispose
      },
      locale: {
        register: () => () => {},
        bind: () => zh,
        subscribe: () => () => {},
        getSnapshot: () => ({ active: 'zh', revision: 1 }),
      },
      slots: {
        inject: (name, callback) => callback(),
        register: options => { registered.push(options); return () => {} },
      },
    },
  }
}

function win32Document() {
  return {
    documentElement: { dataset: { platform: 'win32' } },
    querySelectorAll: () => [],
    createElement: () => ({ setAttribute() {}, remove() {}, textContent: '' }),
    head: { appendChild() {} },
  }
}

test('apply retries the desktop probe while the companion starts, then pushes the saved size once', async () => {
  const now = Date.now()
  const storage = new MemoryStorage()
  storage.setItem(lib.STORAGE_KEY, JSON.stringify({
    version: 1, name: '布丁', enabled: true, fullness: 80, energy: 80, clean: 80, bond: 20,
    position: null, motion: { speed: 'fast', interval: 60, range: 50 }, size: 'large', lastTick: now,
    logs: [{ kind: 'welcome', at: now }],
  }))
  const calls = []
  let probes = 0
  const previous = { window: globalThis.window, document: globalThis.document, fetch: globalThis.fetch }
  globalThis.window = { localStorage: storage }
  globalThis.document = win32Document()
  globalThis.fetch = async (route, init) => {
    assert.equal(route, '/dsh-capybara-pet/control')
    const body = JSON.parse(init.body)
    calls.push(body)
    if (body.cmd === 'ping') {
      probes += 1
      // The page is ready before the native window's socket is listening.
      return { ok: true, json: async () => ({ ok: probes >= 3 }) }
    }
    return { ok: true, json: async () => ({ ok: true }) }
  }
  const { ctx, cleanups } = applyCtx()
  try {
    plugin.apply(ctx)
    const deadline = Date.now() + 4000
    while (!calls.some(call => call.cmd === 'config') && Date.now() < deadline) {
      await new Promise(resolve => setTimeout(resolve, 20))
    }
    assert.equal(calls[0]?.cmd, 'ping')
    assert.ok(calls.filter(call => call.cmd === 'ping').length >= 3, 'failed probes are retried until the companion answers')
    const configs = calls.filter(call => call.cmd === 'config')
    assert.equal(configs.length, 1, 'the saved preferences are delivered once the window is ready')
    assert.deepEqual(configs[0].motion, { speed: 'fast', interval: 60, range: 50 })
    assert.equal(configs[0].size, 'large')
    const pingsAfterConnect = calls.filter(call => call.cmd === 'ping').length
    await new Promise(resolve => setTimeout(resolve, 350))
    assert.equal(calls.filter(call => call.cmd === 'config').length, 1, 'connecting does not duplicate the config push')
    assert.equal(calls.filter(call => call.cmd === 'ping').length, pingsAfterConnect, 'polling stops once the companion is connected')
  } finally {
    for (const dispose of cleanups.reverse()) dispose()
    globalThis.window = previous.window
    globalThis.document = previous.document
    globalThis.fetch = previous.fetch
  }
})

test('apply stops probing for the desktop companion when the plugin unmounts', async () => {
  const calls = []
  const previous = { window: globalThis.window, document: globalThis.document, fetch: globalThis.fetch }
  globalThis.window = { localStorage: new MemoryStorage() }
  globalThis.document = win32Document()
  globalThis.fetch = async (route, init) => {
    assert.equal(route, '/dsh-capybara-pet/control')
    calls.push(JSON.parse(init.body))
    return { ok: true, json: async () => ({ ok: false }) }
  }
  const { ctx, cleanups } = applyCtx()
  try {
    plugin.apply(ctx)
    await new Promise(resolve => setTimeout(resolve, 160))
    assert.ok(calls.length >= 2, 'the first retry runs while the companion is still starting')
    for (const dispose of cleanups.reverse()) dispose()
    const settled = calls.length
    await new Promise(resolve => setTimeout(resolve, 450))
    assert.equal(calls.length, settled, 'no probes or config pushes remain after unmount')
    assert.ok(calls.every(call => call.cmd === 'ping'), 'an unavailable companion is never sent config')
  } finally {
    globalThis.window = previous.window
    globalThis.document = previous.document
    globalThis.fetch = previous.fetch
  }
})
