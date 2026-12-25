/*
 * React views for the three DSH slots:
 *   sidebar.panellist -> a small capybara entry
 *   main              -> the yuzu onsen companion page
 *   shell.overlay     -> the draggable floating pet
 */
const TONE_VAR = {
  warn: 'var(--dsw-alias-state-warn-primary)',
  brand: 'var(--dsw-alias-brand-primary)',
  success: 'var(--dsw-alias-state-success-primary)',
  error: 'var(--dsw-alias-state-error-primary)',
  muted: 'var(--dsw-alias-label-secondary)',
}

const LOG_META = {
  welcome: { icon: 'leaf', tone: 'success' },
  pet: { icon: 'heart', tone: 'error' },
  feed: { icon: 'citrus', tone: 'warn' },
  bath: { icon: 'droplet', tone: 'success' },
  nap: { icon: 'moon', tone: 'brand' },
  wake: { icon: 'sun', tone: 'brand' },
}

function statusTone(status) {
  switch (status) {
    case 'bath':
    case 'nap':
    case 'tired':
      return 'brand'
    case 'eating':
    case 'hungry':
    case 'dirty':
    case 'dragging':
      return 'warn'
    default:
      return 'success'
  }
}

function formatLogTime(at, activeLocale) {
  try {
    const locale = typeof activeLocale === 'string' && activeLocale.length > 0
      ? (activeLocale === 'zh' ? 'zh-CN' : activeLocale)
      : 'en'
    return new Intl.DateTimeFormat(locale, { hour: '2-digit', minute: '2-digit', hourCycle: 'h23' }).format(new Date(at))
  } catch {
    return ''
  }
}

/** Safe for persisted logs: never let an invalid or out-of-range timestamp break the panel render. */
function isoTime(at) {
  try {
    const date = new Date(at)
    return Number.isNaN(date.getTime()) ? '' : date.toISOString()
  } catch {
    return ''
  }
}

/**
 * A null name parameter means "use the default name in the currently active language".
 * Resolving it at render time keeps a rename bubble bilingual even if DSH switches language mid-bubble.
 */
function messageParams(params, defaultName) {
  if (params !== null && typeof params === 'object' && params.name === null) return { ...params, name: defaultName }
  return params || {}
}

function readViewport() {
  if (typeof window === 'undefined') return { width: 1280, height: 800 }
  return {
    width: Number.isFinite(window.innerWidth) && window.innerWidth > 0 ? window.innerWidth : 1280,
    height: Number.isFinite(window.innerHeight) && window.innerHeight > 0 ? window.innerHeight : 800,
  }
}

function createComponents(controller, t, localeStore, desktopStore) {
  function useLocaleSnapshot() {
    return React.useSyncExternalStore(localeStore.subscribe, localeStore.getSnapshot, localeStore.getSnapshot)
  }

  function usePetState() {
    return React.useSyncExternalStore(controller.subscribe, controller.getSnapshot, controller.getSnapshot)
  }

  function useDesktopAvailable() {
    if (desktopStore === undefined) return false
    return React.useSyncExternalStore(desktopStore.subscribe, desktopStore.getSnapshot, desktopStore.getSnapshot)
  }

  function ActionButton({ label, icon, tone, onClick, primary = false, pressed, disabled = false }) {
    const props = {
      type: 'button',
      className: primary ? 'capy-action capy-action-primary' : 'capy-action',
      onClick,
      disabled,
    }
    if (typeof pressed === 'boolean') props['aria-pressed'] = pressed
    return h('button', props,
      h('span', { className: 'capy-action-icon', style: { color: TONE_VAR[tone] || TONE_VAR.brand }, 'aria-hidden': true },
        h(CapyIcon, { name: icon, size: 19 })),
      h('span', { className: 'capy-action-label' }, label))
  }

  function DockButton({ kind, icon, tone, label, onClick, pressed }) {
    const props = {
      type: 'button',
      className: 'capy-dock-btn',
      'data-kind': kind,
      'data-tone': tone,
      'aria-label': label,
      title: label,
      onClick,
    }
    if (typeof pressed === 'boolean') props['aria-pressed'] = pressed
    return h('button', props, h(CapyIcon, { name: icon, size: 17 }))
  }

  /** A discrete, snap-to-step range slider with clickable tick labels. */
  function MotionSlider({ id, label, value, max, valueText, ticks, onChange }) {
    const progress = max > 0 ? `${Math.max(0, Math.min(1, value / max)) * 100}%` : '0%'
    return h('div', { className: 'capy-slider-row' },
      h('div', { className: 'capy-slider-head' },
        h('label', { className: 'capy-slider-label', htmlFor: id }, label),
        h('span', { className: 'capy-slider-value', 'data-slider-value': id }, valueText)),
      h('input', {
        id,
        className: 'capy-slider',
        type: 'range',
        min: 0,
        max,
        step: 1,
        value,
        'aria-label': label,
        'aria-valuetext': valueText,
        style: { '--capy-slider-progress': progress },
        onChange: event => onChange(Number(event.target.value)),
      }),
      h('div', { className: 'capy-slider-ticks' },
        ...ticks.map((tick, index) => h('button', {
          key: `${id}-${index}`,
          type: 'button',
          tabIndex: -1,
          className: 'capy-slider-tick',
          'data-active': index === value ? 'true' : 'false',
          'aria-label': tick,
          onClick: () => onChange(index),
        }, tick))))
  }

  function MainPage() {
    const localeSnapshot = useLocaleSnapshot()
    const state = usePetState()
    const desktopAvailable = useDesktopAvailable()
    const [nameDraft, setNameDraft] = React.useState(state.name)
    React.useEffect(() => { setNameDraft(state.name) }, [state.name])

    const defaultName = t('pet.defaultName')
    const displayName = state.name || defaultName
    const status = deriveStatus(state)
    const statusText = t(`status.${status}`)
    const statusDesc = t(`status.${status}.desc`)
    const levelLabel = t(`level.${deriveLevel(state.bond)}`)
    const message = state.messageKey ? t(state.messageKey, messageParams(state.messageParams, defaultName)) : null
    const normalizedDraft = normalizeName(nameDraft)
    const nameChanged = normalizedDraft !== state.name
    const activeLocale = localeSnapshot?.active
    const motion = sanitizeMotion(state.motion, DEFAULT_MOTION)
    const speedIndex = Math.max(0, MOVE_SPEED_OPTIONS.indexOf(motion.speed))
    const intervalIndex = Math.max(0, MOVE_INTERVAL_OPTIONS.indexOf(motion.interval))
    const rangeIndex = Math.max(0, MOVE_RANGE_OPTIONS.indexOf(motion.range))
    const motionIsDefault = motion.speed === DEFAULT_MOTION.speed && motion.interval === DEFAULT_MOTION.interval && motion.range === DEFAULT_MOTION.range
    const size = sanitizeSize(state.size, DEFAULT_SIZE)
    const sizeIndex = Math.max(0, SIZE_OPTIONS.indexOf(size))
    const sizeTicks = SIZE_OPTIONS.map(key => t(`settings.size.${key}`))
    const sizeValueText = t('settings.sizeValue', { size: t(`settings.size.${size}`), scale: SIZE_SCALES[size] })
    const speedTicks = MOVE_SPEED_OPTIONS.map(key => t(`settings.speed.${key}`))
    const intervalTicks = MOVE_INTERVAL_OPTIONS.map(seconds => t('settings.intervalTick', { value: seconds }))
    const rangeTicks = MOVE_RANGE_OPTIONS.map(percent => `${percent}%`)

    const stats = [
      { id: 'fullness', icon: 'citrus', tone: TONE_VAR.warn, label: t('stats.fullness'), value: Math.round(clamp(state.fullness)) },
      { id: 'energy', icon: 'bolt', tone: TONE_VAR.brand, label: t('stats.energy'), value: Math.round(clamp(state.energy)) },
      { id: 'clean', icon: 'droplet', tone: TONE_VAR.success, label: t('stats.clean'), value: Math.round(clamp(state.clean)) },
      { id: 'bond', icon: 'heart', tone: TONE_VAR.error, label: t('stats.bond'), value: Math.round(clamp(state.bond)) },
    ]

    const onSubmitName = (event) => {
      event.preventDefault()
      if (!nameChanged) return
      controller.setName(nameDraft)
    }

    const onNameChange = (event) => {
      setNameDraft(Array.from(event.target.value).slice(0, 12).join(''))
    }

    return h('div', { className: 'capy-page', 'data-capybara-pet': 'panel' },
      h('div', { className: 'capy-container' },
        h('header', { className: 'capy-header' },
          h('div', { className: 'capy-brand' },
            h('div', { className: 'capy-brand-mark', 'aria-hidden': true }, h(YuzuMark, { size: 30 })),
            h('div', { className: 'capy-brand-copy' },
              h('span', { className: 'capy-eyebrow' }, t('page.eyebrow')),
              h('h1', { className: 'capy-title' }, t('page.title')),
              h('p', { className: 'capy-subtitle' }, t('page.subtitle')))),
          h('div', { className: 'capy-header-actions' },
            h('div', { className: 'capy-status', 'data-tone': statusTone(status), role: 'status', 'aria-live': 'polite', 'aria-atomic': true },
              h('span', { className: 'capy-status-dot', 'aria-hidden': true }),
              h('span', null, statusText)),
            h('button', {
              type: 'button',
              className: 'capy-toggle',
              role: 'switch',
              'aria-checked': state.enabled,
              'aria-label': t('toggle.label'),
              onClick: () => controller.setEnabled(!state.enabled),
            },
            h('span', { className: 'capy-toggle-icon', 'aria-hidden': true }, h(CapyIcon, { name: state.enabled ? 'eye' : 'eyeOff', size: 16 })),
            h('span', { className: 'capy-toggle-text' }, t('toggle.label')),
            h('span', { className: 'capy-switch', 'aria-hidden': true }, h('span', { className: 'capy-switch-thumb' }))))),
        h('section', { className: 'capy-hero' },
          h('div', { className: 'capy-stage', 'data-mode': state.mode },
            h(StageBackdrop),
            message
              ? h('div', { className: 'capy-stage-bubble', key: `${state.messageKey}-${state.messageUntil}` }, message)
              : h('div', { className: 'capy-stage-tag' },
                h(CapyIcon, { name: 'sun', size: 13, strokeWidth: 2 }),
                h('span', null, t('stage.tag'))),
            h(PetVisual, { mode: state.mode, idPrefix: 'hero', className: 'capy-hero-pet' })),
          h('aside', { className: 'capy-aside' },
            h('div', { className: 'capy-aside-kicker' },
              h(CapyIcon, { name: 'leaf', size: 13 }),
              h('span', null, t('pet.kicker'))),
            h('h2', { className: 'capy-pet-name' },
              h('span', null, displayName),
              h('span', { className: 'capy-level' }, levelLabel)),
            h('p', { className: 'capy-mood' }, statusDesc),
            h('div', { className: 'capy-actions' },
              h(ActionButton, { label: t('action.pet'), icon: 'heart', tone: 'error', primary: true, onClick: () => controller.pet() }),
              h(ActionButton, { label: t('action.feed'), icon: 'citrus', tone: 'warn', onClick: () => controller.feed() }),
              h(ActionButton, { label: t('action.bath'), icon: 'droplet', tone: 'success', onClick: () => controller.bath() }),
              h(ActionButton, {
                label: state.mode === 'nap' ? t('action.wake') : t('action.nap'),
                icon: state.mode === 'nap' ? 'sun' : 'moon',
                tone: 'brand',
                pressed: state.mode === 'nap',
                onClick: () => controller.nap(),
              }),
              ...(desktopAvailable
                ? [h(ActionButton, { label: t('action.wander'), icon: 'leaf', tone: 'success', onClick: () => controller.wander() })]
                : [])),
            h('div', { className: 'capy-stats' },
              ...stats.map(stat => h('div', { className: 'capy-stat', key: stat.id },
                h('div', { className: 'capy-stat-head' },
                  h('span', { className: 'capy-stat-icon', style: { color: stat.tone }, 'aria-hidden': true }, h(CapyIcon, { name: stat.icon, size: 14, strokeWidth: 2 })),
                  h('span', { className: 'capy-stat-label' }, stat.label),
                  h('span', { className: 'capy-stat-value' }, String(stat.value))),
                h('div', {
                  className: 'capy-stat-track',
                  role: 'progressbar',
                  'aria-label': stat.label,
                  'aria-valuemin': 0,
                  'aria-valuemax': 100,
                  'aria-valuenow': stat.value,
                  'aria-valuetext': t('stats.aria', { label: stat.label, value: stat.value }),
                }, h('div', { className: 'capy-stat-fill', style: { width: `${stat.value}%`, background: stat.tone } }))))),
            h('p', { className: 'capy-aside-hint' },
              h(CapyIcon, { name: 'leaf', size: 14 }),
              h('span', null, t(desktopAvailable ? 'panel.desktopHint' : 'panel.hint'))))),
        h('section', { className: 'capy-lower' },
          h('article', { className: 'capy-card capy-journal-card' },
            h('div', { className: 'capy-card-head' },
              h('span', { className: 'capy-card-icon', 'aria-hidden': true }, h(CapyIcon, { name: 'book', size: 18 })),
              h('div', null,
                h('h2', { className: 'capy-card-title' }, t('journal.title')),
                h('p', { className: 'capy-card-subtitle' }, t('journal.subtitle', { name: displayName })))),
            h('ul', { className: 'capy-journal' },
              ...state.logs.map((entry, index) => {
                const meta = LOG_META[entry.kind] || LOG_META.welcome
                return h('li', { className: 'capy-log', key: `${entry.kind}-${entry.at}-${index}` },
                  h('span', { className: 'capy-log-icon', style: { color: TONE_VAR[meta.tone] }, 'aria-hidden': true },
                    h(CapyIcon, { name: meta.icon, size: 15 })),
                  h('span', { className: 'capy-log-text' }, t(`log.${entry.kind}`)),
                  h('time', { className: 'capy-log-time', dateTime: isoTime(entry.at) }, formatLogTime(entry.at, activeLocale)))
              }))),
          h('article', { className: 'capy-card capy-settings-card' },
            h('div', { className: 'capy-card-head' },
              h('span', { className: 'capy-card-icon capy-card-icon-warm', 'aria-hidden': true }, h(CapyIcon, { name: 'home', size: 18 })),
              h('div', null,
                h('h2', { className: 'capy-card-title' }, t('settings.title')),
                h('p', { className: 'capy-card-subtitle' }, t('settings.subtitle')))),
            h('form', { className: 'capy-name-form', onSubmit: onSubmitName },
              h('label', { className: 'capy-label', htmlFor: 'capy-pet-name' }, t('settings.nameLabel')),
              h('div', { className: 'capy-name-row' },
                h('input', {
                  id: 'capy-pet-name',
                  className: 'capy-input',
                  type: 'text',
                  value: nameDraft,
                  placeholder: defaultName,
                  autoComplete: 'off',
                  spellCheck: false,
                  maxLength: 24,
                  'aria-describedby': 'capy-pet-name-hint',
                  onChange: onNameChange,
                }),
                h('button', { type: 'submit', className: 'capy-btn', disabled: !nameChanged },
                  h(CapyIcon, { name: 'check', size: 15 }),
                  h('span', null, t('settings.save')))),
              h('p', { id: 'capy-pet-name-hint', className: 'capy-hint' }, t('settings.nameHint', { defaultName }))),
            h('div', { className: 'capy-divider', 'aria-hidden': true }),
            h('div', { className: 'capy-location-row' },
              h('div', { className: 'capy-location-copy' },
                h('div', { className: 'capy-label' }, t('settings.locationTitle')),
                h('p', { className: 'capy-hint' }, t('settings.locationDesc'))),
              h('button', { type: 'button', className: 'capy-btn capy-btn-neutral', disabled: state.position === null, onClick: () => controller.resetPosition() },
                h(CapyIcon, { name: 'target', size: 15 }),
                h('span', null, t('action.reset')))),
            h('div', { className: 'capy-divider', 'aria-hidden': true }),
            h('div', { className: 'capy-size', 'data-capybara-pet': 'size-settings' },
              h(MotionSlider, {
                id: 'capy-pet-size',
                label: t('settings.sizeLabel'),
                value: sizeIndex,
                max: SIZE_OPTIONS.length - 1,
                valueText: sizeValueText,
                ticks: sizeTicks,
                onChange: index => controller.setSize(SIZE_OPTIONS[index]),
              }),
              h('p', { className: 'capy-hint' }, t('settings.sizeHint'))),
            h('div', { className: 'capy-divider', 'aria-hidden': true }),
            h('div', { className: 'capy-motion', 'data-capybara-pet': 'motion-settings' },
              h('div', { className: 'capy-motion-head' },
                h('div', { className: 'capy-motion-title' },
                  h('span', { className: 'capy-label' }, t('settings.motionTitle')),
                  h('p', { className: 'capy-hint' }, t('settings.motionHint'))),
                h('button', {
                  type: 'button',
                  className: 'capy-motion-reset',
                  disabled: motionIsDefault,
                  onClick: () => controller.setMotion({ ...DEFAULT_MOTION }),
                }, t('settings.motionReset'))),
              h(MotionSlider, {
                id: 'capy-move-speed',
                label: t('settings.speedLabel'),
                value: speedIndex,
                max: MOVE_SPEED_OPTIONS.length - 1,
                valueText: t(`settings.speed.${motion.speed}`),
                ticks: speedTicks,
                onChange: index => controller.setMotion({ speed: MOVE_SPEED_OPTIONS[index] }),
              }),
              h(MotionSlider, {
                id: 'capy-move-interval',
                label: t('settings.intervalLabel'),
                value: intervalIndex,
                max: MOVE_INTERVAL_OPTIONS.length - 1,
                valueText: t('settings.intervalValue', { value: motion.interval }),
                ticks: intervalTicks,
                onChange: index => controller.setMotion({ interval: MOVE_INTERVAL_OPTIONS[index] }),
              }),
              h(MotionSlider, {
                id: 'capy-move-range',
                label: t('settings.rangeLabel'),
                value: rangeIndex,
                max: MOVE_RANGE_OPTIONS.length - 1,
                valueText: t('settings.rangeValue', { value: motion.range }),
                ticks: rangeTicks,
                onChange: index => controller.setMotion({ range: MOVE_RANGE_OPTIONS[index] }),
              }),
              h('p', { className: 'capy-hint' }, t('settings.rangeHint'))),
            h('div', { className: 'capy-visibility-note', 'data-on': state.enabled },
              h('span', { className: 'capy-presence-dot', 'aria-hidden': true }),
              h('span', null, t(state.enabled ? 'settings.visibleOn' : 'settings.visibleOff'))))),
        h('footer', { className: 'capy-footer' },
          h(CapyIcon, { name: 'leaf', size: 13 }),
          h('span', null, t('footer.note')))))
  }

  function RecallChip({ name, buttonRef, onRestore }) {
    return h('div', {
      className: 'capy-recall',
      'data-capybara-pet': 'recall',
      role: 'group',
      'aria-label': t('recall.label'),
    },
    h('span', { className: 'capy-recall-mark', 'aria-hidden': true }, h(YuzuMark, { size: 22 })),
    h('span', { className: 'capy-recall-text' }, t('recall.message', { name })),
    h('button', {
      type: 'button',
      ref: buttonRef,
      className: 'capy-recall-btn',
      onClick: onRestore,
    },
    h(CapyIcon, { name: 'eye', size: 15 }),
    h('span', null, t('recall.restore'))))
  }

  function Overlay() {
    const desktopAvailable = useDesktopAvailable()
    useLocaleSnapshot()
    const state = usePetState()
    const [viewport, setViewport] = React.useState(readViewport)
    const [livePosition, setLivePosition] = React.useState(null)
    const [dragging, setDragging] = React.useState(false)
    const [recallVisible, setRecallVisible] = React.useState(false)
    const dragRef = React.useRef(null)
    const suppressClickRef = React.useRef(false)
    const petButtonRef = React.useRef(null)
    const recallButtonRef = React.useRef(null)
    const restoreFocusRef = React.useRef(false)

    React.useEffect(() => {
      const onResize = () => setViewport(readViewport())
      window.addEventListener('resize', onResize)
      onResize()
      return () => window.removeEventListener('resize', onResize)
    }, [])

    React.useEffect(() => {
      if (!state.enabled) {
        dragRef.current = null
        setDragging(false)
        setLivePosition(null)
      }
    }, [state.enabled])

    React.useEffect(() => {
      if (state.enabled && recallVisible) setRecallVisible(false)
    }, [state.enabled, recallVisible])

    // When the dock's hide button unmounts the pet, move focus to the recall chip instead of dropping it on <body>.
    React.useEffect(() => {
      if (!state.enabled && recallVisible) {
        if (recallButtonRef.current) recallButtonRef.current.focus({ preventScroll: true })
        return
      }
      if (state.enabled && restoreFocusRef.current) {
        restoreFocusRef.current = false
        if (petButtonRef.current) petButtonRef.current.focus({ preventScroll: true })
      }
    }, [state.enabled, recallVisible])

    const defaultName = t('pet.defaultName')
    const displayName = state.name || defaultName

    // On Windows Desktop the real cross-window companion is used; this slot is only a fallback.
    if (desktopAvailable) return null

    if (!state.enabled) {
      if (!recallVisible) return null
      return h(RecallChip, {
        name: displayName,
        buttonRef: recallButtonRef,
        onRestore: () => {
          // Only a restore from the recall chip should hand focus back to the floating pet.
          restoreFocusRef.current = true
          controller.setEnabled(true)
        },
      })
    }

    const size = sanitizeSize(state.size, DEFAULT_SIZE)
    const overlaySize = Math.round(OVERLAY_SIZE * SIZE_SCALES[size])
    const position = livePosition || resolveOverlayPosition(state.position, viewport, overlaySize)
    const message = state.messageKey ? t(state.messageKey, messageParams(state.messageParams, defaultName)) : null
    const isDragging = dragging || state.mode === 'dragging'

    const releaseCapture = (event) => {
      try {
        if (typeof event.currentTarget.hasPointerCapture === 'function' && event.currentTarget.hasPointerCapture(event.pointerId)) {
          event.currentTarget.releasePointerCapture(event.pointerId)
        }
      } catch {
        // The browser may already have released the capture.
      }
    }

    const onPointerDown = (event) => {
      if (dragRef.current !== null || event.isPrimary === false) return
      if (event.pointerType === 'mouse' && event.button !== 0) return
      const start = resolveOverlayPosition(state.position, viewport, overlaySize)
      dragRef.current = {
        id: event.pointerId,
        startX: event.clientX,
        startY: event.clientY,
        originX: start.x,
        originY: start.y,
        lastX: start.x,
        lastY: start.y,
        moved: false,
      }
      suppressClickRef.current = false
      try {
        event.currentTarget.setPointerCapture(event.pointerId)
      } catch {
        // Pointer capture is an enhancement; dragging still works inside the button.
      }
    }

    const onPointerMove = (event) => {
      const drag = dragRef.current
      if (drag === null || drag.id !== event.pointerId) return
      const dx = event.clientX - drag.startX
      const dy = event.clientY - drag.startY
      if (!drag.moved && Math.hypot(dx, dy) > 5) {
        drag.moved = true
        setDragging(true)
        controller.startDrag()
      }
      if (!drag.moved) return
      const next = clampOverlayPosition({ x: drag.originX + dx, y: drag.originY + dy }, viewport, overlaySize)
      drag.lastX = next.x
      drag.lastY = next.y
      setLivePosition(next)
    }

    const onPointerUp = (event) => {
      const drag = dragRef.current
      if (drag === null || drag.id !== event.pointerId) return
      dragRef.current = null
      releaseCapture(event)
      if (!drag.moved) return
      suppressClickRef.current = true
      setDragging(false)
      setLivePosition(null)
      controller.endDrag({ x: drag.lastX, y: drag.lastY })
    }

    const onPointerCancel = (event) => {
      const drag = dragRef.current
      if (drag === null || drag.id !== event.pointerId) return
      dragRef.current = null
      releaseCapture(event)
      setDragging(false)
      setLivePosition(null)
      suppressClickRef.current = false
      if (drag.moved) controller.cancelDrag()
    }

    const onLostPointerCapture = (event) => {
      const drag = dragRef.current
      if (drag === null || drag.id !== event.pointerId) return
      dragRef.current = null
      setDragging(false)
      setLivePosition(null)
      suppressClickRef.current = false
      if (drag.moved) controller.cancelDrag()
    }

    const onClickPet = (event) => {
      if (event.detail > 0 && suppressClickRef.current) {
        suppressClickRef.current = false
        return
      }
      controller.pet()
    }

    const hideFromDock = () => {
      setRecallVisible(true)
      controller.setEnabled(false)
    }

    return h('div', {
      className: 'capy-overlay',
      'data-capybara-pet': 'overlay',
      'data-mode': state.mode,
      'data-dragging': isDragging ? 'true' : undefined,
      style: { left: `${position.x}px`, top: `${position.y}px`, width: `${overlaySize}px`, height: `${overlaySize}px` },
    },
    message
      ? h('div', { className: 'capy-overlay-bubble', key: `${state.messageKey}-${state.messageUntil}`, role: 'status', 'aria-live': 'polite', 'aria-atomic': true }, message)
      : null,
    h('button', {
      type: 'button',
      ref: petButtonRef,
      className: 'capy-overlay-pet',
      'aria-label': t('overlay.petLabel', { name: displayName }),
      draggable: false,
      onPointerDown,
      onPointerMove,
      onPointerUp,
      onPointerCancel,
      onLostPointerCapture,
      onClick: onClickPet,
      onDragStart: event => event.preventDefault(),
    }, h(PetVisual, { mode: state.mode, size: overlaySize, idPrefix: 'overlay' })),
    // The dock follows the pet button in DOM order so keyboard focus reveals it and Tab moves straight into it.
    h('div', { className: 'capy-overlay-dock', role: 'group', 'aria-label': t('overlay.dockLabel') },
      h(DockButton, { kind: 'pet', icon: 'heart', tone: 'error', label: t('action.pet'), onClick: () => controller.pet() }),
      h(DockButton, { kind: 'feed', icon: 'citrus', tone: 'warn', label: t('action.feed'), onClick: () => controller.feed() }),
      h(DockButton, { kind: 'bath', icon: 'droplet', tone: 'success', label: t('action.bath'), onClick: () => controller.bath() }),
      h(DockButton, {
        kind: 'nap',
        icon: state.mode === 'nap' ? 'sun' : 'moon',
        tone: 'brand',
        label: state.mode === 'nap' ? t('action.wake') : t('action.nap'),
        pressed: state.mode === 'nap',
        onClick: () => controller.nap(),
      }),
      h('span', { className: 'capy-dock-sep', 'aria-hidden': true }),
      h(DockButton, { kind: 'hide', icon: 'eyeOff', tone: 'muted', label: t('action.hide'), onClick: hideFromDock })))
  }

  function PanelIcon({ size = 18 }) {
    return h('span', {
      className: 'capy-panel-icon',
      style: { width: size, height: size, display: 'inline-flex', flex: 'none' },
      'aria-hidden': true,
      dangerouslySetInnerHTML: { __html: CAPYBARA_ICON_SVG },
    })
  }

  return { MainPage, Overlay, PanelIcon, RecallChip }
}
