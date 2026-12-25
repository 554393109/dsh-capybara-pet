/* Small hand-drawn line icons. They inherit currentColor and never load external assets. */
function CapyIcon({ name, size = 18, strokeWidth = 1.8, className }) {
  const base = {
    width: size,
    height: size,
    viewBox: '0 0 24 24',
    fill: 'none',
    stroke: 'currentColor',
    strokeWidth,
    strokeLinecap: 'round',
    strokeLinejoin: 'round',
    'aria-hidden': true,
    focusable: 'false',
    className: className ? `capy-icon ${className}` : 'capy-icon',
  }

  switch (name) {
    case 'heart':
      return h('svg', base,
        h('path', { d: 'M20.8 4.7a5.4 5.4 0 0 0-7.7 0L12 5.8l-1.1-1.1a5.4 5.4 0 0 0-7.7 7.7l1.1 1.1L12 21.2l7.8-7.7 1.1-1.1a5.4 5.4 0 0 0-.1-7.7Z' }))
    case 'citrus':
      return h('svg', base,
        h('circle', { cx: 12, cy: 13.2, r: 7.1 }),
        h('path', { d: 'M12 6.1V3.4' }),
        h('path', { d: 'M12.3 5.3c2.3-2.7 5.5-2 6.9-.7-1 2.5-4 3.1-6.9.7Z', fill: 'currentColor', fillOpacity: 0.16 }),
        h('circle', { cx: 9.5, cy: 12, r: 0.65, fill: 'currentColor', stroke: 'none' }),
        h('circle', { cx: 13.8, cy: 10.8, r: 0.65, fill: 'currentColor', stroke: 'none' }),
        h('circle', { cx: 14.3, cy: 15.2, r: 0.65, fill: 'currentColor', stroke: 'none' }),
        h('circle', { cx: 9.9, cy: 16.1, r: 0.55, fill: 'currentColor', stroke: 'none' }))
    case 'droplet':
      return h('svg', base,
        h('path', { d: 'M12 3.2C9.3 6.8 6.2 10.4 6.2 14.3a5.8 5.8 0 0 0 11.6 0C17.8 10.4 14.7 6.8 12 3.2Z' }),
        h('path', { d: 'M9.2 14.1a2.9 2.9 0 0 0 2.1 2.8', strokeOpacity: 0.55 }))
    case 'moon':
      return h('svg', base,
        h('path', { d: 'M20.9 13.1A8.7 8.7 0 0 1 10.9 3.2 8.7 8.7 0 1 0 20.9 13.1Z' }))
    case 'sun':
      return h('svg', base,
        h('circle', { cx: 12, cy: 12, r: 4.1 }),
        h('path', { d: 'M12 2.2v2.2M12 19.6v2.2M4.8 4.8l1.6 1.6M17.6 17.6l1.6 1.6M2.2 12h2.2M19.6 12h2.2M4.8 19.2l1.6-1.6M17.6 6.4l1.6-1.6' }))
    case 'eye':
      return h('svg', base,
        h('path', { d: 'M2.4 12S6.1 5.6 12 5.6 21.6 12 21.6 12 17.9 18.4 12 18.4 2.4 12 2.4 12Z' }),
        h('circle', { cx: 12, cy: 12, r: 3 }))
    case 'eyeOff':
      return h('svg', base,
        h('path', { d: 'M10.6 5.8c.46-.1.93-.2 1.4-.2 5.9 0 9.6 6.4 9.6 6.4a17.5 17.5 0 0 1-2.5 3.3M6.5 6.7C4 8.4 2.4 12 2.4 12s3.7 6.4 9.6 6.4c1.6 0 3.1-.4 4.4-1.1' }),
        h('path', { d: 'M9.9 9.9a3 3 0 0 0 4.2 4.2M3 3l18 18' }))
    case 'bolt':
      return h('svg', base,
        h('path', { d: 'M13.1 2.3 4.8 13.2h6.1l-1 8.5 9.3-12.1h-6.3l.2-7.3Z' }))
    case 'target':
      return h('svg', base,
        h('circle', { cx: 12, cy: 12, r: 5 }),
        h('circle', { cx: 12, cy: 12, r: 1.25, fill: 'currentColor', stroke: 'none' }),
        h('path', { d: 'M12 2.6v3.2M12 18.2v3.2M2.6 12h3.2M18.2 12h3.2' }))
    case 'leaf':
      return h('svg', base,
        h('path', { d: 'M4.4 19.6C4.4 10.5 9.4 4.8 19.6 4.4c.8 9.9-4.4 15.2-13.4 15.2' }),
        h('path', { d: 'M4.8 19.2c2.9-5.2 6.5-8.4 11.4-11.1' }))
    case 'book':
      return h('svg', base,
        h('path', { d: 'M3 5.5c3.2-1.2 6.2-.7 9 1.5 2.8-2.2 5.8-2.7 9-1.5v12.3c-3.2-1.2-6.2-.7-9 1.5-2.8-2.2-5.8-2.7-9-1.5V5.5Z' }),
        h('path', { d: 'M12 7v13.3' }))
    case 'home':
      return h('svg', base,
        h('path', { d: 'M3.5 10.6 12 3.8l8.5 6.8V20a1 1 0 0 1-1 1h-15a1 1 0 0 1-1-1v-9.4Z' }),
        h('path', { d: 'M9.3 21v-6.3h5.4V21' }))
    case 'check':
      return h('svg', base, h('path', { d: 'm5 12.5 4.6 4.5L19 7.5' }))
    default:
      return h('svg', base, h('circle', { cx: 12, cy: 12, r: 8 }))
  }
}

/** A small original yuzu mark used in the page header; artwork keeps its own warm palette. */
function YuzuMark({ size = 30 }) {
  return h('svg', {
    width: size, height: size, viewBox: '0 0 36 36', 'aria-hidden': true, focusable: 'false',
    style: { display: 'block' },
  },
  h('circle', { cx: 17.5, cy: 20.2, r: 12.1, fill: '#f6b649' }),
  h('path', { d: 'M9.3 18.1a9.3 9.3 0 0 1 6.1-7.8', fill: 'none', stroke: '#ffe4a1', strokeWidth: 2.3, strokeLinecap: 'round', opacity: 0.88 }),
  h('circle', { cx: 21.8, cy: 24.1, r: 0.7, fill: '#d88c2e', opacity: 0.7 }),
  h('circle', { cx: 24.4, cy: 20.3, r: 0.6, fill: '#d88c2e', opacity: 0.6 }),
  h('circle', { cx: 19.2, cy: 27.3, r: 0.5, fill: '#d88c2e', opacity: 0.55 }),
  h('path', { d: 'M17.8 8.4c1.5-2.1 4.2-2.1 5.6-.9', fill: 'none', stroke: '#805a3a', strokeWidth: 1.8, strokeLinecap: 'round' }),
  h('path', { d: 'M20.1 8.3C23.7 3.2 31.1 2.6 34.2 5.5c-2.2 4.8-8.6 6.5-14.1 2.8Z', fill: '#6d9b5b' }),
  h('path', { d: 'M22.2 8.1c3.2-1.2 6.6-1.9 10.2-1.9', fill: 'none', stroke: '#b1d292', strokeWidth: 1.25, strokeLinecap: 'round' }))
}
