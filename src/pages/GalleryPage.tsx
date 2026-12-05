import { useEffect, useLayoutEffect, useRef, useState, type CSSProperties } from 'react'
import { copy, type GalleryItem } from '../data/content'
import { allGalleryItems as items } from '../data/drawingGallery'
import { useSite } from '../lib/SiteContext'
import { CloseIcon } from '../components/Icons'
import { assetUrl } from '../data/projectVisuals'

// On narrow screens, adjacent drawings share a row in their natural proportions.
// Wide works get their own row. On desktop CSS lays out the same buttons as a grid.
const rows: GalleryItem[][] = []
for (const item of items) {
  const last = rows.at(-1)
  if (item.layout !== 'wide' && last?.length === 1 && last[0].layout !== 'wide') last.push(item)
  else rows.push([item])
}

export default function GalleryPage() {
  const { language, t } = useSite()
  const [selected, setSelected] = useState<GalleryItem | null>(null)
  const selectedIndex = selected ? items.indexOf(selected) : -1
  const step = (direction: number) => {
    if (selectedIndex >= 0 && items.length > 1) {
      setSelected(items[(selectedIndex + direction + items.length) % items.length])
    }
  }
  const dialog = useRef<HTMLDialogElement>(null)
  const gallery = useRef<HTMLDivElement>(null)
  useLayoutEffect(() => {
    const grid = gallery.current
    if (!grid) return

    const tiles = Array.from(grid.querySelectorAll<HTMLButtonElement>('.gallery-item'))
    const layout = () => {
      const style = getComputedStyle(grid)
      if (style.display !== 'grid' || !tiles.length) return
      const rowHeight = parseFloat(style.gridAutoRows)
      const gap = parseFloat(getComputedStyle(tiles[0]).marginBottom)
      const spans = tiles.map((tile) => Math.ceil((tile.getBoundingClientRect().height + gap) / rowHeight))
      tiles.forEach((tile, index) => { tile.style.gridRowEnd = `span ${spans[index]}` })
    }
    layout()
    const observer = new ResizeObserver(layout)
    tiles.forEach((tile) => observer.observe(tile))
    return () => observer.disconnect()
  }, [])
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
      <h1 className="visually-hidden">{t('Gallery', '画廊')}</h1>
      <div ref={gallery} className="gallery-grid">
        {rows.map(row => (
          <div key={row[0].id} className="gallery-row">
            {row.map(item => (
              <button
                key={item.id}
                className={`gallery-item gallery-item--${item.layout}`}
                style={{ '--drawing-ratio': item.width / item.height } as CSSProperties}
                type="button"
                onClick={() => setSelected(item)}
                aria-label={`${t('View', '查看')} ${copy(item.title, language)}`}
              >
                <img src={assetUrl(item.src)} alt={copy(item.alt, language)} width={item.width} height={item.height} loading="lazy" decoding="async" />
              </button>
            ))}
          </div>
        ))}
      </div>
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
            <div className={items.length > 1 ? "browse-frame browse-side-rails" : "browse-frame"}>
              <img className="browse-slide" src={assetUrl(selected.src)} alt={copy(selected.alt, language)} />
              {items.length > 1 && <>
                <button type="button" className="browse-arrow browse-prev" aria-label={t('Previous image', '上一张图片')} onClick={() => step(-1)} />
                <button type="button" className="browse-arrow browse-next" aria-label={t('Next image', '下一张图片')} onClick={() => step(1)} />
              </>}
            </div>
            <figcaption aria-live="polite" aria-atomic="true">{copy(selected.title, language)} · {selectedIndex + 1} / {items.length}</figcaption>
          </figure>
        )}
      </dialog>
    </div>
  )
}
