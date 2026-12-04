import { createContext, useContext, useId, useRef, useState, type PropsWithChildren, type ReactElement } from 'react'
import { useSite } from '../lib/SiteContext'
import './project-image-zoom.css'

type ZoomImage = { caption: string } & ({ src: string } | { graphic: ReactElement })
type ZoomGallery = { images: readonly ZoomImage[]; index: number }
const ZoomContext = createContext<((gallery: ZoomGallery) => void) | null>(null)

export function ProjectImageZoomProvider({ children }: PropsWithChildren) {
  const { t } = useSite()
  const captionId = useId()
  const dialog = useRef<HTMLDialogElement>(null)
  const [gallery, setGallery] = useState<ZoomGallery | null>(null)
  const image = gallery?.images[gallery.index]
  const isGroup = gallery !== null && gallery.images.length > 1

  function openImages(selected: ZoomGallery) {
    setGallery(selected)
    dialog.current?.showModal()
  }

  function move(direction: number) {
    setGallery(current => current && {
      ...current,
      index: (current.index + direction + current.images.length) % current.images.length,
    })
  }

  const visual = image && ('src' in image ? <img src={image.src} alt={image.caption} /> : image.graphic)
  return <ZoomContext.Provider value={openImages}>
    {children}
    <dialog className="project-lightbox" ref={dialog} aria-labelledby={captionId}
      onClose={() => setGallery(null)}
      onKeyDown={event => {
        if (!isGroup || event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return
        if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') return
        event.preventDefault()
        move(event.key === 'ArrowLeft' ? -1 : 1)
      }}
      onClick={event => { if (event.target === event.currentTarget) dialog.current?.close() }}>
      {image && <figure>
        <div className="project-lightbox-actions">
          <button type="button" autoFocus onClick={() => dialog.current?.close()}>{t('Close', '关闭')}</button>
        </div>
        {isGroup ? <div className="browse-frame browse-side-rails project-lightbox-gallery">
          <button className="browse-arrow browse-prev" type="button" onClick={() => move(-1)} aria-label={t('Previous image', '上一张图片')} />
          <div className="browse-slide">{visual}</div>
          <button className="browse-arrow browse-next" type="button" onClick={() => move(1)} aria-label={t('Next image', '下一张图片')} />
        </div> : visual}
        <figcaption id={captionId} aria-live="polite">
          {isGroup && <span>{gallery.index + 1} / {gallery.images.length} · </span>}{image.caption}
        </figcaption>
      </figure>}
    </dialog>
  </ZoomContext.Provider>
}

type ZoomButtonProps = PropsWithChildren<(ZoomImage | ZoomGallery) & { className?: string; label?: string }>

export function ProjectZoomButton({ className, label, children, ...item }: ZoomButtonProps) {
  const open = useContext(ZoomContext)
  const { t } = useSite()
  const gallery = 'images' in item ? item : { images: [item], index: 0 }
  const image = gallery.images[gallery.index]
  return <button type="button" className={['project-zoom-button', className].filter(Boolean).join(' ')}
    aria-haspopup="dialog" aria-label={label ?? (t('Enlarge image', '放大图片') + ' · ' + image.caption)}
    onClick={() => open?.(gallery)}>{children}</button>
}
