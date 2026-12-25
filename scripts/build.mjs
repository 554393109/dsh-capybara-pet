/**
 * Bundle the readable source fragments in src/ into the single browser file
 * DSH loads for a client plugin. No external dependencies or minifier needed.
 */
import { readFileSync, writeFileSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'

const root = dirname(dirname(fileURLToPath(import.meta.url)))
const parts = ['copy.js', 'controller.js', 'icons.js', 'art.js', 'ui.js', 'styles.js', 'apply.js']

const header = [
  '/*',
  ' * dsh-capybara-pet — generated from src/ by scripts/build.mjs.',
  ' * A cozy, local-only capybara companion for the DeepSeek Harness Web GUI.',
  ' */',
  'window.__ModuleLoader__.load({',
  "  id: 'dsh-capybara-pet',",
  '  factory(require) {',
  "    const React = require('react');",
  '    const h = React.createElement;',
  '',
].join('\n')

const footer = [
  '',
  '    return {',
  "      inject: ['slots', 'locale'],",
  '      apply,',
  '      __test: {',
  '        STORAGE_KEY, NS, DICTS, PetController, createDefaultState, sanitizeState, sanitizeMotion,',
  '        MOVE_SPEED_OPTIONS, MOVE_INTERVAL_OPTIONS, MOVE_RANGE_OPTIONS, DEFAULT_MOTION,',
  '        SIZE_OPTIONS, SIZE_SCALES, DEFAULT_SIZE, sanitizeSize,',
  '        deriveStatus, deriveLevel, normalizeName, clampOverlayPosition, resolveOverlayPosition,',
  '        CapyIcon, CapybaraArt, PetVisual, StageBackdrop, createComponents, STYLES,',
  '      },',
  '    };',
  '  },',
  '});',
  '',
].join('\n')

const body = parts
  .map(name => readFileSync(join(root, 'src', name), 'utf8').replace(/\r\n/g, '\n').trimEnd())
  .join('\n\n')

const assets = [
  `const CAPYBARA_SVG = ${JSON.stringify(readFileSync(join(root, 'assets', 'capybara.svg'), 'utf8').replace(/\r\n/g, '\n'))};`,
  `const CAPYBARA_ICON_SVG = ${JSON.stringify(readFileSync(join(root, 'icon.svg'), 'utf8').replace(/\r\n/g, '\n'))};`,
].join('\n')

const output = `${header}${assets}\n\n${body}${footer}`
writeFileSync(join(root, 'client.js'), output, 'utf8')
console.log(`Built client.js (${Buffer.byteLength(output)} bytes)`)
