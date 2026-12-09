/* Use the personal site's navigation around the authored case studies. The reader
   and its dialogs keep their own document and work from a file URL as well. */
(() => {
  const project = document.body.dataset.page
  const technical = !project
  const tinyRoot = document.currentScript.dataset.tinyRoot
  const projectRoot = tinyRoot || './'
  const offline = location.protocol === 'file:' || location.pathname.includes('/public/projects/')
  const personalRoot = projectRoot + (offline ? '../../../Junyan-He.html' : '../../')
  const technicalLanguage = new URLSearchParams(location.search).get('lang')
  const storageKey = 'cocojune-language'

  function savedLanguage() {
    try { return localStorage.getItem(storageKey) } catch { return null }
  }
  function remember(language) {
    try { sessionStorage.setItem(storageKey, language) } catch { /* The file reader may disable session storage. */ }
    try { localStorage.setItem(storageKey, language) } catch { /* Links also carry the language. */ }
  }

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
  const shellStyles = `<link rel="stylesheet" href="${shellSheet}?v=e68af2168f"><link rel="stylesheet" href="${projectRoot}../../styles/site-chrome.css?v=9a35a76b62">`
  bottom.innerHTML = shellStyles + `<footer class="site-footer"><span>© Junyan He</span>
    <span class="font-credit"><a href="https://www.dafont.com/cardenio-modern.font" target="_blank" rel="noreferrer">Cardenio Modern by Nils Cordes</a>
    · <a href="https://creativecommons.org/licenses/by-sa/4.0/" target="_blank" rel="noreferrer">CC BY-SA 4.0</a></span></footer>`

  const isLanguage = value => value === 'zh' || value === 'en'
  let language, unmountThread
  let readerReady = false
  const mainLinks = [
    ['/projects', 'Works', '项目'], ['/research', 'Research', '研究'], ['/gallery', 'Gallery', '画廊'],
  ]

  function drawChrome(next) {
    if (next === language) return
    language = next
    const zh = next === 'zh'
    header.lang = zh ? 'zh-CN' : 'en'
    if (tinyRoot) document.documentElement.lang = header.lang
    footer.lang = header.lang
    backLink.lang = header.lang
    const url = route => personalRoot + '?lang=' + next + '#' + route
    backLink.href = url('/projects')
    backLink.textContent = zh ? '← 全部项目' : '← All works'
    const link = ([route, en, cn], current) =>
      `<a href="${url(route)}"${current ? ' aria-current="location"' : ''}>${zh ? cn : en}</a>`
    top.innerHTML = shellStyles + `<a class="chrome-skip" href="#main">${zh ? '跳到正文' : 'Skip to content'}</a>
      <header class="site-header"><a class="site-name" href="${url('/')}" aria-label="${zh ? 'Junyan He — 首页' : 'Junyan He — home'}">
        <span class="wordmark" lang="en" aria-hidden="true">JUNYAN HE</span></a>
        <nav class="main-nav" aria-label="${zh ? '主导航' : 'Main navigation'}">${mainLinks.map(item => link(item, item[0] === '/projects')).join('')}</nav>
        <div class="language-switch" role="group" aria-label="${zh ? '语言' : 'Language'}">
          <button type="button" lang="en" data-language="en" aria-label="English" aria-pressed="${!zh}">EN</button>
          <span aria-hidden="true">/</span><button type="button" lang="zh-CN" data-language="zh" aria-label="中文" aria-pressed="${zh}">CN</button>
        </div></header>`
    const homeLink = top.querySelector('.site-name')
    homeLink.addEventListener('pointerdown', event => {
      if (event.pointerType !== 'mouse' && event.isPrimary) homeLink.setAttribute('data-pressed', '')
    })
    const releaseHomeLink = () => homeLink.removeAttribute('data-pressed')
    homeLink.addEventListener('pointerup', releaseHomeLink)
    homeLink.addEventListener('pointercancel', releaseHomeLink)
  }

  function updateReader() {
    if (!readerReady) return
    const main = document.getElementById('main')
    if (!main) return
    const fallback = main.querySelector(':scope > .case-return')
    if (fallback && fallback !== backLink) fallback.replaceWith(backLink)
    else if (main.firstElementChild !== backLink) main.prepend(backLink)
    if (tinyRoot) {
      document.dispatchEvent(new CustomEvent('tinyroomies-language-change', { detail: language }))
      unmountThread?.()
      unmountThread = window.ProjectThread.mount(document.querySelector('.thread-host'), main, language)
    }
    const endLink = main.querySelector('[data-project-return]')
    if (endLink) {
      endLink.href = backLink.href
      endLink.textContent = language === 'zh' ? '← 返回全部项目' : '← Back to all works'
    }
    localizeLinks()
  }

  function setLanguage(next) {
    // Keep the same passage in view when the translated chapter reflows.
    const readingLine = Math.min(160, innerHeight * .2)
    const chapter = tinyRoot && scrollY > 0 && [...document.querySelectorAll('#main > section')].find(section => {
      const box = section.getBoundingClientRect()
      return box.top <= readingLine && box.bottom > readingLine
    })
    const box = chapter && chapter.getBoundingClientRect()
    const fraction = box && (readingLine - box.top) / box.height
    if (technical || !readerReady) {
      const url = new URL(location.href)
      url.searchParams.set('lang', next)
      try { history.replaceState(null, '', url.href) } catch { /* The offline reader remains open. */ }
    } else {
      document.dispatchEvent(new CustomEvent('portfolio-language-change', { detail: next }))
    }
    drawChrome(next)
    remember(next)
    updateReader()
    if (chapter) {
      const translated = chapter.getBoundingClientRect()
      window.scrollBy({ top: translated.top + translated.height * fraction - readingLine, behavior: 'instant' })
    }
  }

  top.addEventListener('click', event => {
    const button = event.target.closest('[data-language]')
    if (button) {
      setLanguage(button.dataset.language)
      top.querySelector(`[data-language="${language}"]`)?.focus({ preventScroll: true })
    } else if (event.target.closest('.chrome-skip')) {
      event.preventDefault()
      const main = document.getElementById('main')
      main?.focus({ preventScroll: true })
      main?.scrollIntoView({ block: 'start' })
    }
  })

  // The technical reports use plain links without a query. Carry the selected
  // language on those links too, including when storage is unavailable on disk.
  function localizeLinks() {
    for (const link of document.querySelectorAll('a[href*=".html"]')) {
      const url = new URL(link.href)
      if (url.origin !== location.origin) continue
      if (tinyRoot) {
        const folder = new URL(tinyRoot, location.href)
        if (!url.pathname.startsWith(folder.pathname)) continue
      } else if (!/\/(?:index|game|toolkit)(?:-slides)?\.html$/.test(url.pathname)) continue
      if (url.searchParams.get('lang') === language) continue
      url.searchParams.set('lang', language)
      link.href = url.href
    }
  }
  // Draw the header before the article is parsed. Its first layout already has
  // the final navigation height, even while the larger case-study scripts load.
  const initial = isLanguage(technicalLanguage) ? technicalLanguage : savedLanguage()
  const defaultLanguage = !technical && navigator.language.toLowerCase().startsWith('zh') ? 'zh' : 'en'
  drawChrome(isLanguage(initial) ? initial : defaultLanguage)
  document.addEventListener('portfolio-view-mounted', event => {
    drawChrome(document.documentElement.lang === 'zh-CN' ? 'zh' : 'en')
    event.target.prepend(backLink)
  })
  function startReader() {
    readerReady = true
    document.body.append(footer)
    const technicalNav = technical && document.getElementById('chapter-select')?.closest('nav')
    if (technicalNav) {
      technicalNav.classList.add('case-report-contents')
      document.getElementById('overview')?.after(technicalNav)
    }
    remember(language)
    updateReader()
    if (technical && !tinyRoot) document.title += ' — Junyan He'
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', startReader, { once: true })
  else startReader()

  window.addEventListener('pageshow', event => {
    if (!event.persisted) return
    const restored = new URL(location.href).searchParams.get('lang')
    if (isLanguage(restored) && restored !== language) setLanguage(restored)
  })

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
