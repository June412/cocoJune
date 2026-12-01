import type { ReactNode } from 'react'
import { ProjectZoomButton } from '../../components/ProjectImageZoom'
import { assetUrl } from '../../data/projectVisuals'
import { plateSizes, type PlateName } from './plateSizes'

export function Chapter({ id, title, children }: { id: string; title: string; children: ReactNode }) {
  return <section id={id} className="study-section sips-chapter" data-thread-chapter aria-labelledby={id + '-heading'}>
    <h2 id={id + '-heading'}>{title}</h2>
    {children}
  </section>
}

export function Plate({ name, alt }: { name: PlateName; alt: string }) {
  const src = assetUrl('projects/between-sips/plates/' + name + '.webp')
  const [width, height] = plateSizes[name]
  return <ProjectZoomButton src={src} caption={alt}>
    <img src={src} width={width} height={height} alt={alt} loading="lazy" decoding="async" />
  </ProjectZoomButton>
}

type Scene = { image: PlateName; title: string; detail: string; alt: string }

export function SceneSequence({ label, scenes }: { label: string; scenes: Scene[] }) {
  return <ol className="sips-scenes player-loop" aria-label={label} role="list">
    {scenes.map(({ image, title, detail, alt }) => <li key={image}>
      <Plate name={image} alt={alt} />
      <strong>{title}</strong>
      <p>{detail}</p>
    </li>)}
  </ol>
}

type TableRow = readonly [string, ...string[]]

export function CaseTable({ headers, rows, caption }: { headers: string[]; rows: TableRow[]; caption: string }) {
  return <div className="report-table sips-table">
    <table>
      <caption>{caption}</caption>
      <thead><tr>{headers.map(heading => <th key={heading} scope="col">{heading}</th>)}</tr></thead>
      <tbody>{rows.map(([name, ...cells]) => <tr key={name}>
        <th scope="row">{name}</th>
        {cells.map((cell, index) => <td key={index}>
          <span className="sips-cell-label" aria-hidden="true">{headers[index + 1]}</span>{cell}
        </td>)}
      </tr>)}</tbody>
    </table>
  </div>
}
