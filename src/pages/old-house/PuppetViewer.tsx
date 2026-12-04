import { useEffect, useRef, useState } from 'react'
import { useSite } from '../../lib/SiteContext'
import { oldHouseAsset } from './media'
import type { mountPuppet } from './puppetStage'

type Stage = NonNullable<Awaited<ReturnType<typeof mountPuppet>>>

export default function PuppetViewer() {
  const { t } = useSite()
  const canvas = useRef<HTMLCanvasElement>(null)
  const stage = useRef<Stage | null>(null)
  const [ready, setReady] = useState(false)
  const [zoom, setZoom] = useState(1)
  const [spinning, setSpinning] = useState(() => !matchMedia('(prefers-reduced-motion: reduce)').matches)
  useEffect(() => {
    const surface = canvas.current!
    const controller = new AbortController()
    const motion = matchMedia('(prefers-reduced-motion: reduce)')
    function unavailable() {
      controller.abort()
      stage.current = null
      setReady(false)
    }
    const proximity = new IntersectionObserver(entries => {
      if (!entries.some(entry => entry.isIntersecting)) return
      proximity.disconnect()
      void import('./puppetStage').then(({ mountPuppet }) => mountPuppet(surface, controller.signal, unavailable)).then(result => {
        if (controller.signal.aborted || !result) return
        stage.current = result
        result.spin(!motion.matches)
        setSpinning(!motion.matches)
        setReady(true)
      }).catch(() => { if (!controller.signal.aborted) unavailable() })
    }, { rootMargin: '350px' })
    proximity.observe(surface)
    motion.addEventListener('change', () => {
      stage.current?.spin(!motion.matches)
      setSpinning(!motion.matches)
    }, { signal: controller.signal })
    return () => { proximity.disconnect(); controller.abort(); stage.current = null }
  }, [])
  function changeZoom(delta: number) {
    const next = Math.max(.8, Math.min(1.25, Math.round((zoom + delta) * 100) / 100))
    stage.current?.zoom(next)
    setZoom(next)
  }
  return <figure className="oh-puppet">
    <div className="oh-puppet-stage">
      <img src={oldHouseAsset('protagonist-fallback.png')} width="600" height="640" hidden={ready}
        alt={t('A miniature girl with a dark top bun, orange headband and shoes, grey-blue sweater and navy trousers.', '迷你女孩挽着深棕色发髻，戴橘红发带，身穿灰蓝毛衣、藏青长裤和橘色运动鞋。')} />
      <canvas ref={canvas} className={ready ? 'is-ready' : ''} tabIndex={ready ? 0 : -1} role="img"
        aria-label={t('Rotatable puppet. Drag horizontally or use the left and right arrow keys.', '可旋转的木偶。横向拖动，或按左右方向键转动。')}
        onKeyDown={event => {
          if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') return
          event.preventDefault()
          stage.current?.rotate(event.key === 'ArrowLeft' ? -.25 : .25)
        }} />
    </div>
    <figcaption>{ready ? t('Drag to rotate · 55 mm miniature scale', '拖动旋转 · 55 毫米微缩木偶') : t('55 mm miniature scale', '55 毫米微缩木偶')}</figcaption>
    {ready && <div className="oh-viewer-tools" role="group" aria-label={t('Character view', '角色视图')}>
      <button type="button" aria-label={t('Zoom out', '缩小')} title={t('Zoom out', '缩小')} disabled={zoom <= .8} onClick={() => changeZoom(-.1)}>−</button>
      <button type="button" aria-label={t('Zoom in', '放大')} title={t('Zoom in', '放大')} disabled={zoom >= 1.25} onClick={() => changeZoom(.1)}>＋</button>
      <button type="button" aria-label={t('Reset view', '复位')} title={t('Reset view', '复位')} onClick={() => { stage.current?.reset(); setZoom(1) }}>↺</button>
      <button type="button" aria-pressed={spinning} aria-label={t('Auto rotation', '自动旋转')} title={spinning ? t('Pause rotation', '暂停旋转') : t('Resume rotation', '继续旋转')}
        onClick={() => { stage.current?.spin(!spinning); setSpinning(!spinning) }}>{spinning ? 'Ⅱ' : '▷'}</button>
    </div>}
  </figure>
}
