import { ProjectZoomButton } from '../../components/ProjectImageZoom'
import { assetUrl } from '../../data/projectVisuals'

const plateSizes: Record<string, [number, number]> = {
  'card/Im2.png': [1438, 808],
  'card/Im3.png': [138, 85],
  'card/Im4.png': [122, 89],
  'card/Im5.png': [1439, 807],
  'card/Im6.png': [203, 129],
  'card/Im7.png': [189, 125],
  'card/Im8.png': [319, 53],
  'card/Im9.png': [1419, 306],
  'card/Im10.png': [202, 63],
  'card/Im11.png': [341, 135],
  'card/Im12.png': [1437, 804],
  'card/Im13.jpg': [1940, 1078],
  'travel/Im2.jpg': [2547, 1024],
  'travel/Im3.jpg': [3600, 900],
  'travel/Im4.png': [1800, 900],
  'travel/Im5.jpg': [3600, 900],
  'travel/Im6.jpg': [1440, 1080],
  'travel/Im7.jpg': [1440, 1080],
  'travel/Im8.jpg': [1621, 1080],
  'travel/Im9.jpg': [1870, 302],
  'travel/Im10.jpg': [1440, 1080],
  'travel/Im11.jpg': [3143, 650],
  'travel/Im12.jpg': [2382, 1079],
}

type Props = {
  folder: 'card' | 'travel'
  files: string[]
  caption: string
  labels?: string[]
  description?: string
  compact?: boolean
}

export default function ReportFigure({ folder, files, caption, labels, description, compact }: Props) {
  const images = files.map((file, index) => ({
    src: assetUrl(`projects/reports/${folder}/${file}`),
    caption: labels?.[index] ?? description ?? caption,
    size: plateSizes[`${folder}/${file}`],
  }))
  return <figure className={compact ? 'report-figure report-figure--compact' : 'report-figure'}>
    <div className="report-plates">{images.map((image, index) => <div key={image.src}>
      <ProjectZoomButton images={images} index={index}>
        <img loading="lazy" src={image.src} width={image.size?.[0]} height={image.size?.[1]} alt={image.caption} />
      </ProjectZoomButton>
      {labels && <small>{labels[index]}</small>}
    </div>)}</div>
    <figcaption>{caption}</figcaption>
  </figure>
}
