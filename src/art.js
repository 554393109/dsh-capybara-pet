/*
 * Original Q-version capybara artwork based on the reference images in 参考/ and 参考2/.
 * assets/capybara.svg is embedded into client.js at build time and shared by
 * the main onsen stage and the in-page fallback companion.
 */
function CapybaraArt({ mode = 'idle', idPrefix = 'capy' }) {
  return h('div', {
    className: 'capy-art capy-art-svg',
    'data-mode': mode,
    'data-art-id': idPrefix,
    'aria-hidden': true,
    dangerouslySetInnerHTML: { __html: CAPYBARA_SVG },
  })
}

/** Artwork plus the small decorative layers that are easier as HTML (floating Zzz). */
function PetVisual({ mode = 'idle', size, idPrefix = 'capy', className }) {
  const style = typeof size === 'number' ? { '--capy-size': `${size}px` } : undefined
  const classes = className ? `capy-visual ${className}` : 'capy-visual'
  return h('div', { className: classes, style, 'data-mode': mode, 'aria-hidden': true },
    h(CapybaraArt, { mode, idPrefix }),
    mode === 'nap'
      ? h('span', { className: 'capy-zzz' }, h('span', null, 'z'), h('span', null, 'Z'), h('span', null, 'Z'))
      : null)
}

/** Warm onsen-garden backdrop for the main panel. Fixed palette belongs to the illustration. */
function StageBackdrop() {
  const leaf = 'M0 0C10-12 28-10 34 0C22 11 8 10 0 0Z'
  return h('svg', {
    xmlns: 'http://www.w3.org/2000/svg',
    viewBox: '0 0 560 460',
    preserveAspectRatio: 'xMidYMid slice',
    className: 'capy-stage-backdrop',
    'aria-hidden': true,
    focusable: 'false',
  },
  h('circle', { cx: 418, cy: 96, r: 108, fill: '#fff0c8', opacity: 0.34 }),
  h('circle', { cx: 418, cy: 96, r: 76, fill: '#ffe2a1', opacity: 0.56 }),
  h('g', { fill: '#fffaf0', opacity: 0.58 },
    h('ellipse', { cx: 94, cy: 102, rx: 58, ry: 17 }),
    h('ellipse', { cx: 124, cy: 92, rx: 35, ry: 21 }),
    h('ellipse', { cx: 67, cy: 96, rx: 28, ry: 15 }),
    h('ellipse', { cx: 322, cy: 72, rx: 38, ry: 11, opacity: 0.72 }),
    h('ellipse', { cx: 344, cy: 66, rx: 23, ry: 13, opacity: 0.72 })),
  h('path', { d: 'M-30 338C80 282 176 304 268 328C362 306 458 264 590 314L590 480L-30 480Z', fill: '#cfdcb6', opacity: 0.72 }),
  h('path', { d: 'M-30 382C72 332 164 350 258 374C358 348 458 326 590 368L590 480L-30 480Z', fill: '#b4cda2', opacity: 0.76 }),
  h('path', { d: 'M-30 410C120 374 230 398 330 406C418 394 500 380 590 396L590 480L-30 480Z', fill: '#9dbb90', opacity: 0.62 }),
  h('ellipse', { cx: 280, cy: 423, rx: 228, ry: 35, fill: '#f6e2c2', opacity: 0.9 }),
  h('ellipse', { cx: 280, cy: 423, rx: 157, ry: 22, fill: '#efd4aa', opacity: 0.58 }),
  h('g', { fill: '#fff8e8', opacity: 0.88 },
    h('circle', { cx: 78, cy: 397, r: 3.3 }), h('circle', { cx: 113, cy: 414, r: 2.5 }),
    h('circle', { cx: 463, cy: 398, r: 3.1 }), h('circle', { cx: 493, cy: 413, r: 2.4 }),
    h('circle', { cx: 432, cy: 420, r: 2.2 }), h('circle', { cx: 143, cy: 402, r: 2.1 })),
  h('g', { fill: '#f4c561', opacity: 0.8 },
    h('circle', { cx: 78, cy: 397, r: 1.15 }), h('circle', { cx: 463, cy: 398, r: 1.1 }),
    h('circle', { cx: 113, cy: 414, r: 0.9 }), h('circle', { cx: 493, cy: 413, r: 0.9 })),
  h('g', { fill: '#86a871', opacity: 0.6 },
    h('path', { d: leaf, transform: 'translate(35 340) rotate(-24) scale(1.08)' }),
    h('path', { d: leaf, transform: 'translate(66 357) rotate(15) scale(.7)', opacity: 0.72 }),
    h('path', { d: leaf, transform: 'translate(497 326) rotate(148) scale(1.16)' }),
    h('path', { d: leaf, transform: 'translate(475 346) rotate(205) scale(.7)', opacity: 0.72 }),
    h('path', { d: leaf, transform: 'translate(46 404) rotate(-8) scale(.52)', opacity: 0.6 }),
    h('path', { d: leaf, transform: 'translate(507 391) rotate(171) scale(.52)', opacity: 0.6 })),
  h('g', { fill: '#fff5cf', opacity: 0.82 },
    h('circle', { cx: 90, cy: 184, r: 3 }),
    h('circle', { cx: 483, cy: 187, r: 2.5 }),
    h('circle', { cx: 505, cy: 214, r: 1.7 }),
    h('circle', { cx: 211, cy: 92, r: 1.8 }),
    h('circle', { cx: 392, cy: 222, r: 1.6 })))
}
