import type { publications } from '../data/content'
import { Arrow } from './Icons'

export default function PublicationList({ papers }: { papers: typeof publications }) {
  return (
    <ul className="publication-list">
      {papers.map(paper => (
        <li key={paper.id}>
          <p className="eyebrow">{paper.id} · {paper.venue}</p>
          <a className="publication-title" href={paper.url} target="_blank" rel="noreferrer">
            {paper.title}<Arrow diagonal />
          </a>
          <p className="publication-authors">
            {paper.authors.split(', ').map((author, index) => (
              <span key={author}>{index > 0 && ', '}{author === 'Junyan He' ? <strong>{author}</strong> : author}</span>
            ))}
          </p>
        </li>
      ))}
    </ul>
  )
}
