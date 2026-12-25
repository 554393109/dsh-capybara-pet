/** Mount the client half: dictionaries, styles, shared pet store, and three slot entries. */
const CONTROL_ROUTE = '/dsh-capybara-pet/control'

function createDesktopBridge(onStateChange) {
  let available = typeof document !== 'undefined' && document.documentElement.dataset.platform === 'win32'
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
    controller.start()
    desktop.probe().then(result => {
      // Push saved appearance and roaming preferences to the desktop companion as soon as it answers.
      if (result?.ok) {
        const snapshot = controller.getSnapshot()
        desktop.send({ cmd: 'config', motion: snapshot.motion, size: snapshot.size })
      }
    })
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
      for (const dispose of disposers.reverse()) {
        try { dispose() } catch {}
      }
      controller.dispose()
      removeStyles()
      throw error
    }
    return () => {
      for (const dispose of disposers.reverse()) {
        try { dispose() } catch {}
      }
      controller.dispose()
      removeStyles()
    }
  }, 'capybara-pet: mount')
}
