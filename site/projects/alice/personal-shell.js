/* Use the personal site's navigation around the authored case studies. The reader
   and its dialogs keep their own document and work from a file URL as well. */
(() => {
  const project = document.body.dataset.page
  const technical = !project
  const tinyRoot = document.currentScript.dataset.tinyRoot
  const projectRoot = tinyRoot || './'
  const offline = location.protocol === 'file:' || location.pathname.includes('/public/projects/')
  const personalRoot = projectRoot + (offline ? '../../../Junyan-He.html' : '../../')

  const header = document.createElement('div')
  const footer = document.createElement('div')
  header.className = 'personal-site-chrome'
  footer.className = 'personal-site-chrome personal-site-bottom'
  const top = header.attachShadow({ mode: 'open' })
  const bottom = footer.attachShadow({ mode: 'open' })
  const backLink = document.createElement('a')
  backLink.className = 'case-return'
  document.body.prepend(header)
  const shellSheet = tinyRoot ? tinyRoot + '../alice/personal-shell.css' : 'personal-shell.css'
  const shellStyles = `<link rel="stylesheet" href="${shellSheet}?v=eef8609628"><link rel="stylesheet" href="${projectRoot}../../styles/site-chrome.css?v=bb2170fa97">`
  bottom.innerHTML = shellStyles + `<footer class="site-footer"><span>© Junyan He</span>
    <span class="font-credit"><a href="https://www.dafont.com/cardenio-modern.font" target="_blank" rel="noreferrer">Cardenio Modern by Nils Cordes</a>
    · <a href="https://creativecommons.org/licenses/by-sa/4.0/" target="_blank" rel="noreferrer">CC BY-SA 4.0</a></span></footer>`

  const mainLinks = [['/projects', 'Works'], ['/research', 'Research'], ['/gallery', 'Gallery']]
  const url = route => personalRoot + '#' + route
  backLink.href = url('/projects')
  backLink.textContent = '← All works'
  backLink.lang = 'en'
  function drawChrome() {
    const link = ([route, name]) =>
      `<a href="${url(route)}"${route === '/projects' ? ' aria-current="location"' : ''}>${name}</a>`
    top.innerHTML = shellStyles + `<a class="chrome-skip" href="#main">Skip to content</a>
      <header class="site-header"><a class="site-name" href="${url('/')}" aria-label="Junyan He — home">
        <span class="wordmark" lang="en" aria-hidden="true">JUNYAN HE</span></a>
        <nav class="main-nav" aria-label="Main navigation">${mainLinks.map(link).join('')}</nav></header>`
    const homeLink = top.querySelector('.site-name')
    homeLink.addEventListener('pointerdown', event => {
      if (event.pointerType !== 'mouse' && event.isPrimary) homeLink.setAttribute('data-pressed', '')
    })
    const releaseHomeLink = () => homeLink.removeAttribute('data-pressed')
    homeLink.addEventListener('pointerup', releaseHomeLink)
    homeLink.addEventListener('pointercancel', releaseHomeLink)
  }

  function updateReader() {
    const main = document.getElementById('main')
    if (!main) return
    const fallback = main.querySelector(':scope > .case-return')
    if (fallback && fallback !== backLink) fallback.replaceWith(backLink)
    else if (main.firstElementChild !== backLink) main.prepend(backLink)
    if (tinyRoot) {
      window.ProjectThread.mount(document.querySelector('.thread-host'), main)
    }
    const endLink = main.querySelector('[data-project-return]')
    if (endLink) {
      endLink.href = backLink.href
      endLink.textContent = '← Back to all works'
    }
  }

  top.addEventListener('click', event => {
    if (event.target.closest('.chrome-skip')) {
      event.preventDefault()
      const main = document.getElementById('main')
      main?.focus({ preventScroll: true })
      main?.scrollIntoView({ block: 'start' })
    }
  })

  drawChrome()
  document.addEventListener('portfolio-view-mounted', event => {
    event.target.prepend(backLink)
  })
  function startReader() {
    document.body.append(footer)
    const technicalNav = technical && document.getElementById('chapter-select')?.closest('nav')
    if (technicalNav) {
      technicalNav.classList.add('case-report-contents')
      document.getElementById('overview')?.after(technicalNav)
    }
    updateReader()
    if (technical && !tinyRoot) document.title += ' — Junyan He'
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', startReader, { once: true })
  else startReader()

  // The source reader may have followed a deep link before the site header
  // acquired its fonts and final size. Only finish the initial jump if the
  // visitor has not started interacting or restored a history position.
  if (location.hash && performance.getEntriesByType('navigation')[0]?.type !== 'back_forward') {
    const initialHash = location.hash
    const cancel = new AbortController()
    for (const type of ['pointerdown', 'keydown', 'wheel', 'touchstart']) {
      window.addEventListener(type, () => cancel.abort(), { once: true, passive: true, signal: cancel.signal })
    }
    const align = async () => {
      await document.fonts.ready
      if (!cancel.signal.aborted && location.hash === initialHash && !document.querySelector('dialog[open]')) {
        document.getElementById(initialHash.slice(1))?.scrollIntoView({ block: 'start' })
      }
      cancel.abort()
    }
    if (document.readyState === 'complete') void align()
    else window.addEventListener('load', align, { once: true })
  }
})()
