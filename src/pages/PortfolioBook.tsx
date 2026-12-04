import { useRef, type MouseEvent } from 'react'
import { projectDetailUrl } from '../data/projectRoutes'
import { assetUrl } from '../data/projectVisuals'
import type { Language, ProjectId } from '../data/content'
import { useSite } from '../lib/SiteContext'
import './portfolio-book.css'

type BookPage = readonly [en: string, zh: string, section: string]
type Chapter = { en: string; zh: string; project?: ProjectId; pages: readonly BookPage[] }

const chapters: Chapter[] = [
  { en: 'Between Sips', zh: '心绪茶寮', project: 'between-sips', pages: [
    ['Tea and conversation', '茶与对话', 'overview'],
    ['The playable chapter', 'Evan 的故事', 'game-overview'],
    ['Gongfu tea and quality scoring', '工夫茶与品质判定', 'mechanics'],
    ['Character design and tea preparation', '角色设计与泡茶表现', 'production'],
    ['Shallow World', '浅层世界', 'shallow-world'],
    ['The V-shaped factory', '深层工厂的 V 形路线', 'deep-world'],
    ['Deep World player journey', '深层世界玩家旅程图', 'player-journey'],
    ['Scanners and tea-pet timing', '扫描、掩体与茶宠时序', 'factory-mechanisms'],
    ['Factory mechanisms and gameplay', '工厂机关与游戏演示', 'demo'],
  ] },
  { en: 'Textile Studio Toolkit & Alice', zh: 'Textile Studio Toolkit 与 Alice', project: 'textile-toolkit', pages: [
    ['From my doll to the repair desk', '从我的布娃娃到修补工作台', 'overview'],
    ['The textile workbench', '布艺工作台', 'workflow'],
    ['Preparing the cushion', '抱枕制作流程', 'cushion'],
    ['Editable stitches and beadwork', '可编辑的针法与串珠', 'cases'],
    ['Showcase and user testing', '作品展示与用户试用', 'trial'],
    ['From the toolkit into the game', '从工具到游戏里的五件道具', 'bridge'],
  ] },
  { en: 'Alice, Mending Workshop', zh: 'Alice 玩偶修补工坊', project: 'alice', pages: [
    ['Two repair commissions', '两份修补委托', 'arrival'],
    ['Yarn, thread and reflections', '毛线、缝线与反射', 'doll'],
    ['Repair feedback and game demo', '修补反馈、无障碍与演示', 'demo'],
  ] },
  { en: 'TinyRoomies', zh: 'TinyRoomies', project: 'tinyroomies', pages: [
    ['The room host', '成为房间的主人', 'overview'],
    ['Game design and joinery research', '游戏设计与榫卯调研', 'game-design'],
    ['Workshop and crafting', '手提箱工坊与制作流程', 'workshop'],
    ['Drawings and furniture design', '装配图纸与家具设计', 'drawing-design'],
    ['Mixed reality and space', '混合现实与空间', 'space'],
    ['Five residents and their voices', '五位住客的性格与声音', 'residents'],
    ['Emotional interaction and iteration', '情感互动与设计迭代', 'shared-life'],
    ['Standing, seated and one-handed play', '站姿、坐姿与单手操作', 'accessibility'],
    ['Results and Quest 3 demo', '结果与 Quest 3 演示', 'quest-demo'],
  ] },
  { en: 'Drawings', zh: '绘画', pages: [
    ['Drawings', '绘画', ''],
  ] },
]
const entries = chapters.flatMap(chapter => chapter.pages.map(page => ({ chapter, page })))
export const pageCount = entries.length
const portfolioPDF = assetUrl('portfolio/Portfolio.pdf')

export function bookPageNumber(route: string) {
  if (route === '/portfolio') return 1
  const number = Number(/^\/portfolio\/([1-9]\d?)$/.exec(route)?.[1])
  return number > 0 && number <= pageCount ? number : undefined
}

function caseUrl(chapter: Chapter, anchor: string, language: Language) {
  if (!chapter.project) return '#/gallery'
  return projectDetailUrl(chapter.project, language) + '#' + anchor
}

export default function PortfolioBook({ number }: { number: number }) {
  const { language, t } = useSite()
  const dialog = useRef<HTMLDialogElement>(null)
  const detail = useRef<HTMLDivElement>(null)
  const pageButton = useRef<HTMLButtonElement>(null)
  const { page, chapter } = entries[number - 1]
  const title = t(page[0], page[1])
  const plate = assetUrl('portfolio/plates/page-' + String(number).padStart(2, '0') + '.webp')
  function goToPage(target: number) {
    if (target < 1 || target > pageCount || target === number) return
    const focused = document.activeElement?.classList
    if ((target === 1 && focused?.contains('browse-prev')) ||
        (target === pageCount && focused?.contains('browse-next'))) {
      pageButton.current?.focus({ preventScroll: true })
    }
    window.location.hash = '/portfolio/' + target
  }
  function inspectPage(event: MouseEvent<HTMLButtonElement>) {
    dialog.current?.showModal()
    const panel = detail.current
    if (!panel) return
    const rect = event.currentTarget.getBoundingClientRect()
    const x = event.detail ? (event.clientX - rect.left) / rect.width : 0
    const y = event.detail ? (event.clientY - rect.top) / rect.height : 0
    panel.scrollLeft = x * panel.scrollWidth - panel.clientWidth / 2
    panel.scrollTop = y * panel.scrollHeight - panel.clientHeight / 2
  }
  return <article className="portfolio-book">
    <header className="book-heading">
      <div><p>{t('Portfolio', '作品集')} · {t(chapter.en, chapter.zh)}</p><h1>{title}</h1></div>
      <a href={portfolioPDF} download="Junyan-He-Portfolio.pdf">{t('Download PDF', '下载作品集 PDF')} <small>· 49 MiB</small></a>
    </header>
    <nav className="book-controls" aria-label={t('Portfolio pages', '作品集页码')}>
      <select aria-label={t('Jump to a portfolio page', '跳至作品集页面')} value={number} onChange={event => goToPage(Number(event.target.value))}>
        {chapters.map(group => <optgroup key={group.en} label={t(group.en, group.zh)}>
          {entries.map(({ chapter: owner, page: item }, i) => owner === group &&
            <option key={i} value={i + 1}>{i + 1} / {pageCount} · {t(item[0], item[1])}</option>)}
        </optgroup>)}
      </select>
    </nav>
    <figure>
      <div className="browse-frame browse-side-rails" onKeyDown={event => {
        if (event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return
        const targets: Record<string, number> = { ArrowLeft: number - 1, ArrowRight: number + 1, Home: 1, End: pageCount }
        if (!(event.key in targets)) return
        event.preventDefault()
        goToPage(targets[event.key])
      }}>
        <button type="button" className="browse-arrow browse-prev" disabled={number === 1} aria-controls="book-current-plate"
          aria-label={t('Previous page', '上一页')} onClick={() => goToPage(number - 1)} />
        <button type="button" className="book-plate browse-slide" ref={pageButton} onClick={inspectPage}
          aria-haspopup="dialog" aria-label={t('Enlarge the original page', '放大原版页面')}>
          <img id="book-current-plate" src={plate} width="2739" height="1370" alt={title} />
        </button>
        <button type="button" className="browse-arrow browse-next" disabled={number === pageCount} aria-controls="book-current-plate"
          aria-label={t('Next page', '下一页')} onClick={() => goToPage(number + 1)} />
      </div>
      <figcaption>
        <span aria-live="polite" aria-atomic="true">{t('Page', '页码')} {number} / {pageCount}</span>
        <a href={caseUrl(chapter, page[2], language)}>{chapter.project ? t('Explore this section', '打开本节交互案例') : t('Explore the drawings', '查看画作原图')}</a>
      </figcaption>
    </figure>
    <dialog ref={dialog} className="book-zoom" aria-label={t('Original page detail', '原版页面细节')}>
      <header><span>{number} / {pageCount} · {title}</span><button type="button" autoFocus onClick={() => dialog.current?.close()}>{t('Close', '关闭')}</button></header>
      <div className="book-pan" ref={detail} tabIndex={0} aria-label={t('Scroll to inspect the full page', '滚动查看原页细节')}><img src={plate} alt={title} width="2739" height="1370" /></div>
    </dialog>
  </article>
}
