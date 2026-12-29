import assert from 'node:assert/strict'
import { spawnSync } from 'node:child_process'
import { existsSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { dirname, join } from 'node:path'
import test from 'node:test'
import { fileURLToPath, pathToFileURL } from 'node:url'

const root = dirname(dirname(fileURLToPath(import.meta.url)))
const py = join(process.env.DSH_HOME || join(process.env.USERPROFILE || '', '.dsh'),
  'dsh-runtimes', 'dsh-primary-runtime', 'dependencies', 'python', 'python.exe')
const script = join(root, 'desktop', 'pet_window.py')
// Normalize checkout line endings so source assertions behave the same on Windows and Unix.
const readSource = path => readFileSync(path, 'utf8').replace(/\r\n/g, '\n')
const host = readSource(join(root, 'index.js'))
const client = readSource(join(root, 'client.js'))
const hostModule = await import(pathToFileURL(join(root, 'index.js')).href)

test('desktop companion script exists and is shipped in the bundle', () => {
  assert.ok(existsSync(script))
  const pkg = JSON.parse(readFileSync(join(root, 'package.json'), 'utf8'))
  assert.ok(pkg.files.includes('desktop/pet_window.py'))
  assert.ok(pkg.files.includes('assets/capybara.svg'))
  assert.ok(pkg.files.includes('assets/capybara.png'))
  const png = readFileSync(join(root, 'assets', 'capybara.png'))
  assert.equal(png.subarray(1, 4).toString(), 'PNG', 'shared capybara PNG must be a valid image')
})

test('cheeks are blended into opaque fur in the shared PNG asset', () => {
  // Regression: an earlier renderer pasted the translucent cheek colour over the head,
  // punching see-through holes in the cheeks. Alpha-compositing keeps them fully opaque.
  const renderer = readFileSync(join(root, 'scripts', 'render_svg_asset.py'), 'utf8')
  assert.match(renderer, /canvas\.alpha_composite\(paint\)/)
  assert.doesNotMatch(renderer, /canvas\.paste\(layer, \(0, 0\), mask\)/)
  assert.match(renderer, /interior pixel .* must be opaque/)
})

test('companion artwork renders every mode and clamps to the virtual desktop', () => {
  assert.ok(existsSync(py), `bundled Python missing: ${py}`)
  const result = spawnSync(py, [script, '--check'], { encoding: 'utf8', timeout: 30000 })
  assert.equal(result.status, 0, result.stderr || result.stdout)
  assert.match(result.stdout, /desktop pet artwork OK/)
})

test('desktop window is always-on-top, transparent, borderless, and walks on its own', () => {
  const source = readSource(script)
  assert.match(source, /BASE_ART = Image\.open\(os\.path\.join\(ASSET_DIR, "capybara\.png"\)\)/,
    'desktop pet renders the exact same SVG-derived asset as the main panel')
  assert.match(source, /overrideredirect\(True\)/)
  assert.match(source, /"-topmost", True/)
  assert.doesNotMatch(source, /attributes\("-transparentcolor"/, 'must not use color-key transparency (causes dark halos)')
  assert.match(source, /UpdateLayeredWindow/)
  assert.match(source, /to_premul_bgra/)
  assert.match(source, /WM_NCHITTEST/)
  assert.match(source, /WS_EX_TOOLWINDOW/)
  assert.match(source, /SM_XVIRTUALSCREEN/)
  assert.match(source, /EnumDisplayMonitors/, 'must enumerate real monitors instead of using only the virtual bounding box')
  assert.match(source, /GetMonitorInfoW/)
  assert.match(source, /rcWork/, 'the whole pet must stay inside monitor work areas, clear of the taskbar')
  assert.match(source, /def monitor_work_areas/)
  assert.match(source, /def clamp_position\(x, y, width=WINDOW_SIZE, height=WINDOW_SIZE, areas=None\)/)
  assert.match(source, /self\.x, self\.y = clamp_position\(x, y, self\.window_size, self\.window_size\)/,
    'every animation frame and external move must pass through the real-monitor clamp')
  assert.match(source, /def enable_dpi_awareness/)
  assert.match(source, /SetProcessDpiAwarenessContext\(ctypes\.c_void_p\(-4\)\)/, 'must request per-monitor-v2 physical pixels before creating Tk')
  assert.match(source, /enable_dpi_awareness\(\)\n        self\.root = tk\.Tk\(\)/)
  assert.match(source, /import queue/)
  assert.match(source, /self\._inbox = queue\.Queue\(\)/)
  assert.match(source, /def _command\(self, req\):/)
  assert.match(source, /def _drain_commands\(self\):/)
  assert.match(source, /def _handle_command\(self, req\):/)
  assert.match(source, /self\._inbox\.put\(\(req, done, box\)\)/, 'socket thread must only enqueue RPC commands')
  assert.doesNotMatch(source, /self\.root\.after\(0, lambda s=new_size: self\._set_size\(s\)\)/, 'resize must not race on the socket thread')
  assert.match(source, /self\.next_wander = time\.monotonic\(\) \+ self\.interval/, 'manual move/reset/resize restarts the roaming clock')
  assert.match(source, /def _start_wander/)
  assert.match(source, /self\.next_wander = time\.monotonic\(\) \+ self\.interval/, 'first wander waits for the configured interval')
  assert.match(source, /self\.next_wander = self\.mode_until \+ self\.interval/, 'subsequent wanders follow the configured interval')
  assert.match(source, /def _on_drag/)
  assert.match(source, /def _on_menu/)
})

test('Host half owns the companion lifecycle and an authenticated control route', () => {
  assert.match(host, /export function apply\(ctx\)/)
  assert.match(host, /const ROUTE = '\/dsh-capybara-pet\/control'/)
  assert.match(host, /ctx\.webServer\.register\(\{\s*kind: 'exact',\s*path: ROUTE/)
  assert.match(host, /windowsHide: true/)
  assert.match(host, /rpc\(port, \{ cmd: 'quit' \}/)
  assert.match(host, /SM_|win32/)
  assert.doesNotMatch(host, /dsh-pet|main-config\.jsonc/, 'must not read an unrelated app config')
})

test('desktop roaming preferences support speed, interval and range controls', () => {
  const source = readSource(script)
  assert.match(source, /SPEED_PROFILES = \{/)
  assert.match(source, /MOVE_INTERVALS = \(1, 3, 5, 15, 30, 60, 180, 300\)/)
  assert.match(source, /MOVE_RANGES = \(30, 50, 100\)/)
  assert.match(source, /def sanitize_motion/)
  assert.match(source, /def roam_region/)
  assert.match(source, /if cmd == "config":/)
  assert.match(source, /duration = motion_duration\(distance, self\.speed\)/)
  assert.match(source, /self\.next_wander = self\.mode_until \+ self\.interval/)
  assert.match(host, /'ping', 'config', 'pet'/, 'Host control route must forward config')
  assert.match(client, /const snapshot = controller\.getSnapshot\(\)/, 'saved settings are read from the current pet state on connect')
  assert.match(client, /desktop\.send\(\{ cmd: 'config', motion: snapshot\.motion, size: snapshot\.size \}\)/, 'saved roaming and size settings pushed on connect')
})

test('desktop companion implements four display sizes with bottom-centre anchored resizing', () => {
  const source = readSource(script)
  assert.match(source, /SIZE_OPTIONS = \("small", "medium", "large", "xlarge"\)/)
  assert.match(source, /SIZE_SCALES = \{"small": 0\.5, "medium": 1\.0, "large": 1\.5, "xlarge": 2\.0\}/)
  assert.match(source, /DEFAULT_SIZE = "medium"/)
  assert.match(source, /def sanitize_size\(value, fallback=DEFAULT_SIZE\)/)
  assert.match(source, /def pet_geometry\(size=DEFAULT_SIZE\)/)
  assert.match(source, /def _set_size\(self, size\)/)
  assert.match(source, /if "size" in req:/)
  assert.match(source, /self\._set_size\(new_size\)/)
  assert.match(source, /"size": self\.size, "windowSize": self\.window_size, "petSize": self\.pet_size/)
  assert.match(source, /art\.resize\(\(self\.pet_size, self\.pet_size\)/)
  assert.match(source, /frame = Image\.new\("RGBA", \(self\.window_size, self\.window_size\)/)
})

test('Client half routes interactions to the desktop window and keeps an in-page fallback', () => {
  assert.match(client, /CONTROL_ROUTE = '\/dsh-capybara-pet\/control'/)
  assert.match(client, /onAction: \(cmd, payload\) =>/)
  assert.match(client, /if \(desktopAvailable\) return null/)
  assert.match(client, /action\.wander/)
  assert.match(client, /'action\.wander': '去溜达'/)
  assert.match(client, /'panel\.desktopHint':/)
})

test('Host seeds the companion launch with the last cached size and roaming preferences', () => {
  const { mergeDesktopSettings, readDesktopSettings, writeDesktopSettings } = hostModule.__test
  const dir = mkdtempSync(join(tmpdir(), 'capybara-pet-host-'))
  const file = join(dir, 'nested', 'desktop-settings.json')
  try {
    assert.deepEqual(readDesktopSettings(file), {}, 'a missing cache leaves the companion on its defaults')
    assert.equal(writeDesktopSettings({}, file), true, 'writing creates the cache directory')
    assert.deepEqual(readDesktopSettings(file), {})

    // A size-only config from the slider must not erase cached roaming preferences.
    let settings = mergeDesktopSettings(readDesktopSettings(file), { cmd: 'config', size: 'xlarge' })
    assert.deepEqual(settings, { size: 'xlarge' })
    writeDesktopSettings(settings, file)
    settings = mergeDesktopSettings(readDesktopSettings(file), { motion: { speed: 'fast', interval: 60, range: 50 } })
    assert.deepEqual(settings, { size: 'xlarge', motion: { speed: 'fast', interval: 60, range: 50 } })
    writeDesktopSettings(settings, file)
    settings = mergeDesktopSettings(readDesktopSettings(file), { size: 'large' })
    assert.deepEqual(settings, { size: 'large', motion: { speed: 'fast', interval: 60, range: 50 } }, 'changing size keeps the saved roaming preferences')
    settings = mergeDesktopSettings(settings, { motion: { speed: 'medium' } })
    assert.deepEqual(settings, { size: 'large', motion: { speed: 'medium', interval: 60, range: 50 } }, 'partial motion patches keep the other cached values')
    settings = mergeDesktopSettings(settings, { motion: { interval: 1 } })
    assert.deepEqual(settings, { size: 'large', motion: { speed: 'medium', interval: 1, range: 50 } }, 'a one-second patch keeps the other cached values')
    settings = mergeDesktopSettings(settings, { motion: { interval: 3 } })
    assert.deepEqual(settings, { size: 'large', motion: { speed: 'medium', interval: 3, range: 50 } }, 'a three-second patch keeps the other cached values')
    settings = mergeDesktopSettings(settings, { size: 'giant', motion: { speed: 'turbo', interval: 7, range: -1 } })
    assert.deepEqual(settings, { size: 'large', motion: { speed: 'medium', interval: 3, range: 50 } }, 'invalid values never poison the cache')
    writeDesktopSettings(settings, file)
    assert.deepEqual(readDesktopSettings(file), settings)

    writeFileSync(file, '{ not json', 'utf8')
    assert.deepEqual(readDesktopSettings(file), {}, 'a corrupted cache falls back to defaults')
    writeFileSync(file, JSON.stringify({ size: 'tiny', motion: 'fast' }), 'utf8')
    assert.deepEqual(readDesktopSettings(file), {}, 'unknown cached values are dropped')
    writeFileSync(file, JSON.stringify({ size: 'small', motion: { speed: 'fast', interval: 7, range: 100 } }), 'utf8')
    assert.deepEqual(readDesktopSettings(file), { size: 'small', motion: { speed: 'fast', interval: 30, range: 100 } })
    for (const interval of [1, 3]) {
      writeFileSync(file, JSON.stringify({ motion: { interval } }), 'utf8')
      assert.deepEqual(readDesktopSettings(file), { motion: { speed: 'slow', interval, range: 30 } }, `cached ${interval}s interval survives a restart`)
    }
  } finally {
    rmSync(dir, { recursive: true, force: true })
  }

  assert.match(host, /let settings = readDesktopSettings\(\)/, 'Host loads the cache before launching')
  assert.match(host, /const payload = JSON\.stringify\(\{ position: null, locale: 'zh', enabled: true, \.\.\.settings \}\)/,
    'the launch payload already contains the last size for the first rendered frame')
  assert.match(host, /if \(cmd === 'config' && !disposed\) \{/)
  assert.match(host, /writeDesktopSettings\(settings\)/, 'config commands from the page refresh the cache')
})
