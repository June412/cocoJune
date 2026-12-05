import { lazy, Suspense, useEffect, useLayoutEffect, useRef, useState, type ComponentType } from 'react'
import SiteLayout from './layouts/SiteLayout'
import ProjectReader from './components/ProjectReader'
import ProjectBrief from './pages/ProjectBrief'
import BetweenSipsPage from './pages/BetweenSipsPage'
import HomePage from './pages/HomePage'
import { ProjectsPage } from './pages/WorkPages'
import ResearchPage from './pages/ResearchPage'
import GalleryPage from './pages/GalleryPage'
import GraphicsReportPage from './pages/GraphicsReportPage'
import HoldLightPage from './pages/HoldLightPage'
import XrayPage from './pages/XrayPage'
import PortfolioBook, { bookPageNumber } from './pages/PortfolioBook'
import { portfolioDocumentUrl } from './data/projectRoutes'
import { isReportId } from './data/graphicsReports'
import { SiteContext } from './lib/SiteContext'
import { copy, galleryCategories, projectIndex, workCategories, type Language } from './data/content'

const [loadOldHouseDraft] = import.meta.env.DEV || import.meta.env.MODE === 'local-preview'
  ? Object.values(import.meta.glob<{ default: ComponentType }>('../local-drafts/old-house/OldHouseGame.tsx'))
  : []
const OldHouseGame = loadOldHouseDraft ? lazy(loadOldHouseDraft) : null
const previewOldHouse = OldHouseGame !== null
const prototypeSection = '/projects/perspective-freeze#old-house'
const redirects = new Map([
  ['/about', '/'],
  ['/gallery/drawings', '/gallery/illustrations'],
  ['/gallery/photographs', '/gallery/illustrations'],
  ['/gallery/on-paper', '/gallery/illustrations'],
  ['/projects/perspective-freeze#old-house-design', previewOldHouse ? '/projects/old-house#mechanics' : prototypeSection],
  ['/projects/perspective-freeze#old-house-demo', previewOldHouse ? '/projects/old-house#rooms' : prototypeSection],
])
if (!previewOldHouse) redirects.set('/projects/old-house', prototypeSection)
const currentPath = () => window.location.hash.slice(1).split('#', 1)[0].replace(/\/$/, '') || '/'
const currentRedirect = () => redirects.get(window.location.hash.slice(1)) ?? redirects.get(currentPath())
const getRoute = () => {
  return currentRedirect()?.split('#', 1)[0] ?? currentPath()
}
function initialLanguage(): Language {
  const requested = new URLSearchParams(window.location.search).get('lang')
  if (requested === 'zh' || requested === 'en') return requested
  try {
    return localStorage.getItem('cocojune-language') === 'zh' ? 'zh' : 'en'
  } catch {
    return 'en'
  }
}

export default function App() {
  const [route, setRoute] = useState(getRoute)
  const [entryHash, setEntryHash] = useState<string | null>(() => history.state?.entryHash ?? null)
  const [language, setLanguage] = useState<Language>(initialLanguage)
  const previousRoute = useRef(route)
  const portfolioUrl = portfolioDocumentUrl(route, language)
  useLayoutEffect(() => {
    if (portfolioUrl) window.location.replace(portfolioUrl)
  }, [portfolioUrl])
  useEffect(() => {
    let lastPath = getRoute()
    let source: string | null = history.state?.entryHash ?? null
    const onHashChange = (event?: HashChangeEvent) => {
      const redirect = currentRedirect()
      // Fragment navigation lets the chapter rail follow the new address too.
      if (redirect) window.location.replace(`#${redirect}`)
      const path = getRoute()
      if (history.state && 'entryHash' in history.state) {
        source = history.state.entryHash
      } else {
        // Chapter links keep the original page of entry. Browser Back restores it.
        if (event && path !== lastPath) source = new URL(event.oldURL).hash || '#/'
        try { history.replaceState({ ...history.state, entryHash: source }, '') } catch { /* Also works in memory for restricted file readers. */ }
      }
      lastPath = path
      setEntryHash(source)
      setRoute(path)
    }
    onHashChange()
    window.addEventListener('hashchange', onHashChange)
    const restoreLanguage = (event: PageTransitionEvent) => {
      if (event.persisted) setLanguage(initialLanguage())
    }
    window.addEventListener('pageshow', restoreLanguage)
    return () => {
      window.removeEventListener('hashchange', onHashChange)
      window.removeEventListener('pageshow', restoreLanguage)
    }
  }, [])
  useEffect(() => {
    const address = new URL(window.location.href)
    if (address.searchParams.get('lang') !== language) {
      address.searchParams.set('lang', language)
      try { window.history.replaceState(window.history.state, '', address.href) } catch { /* Some file URLs restrict history changes. */ }
    }
    document.documentElement.lang = language === 'zh' ? 'zh-CN' : 'en'
    try { sessionStorage.setItem('cocojune-language', language) } catch { /* Private file readers may disable session storage. */ }
    try {
      localStorage.setItem('cocojune-language', language)
    } catch {
      /* Browsing works when storage is unavailable. */
    }
  }, [language])
  const workCategory = workCategories.find((item) => route === `/projects/category/${item.id}`)
  const detailProject = projectIndex.find(item => route === `/projects/${item.id}`)
  const oldHouse = route === '/projects/old-house'
  const galleryCategory = galleryCategories.find((item) => route === `/gallery/${item.id}`)
  const bookPage = bookPageNumber(route)
  const pageNames: Record<string, string> = {
    '/': 'Junyan He',
    '/projects': language === 'en' ? 'Works' : '项目',
    '/research': language === 'en' ? 'Research' : '研究',
    '/gallery': language === 'en' ? 'Gallery' : '画廊',
    '/projects/old-house': language === 'en' ? 'Old House' : '旧屋',
  }
  const pageTitle =
    detailProject?.title ??
    (workCategory ? copy(workCategory.label, language) : undefined) ??
    (galleryCategory ? copy(galleryCategory.label, language) : undefined) ??
    (bookPage ? (language === 'en' ? 'Portfolio' : '作品集') + ' · ' + bookPage : undefined) ??
    pageNames[route] ??
    (language === 'en' ? 'Page not found' : '页面不存在')
  useEffect(() => {
    document.title = pageTitle === 'Junyan He' ? 'Junyan He' : `${pageTitle} — Junyan He`
  }, [pageTitle])
  useLayoutEffect(() => {
    if (previousRoute.current === route) return
    const turningPage = bookPageNumber(previousRoute.current) && bookPageNumber(route)
    previousRoute.current = route
    if (turningPage) return
    window.scrollTo({ top: 0, behavior: 'instant' })
    document.getElementById('main-content')?.focus({ preventScroll: true })
  }, [route])
  if (portfolioUrl) return <a href={portfolioUrl}>{detailProject?.title ?? (route.startsWith('/projects/tinyroomies/') ? 'TinyRoomies' : 'Alice · Mending Workshop')}</a>
  let page
  if (route === '/') page = <HomePage />
  else if (bookPage) page = <PortfolioBook number={bookPage} />
  else if (detailProject?.id === 'holdlight') page = <HoldLightPage />
  else if (detailProject?.id === 'x-ray') page = <XrayPage />
  else if (detailProject?.id === 'between-sips') page = <BetweenSipsPage />
  else if (detailProject?.id === 'perspective-freeze') page = <ProjectBrief previewGame={previewOldHouse} />
  else if (oldHouse && OldHouseGame) page = <Suspense fallback={<p className="wrapper" role="status">{language === 'en' ? 'Loading Old House…' : '正在打开《旧屋》…'}</p>}><OldHouseGame /></Suspense>
  else if (detailProject && isReportId(detailProject.id))
    page = <GraphicsReportPage id={detailProject.id} title={detailProject.title} />
  else if (route === '/projects' || workCategory)
    page = <ProjectsPage category={workCategory?.id} />
  else if (route === '/research') page = <ResearchPage />
  else if (route === '/gallery' || galleryCategory)
    page = (
      <GalleryPage
        key={galleryCategory?.id ?? 'all'}
        category={galleryCategory?.id ?? 'all'}
      />
    )
  else
    page = (
      <div className="wrapper page-content not-found">
        <p className="eyebrow">404 / {language === 'en' ? 'Page not found' : '页面不存在'}</p>
        <h1>{language === 'en' ? 'This page does not exist.' : '此页面不存在。'}</h1>
        <a className="text-link" href="#/">
          {language === 'en' ? 'Back to home' : '返回首页'} ↗
        </a>
      </div>
    )
  return (
    <SiteContext.Provider value={{ language, setLanguage, entryHash }}>
      <SiteLayout route={route} projectCategory={oldHouse ? 'research' : detailProject?.category}>
        {detailProject ? <ProjectReader id={detailProject.id}>{page}</ProjectReader> : page}
      </SiteLayout>
    </SiteContext.Provider>
  )
}
