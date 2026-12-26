/** Mount the client half: dictionaries, styles, shared pet store, and three slot entries. */
const CONTROL_ROUTE = '/dsh-capybara-pet/control'
// DSH starts the native companion asynchronously. A page that loads first must
// keep probing until the window is listening, then push its saved preferences.
const DESKTOP_RETRY_DELAYS_MS = [100, 250, 500, 1000, 1500, 2000]
const DESKTOP_CONNECT_WINDOW_MS = 30000

function createDesktopBridge(onStateChange) {
  const supported = typeof document !== 'undefined' && document.documentElement.dataset.platform === 'win32'
  let available = supported
  const send = async (payload) => {
    try {
      const response = await fetch(CONTROL_ROUTE, {
        method: 'POST',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify(payload),
      })
      if (!response.ok) throw new Error('control route unavailable')
      const data = await response.json()
      const next = Boolean(data?.ok)
      if (next !== available) {
        available = next
        onStateChange()
      }
      return data
    } catch {
      if (available) {
        available = false
        onStateChange()
      }
      return { ok: false }
    }
  }
  return {
    send,
    probe: () => send({ cmd: 'ping' }),
    getSnapshot: () => available,
    supported,
  }
}

function installStyles() {
  if (typeof document === 'undefined' || document.head === null) return () => {}
  for (const stale of document.querySelectorAll('style[data-dsh-capybara-pet="styles"]')) stale.remove()
  const style = document.createElement('style')
  style.setAttribute('data-dsh-capybara-pet', 'styles')
  style.textContent = STYLES
  document.head.appendChild(style)
  return () => { style.remove() }
}

function apply(ctx) {
  // Register both baseline dictionaries through the public DSH Client locale API.
  ctx.effect(() => ctx.locale.register(NS, DICTS), 'capybara-pet: dictionaries')
  const t = ctx.locale.bind(NS)

  let storage = null
  try {
    storage = window.localStorage
  } catch {
    // Private or locked-down contexts may deny localStorage; use an in-memory pet.
  }
  const desktopListeners = new Set()
  const desktopStore = {
    subscribe(listener) {
      desktopListeners.add(listener)
      return () => { desktopListeners.delete(listener) }
    },
    getSnapshot: () => desktop.getSnapshot(),
  }
  const notifyDesktop = () => {
    for (const listener of [...desktopListeners]) {
      try { listener() } catch {}
    }
  }
  const desktop = createDesktopBridge(notifyDesktop)
  const controller = new PetController({
    storage,
    onAction: (cmd, payload) => {
      const body = { cmd, ...payload }
      if (cmd === 'state') body.locale = ctx.locale.getSnapshot().active
      desktop.send(body)
    },
  })
  const localeStore = {
    subscribe: listener => ctx.locale.subscribe(listener),
    getSnapshot: () => ctx.locale.getSnapshot(),
  }
  const { MainPage, Overlay, PanelIcon } = createComponents(controller, t, localeStore, desktopStore)

  ctx.effect(() => {
    const removeStyles = installStyles()
    const disposers = []
    let disposed = false
    let retryTimer = null
    const connectStartedAt = Date.now()
    const connectDesktop = async (attempt = 0) => {
      if (disposed || !desktop.supported) return
      const result = await desktop.probe()
      if (disposed) return
      if (result?.ok) {
        // Push saved appearance and roaming preferences to the desktop companion as soon as it answers.
        const snapshot = controller.getSnapshot()
        const applied = await desktop.send({ cmd: 'config', motion: snapshot.motion, size: snapshot.size })
        if (disposed || applied?.ok) return
      }
      // The companion may still be starting (or the config may have hit a busy window): try again shortly.
      if (Date.now() - connectStartedAt >= DESKTOP_CONNECT_WINDOW_MS) return
      const delay = DESKTOP_RETRY_DELAYS_MS[Math.min(attempt, DESKTOP_RETRY_DELAYS_MS.length - 1)]
      retryTimer = setTimeout(() => {
        retryTimer = null
        connectDesktop(attempt + 1).catch(() => {})
      }, delay)
    }
    controller.start()
    connectDesktop().catch(() => {})
    const localeUnsubscribe = ctx.locale.subscribe(() => {
      desktop.send({ cmd: 'state', locale: ctx.locale.getSnapshot().active })
    })
    disposers.push(localeUnsubscribe)
    try {
      // The sidebar row and the main panel share one id; selecting the row opens the page.
      disposers.push(ctx.slots.inject('main', () => ctx.slots.register(
        { name: 'main', key: 'capybara-pet' },
        MainPage,
      )))
      disposers.push(ctx.slots.inject('sidebar.panellist', () => ctx.slots.register(
        { name: 'sidebar.panellist', id: 'capybara-pet', order: 30, label: () => t('sidebar.label') },
        PanelIcon,
      )))
      // shell.overlay is frame-wide, outside every column's scroll container.
      disposers.push(ctx.slots.inject('shell.overlay', () => ctx.slots.register(
        { name: 'shell.overlay', id: 'capybara-pet.overlay', order: 60 },
        Overlay,
      )))
    } catch (error) {
      disposed = true
      if (retryTimer !== null) clearTimeout(retryTimer)
      for (const dispose of disposers.reverse()) {
        try { dispose() } catch {}
      }
      controller.dispose()
      removeStyles()
      throw error
    }
    return () => {
      disposed = true
      if (retryTimer !== null) clearTimeout(retryTimer)
      for (const dispose of disposers.reverse()) {
        try { dispose() } catch {}
      }
      controller.dispose()
      removeStyles()
    }
  }, 'capybara-pet: mount')
}
