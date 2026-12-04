import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import {
  copy,
  galleryCategories,
  galleryItems,
  type GalleryCategory,
  type GalleryItem,
} from '../data/content'
import { allGalleryItems } from '../data/drawingGallery'
import { useSite } from '../lib/SiteContext'
import { CloseIcon } from '../components/Icons'
import { assetUrl } from '../data/projectVisuals'

// The sequence follows the six panels on the last page of the printed portfolio.
const spreadIds = ['illustration-front-04', 'illustration-middle-03', 'illustration-front-01', 'illustration-front-08', 'illustration-front-07', 'character-design-01']
const spread = spreadIds.map(id => galleryItems.find(item => item.id === id)!)
const remaining = allGalleryItems.filter(item => !spreadIds.includes(item.id))
const galleryOrder = [...spread, ...remaining]

export default function GalleryPage({ category }: { category: GalleryCategory }) {
  const { language, t } = useSite()
  const [selected, setSelected] = useState<GalleryItem | null>(null)
  const items = category === 'all' ? remaining : galleryItems.filter((item) => item.category === category)
  const sequence = category === 'all' ? galleryOrder : items
  const selectedIndex = selected ? sequence.indexOf(selected) : -1
  const step = (direction: number) => {
    if (selectedIndex >= 0 && sequence.length > 1) {
      setSelected(sequence[(selectedIndex + direction + sequence.length) % sequence.length])
    }
  }
  const categoryName = copy(galleryCategories.find((item) => item.id === category)!.label, language)
  const dialog = useRef<HTMLDialogElement>(null)
  const gallery = useRef<HTMLDivElement>(null)
  useLayoutEffect(() => {
    const grid = gallery.current
    if (category !== 'all' || !grid) return

    const tiles = Array.from(grid.querySelectorAll<HTMLButtonElement>('.gallery-item'))
    const layout = () => {
      const rowHeight = parseFloat(getComputedStyle(grid).gridAutoRows)
      const gap = parseFloat(getComputedStyle(tiles[0]).marginBottom)
      const spans = tiles.map((tile) => Math.ceil((tile.getBoundingClientRect().height + gap) / rowHeight))
      tiles.forEach((tile, index) => { tile.style.gridRowEnd = `span ${spans[index]}` })
    }
    // Size the grid tracks before paint. Grid auto-placement then fills the shortest column in reading order.
    layout()
    const observer = new ResizeObserver(layout)
    tiles.forEach((tile) => observer.observe(tile))
    return () => observer.disconnect()
  }, [category])
  const renderItems = (itemsToRender: GalleryItem[]) => itemsToRender.map((item) => (
    <button
      className={`gallery-item gallery-item--${item.layout}`}
      key={item.id}
      type="button"
      onClick={() => setSelected(item)}
      aria-label={`${t('View', '查看')} ${copy(item.title, language)}`}
    >
      <img src={assetUrl(item.src)} alt={copy(item.alt, language)} width={item.width} height={item.height} loading="lazy" decoding="async" />
    </button>
  ))
  useEffect(() => {
    if (selected) dialog.current?.showModal()
    else dialog.current?.close()
  }, [selected])
  useEffect(() => {
    if (!selected) return
    const previous = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => {
      document.body.style.overflow = previous
    }
  }, [selected])
  return (
    <div className="wrapper page-content gallery-page">
      <h1 className="visually-hidden">
        {t('Gallery', '画廊')} / {categoryName}
      </h1>
      {category === 'all' && <>
        <section className="gallery-selection" aria-labelledby="drawings">
          <header><h2 id="drawings">{t('Drawings', '绘画')}</h2>
            <a href="#/portfolio/28">{t('Portfolio · page 28', '作品集 · 第 28 页')}</a></header>
          <div className="drawing-spread">
            {spread.map(item => <button type="button" key={item.id} onClick={() => setSelected(item)} aria-haspopup="dialog"
              aria-label={t('Enlarge', '放大') + ' · ' + copy(item.title, language)}>
              <img src={assetUrl(item.src)} alt={copy(item.alt, language)} width={item.width} height={item.height} />
            </button>)}
          </div>
        </section>
        <h2 className="gallery-more">{t('More drawings', '更多画作')}</h2>
      </>}
      {items.length ? (
        <div ref={gallery} className={`gallery-grid gallery-grid--${category}`}>{renderItems(items)}</div>
      ) : (
        <div className="gallery-empty">
          <p>{t('Works to be added.', '作品待整理。')}</p>
        </div>
      )}
      <dialog
        ref={dialog}
        className="lightbox gallery-viewer"
        aria-label={t('Artwork viewer', '作品查看器')}
        onCancel={() => setSelected(null)}
        onClose={() => setSelected(null)}
        onKeyDown={event => {
          if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') return
          event.preventDefault()
          step(event.key === 'ArrowLeft' ? -1 : 1)
        }}
        onClick={(event) => {
          if (event.target === event.currentTarget) setSelected(null)
        }}
      >
        <button
          className="lightbox-close"
          type="button"
          onClick={() => setSelected(null)}
          aria-label={t('Close artwork', '关闭作品')}
        >
          <CloseIcon />
        </button>
        {selected && (
          <figure>
            <div className={sequence.length > 1 ? "browse-frame browse-side-rails" : "browse-frame"}>
              <img className="browse-slide" src={assetUrl(selected.src)} alt={copy(selected.alt, language)} />
              {sequence.length > 1 && <>
                <button type="button" className="browse-arrow browse-prev" aria-label={t('Previous image', '上一张图片')} onClick={() => step(-1)} />
                <button type="button" className="browse-arrow browse-next" aria-label={t('Next image', '下一张图片')} onClick={() => step(1)} />
              </>}
            </div>
            <figcaption aria-live="polite" aria-atomic="true">{copy(selected.title, language)} · {selectedIndex + 1} / {sequence.length}</figcaption>
          </figure>
        )}
      </dialog>
    </div>
  )
}
