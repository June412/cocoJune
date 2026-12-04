import { ProjectZoomButton } from '../../components/ProjectImageZoom'
import { oldHouseAsset } from './media'

const threeByTwo = new Set(['journal', 'lamp-lit', 'morning-door', 'silent-cues'])

export default function Still({ file, alt, caption, className }: {
  file: string; alt: string; caption?: string; className?: string
}) {
  const src = oldHouseAsset(file + '.webp')
  return <figure className={className}>
    <ProjectZoomButton src={src} caption={alt}>
      <img src={src} width="1200" height={threeByTwo.has(file) ? 800 : 675} alt={alt} loading="lazy" decoding="async" />
    </ProjectZoomButton>
    {caption && <figcaption>{caption}</figcaption>}
  </figure>
}
