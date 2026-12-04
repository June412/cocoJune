import { publications } from '../data/content'
import { Arrow } from './Icons'

export default function PublicationList() {
  return (
    <ul className="publication-list">
      {publications.map(paper => (
        <li key={paper.url}>
          <p className="publication-venue" lang="en">{paper.venue}</p>
          <h3 className="publication-title" lang="en">
            <a href={paper.url} target="_blank" rel="noreferrer">{paper.title}<Arrow diagonal /></a>
          </h3>
          <p className="publication-authors" lang="en">
            {paper.authors.split(', ').map((author, index) => (
              <span key={author}>{index > 0 && ', '}{author === 'Junyan He' ? <strong>{author}</strong> : author}</span>
            ))}
          </p>
        </li>
      ))}
    </ul>
  )
}
