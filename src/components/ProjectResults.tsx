import type { PropsWithChildren } from 'react'
import { assetUrl } from '../data/projectVisuals'
import { ProjectZoomButton } from './ProjectImageZoom'

export function ResultsSection({ title, context, children }: PropsWithChildren<{ title: string; context: string }>) {
  return <section className="case-results" id="project-results" data-thread-chapter aria-labelledby="results-heading">
    <h2 id="results-heading">{title}</h2>
    <p className="result-context">{context}</p>
    {children}
  </section>
}

type FigureProps = {
  file: string
  width: number
  height: number
  title: string
  alt: string
  note?: string
}

export function ResultFigure({ file, width, height, title, alt, note }: FigureProps) {
  const src = assetUrl('projects/' + file)
  return <figure className="result-figure">
    <ProjectZoomButton src={src} caption={alt}>
      <img src={src} width={width} height={height} loading="lazy" decoding="async" alt={alt} />
    </ProjectZoomButton>
    <figcaption><strong>{title}</strong>{note && <span>{note}</span>}</figcaption>
  </figure>
}

export function ResultsTable({ caption, columns, rows }: { caption: string; columns: string[]; rows: string[][] }) {
  return <div className="result-table" role="region" aria-label={caption} tabIndex={0}>
    <table>
      <caption>{caption}</caption>
      <thead><tr>{columns.map(column => <th scope="col" key={column}>{column}</th>)}</tr></thead>
      <tbody>{rows.map(([label, ...values]) => <tr key={label}>
        <th scope="row">{label}</th>
        {values.map((value, index) => <td key={columns[index + 1]}>{value}</td>)}
      </tr>)}</tbody>
    </table>
  </div>
}
