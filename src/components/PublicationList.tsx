import { copy, publications } from '../data/content'
import { useSite } from '../lib/SiteContext'
import { Arrow } from './Icons'
import ResearchDetails from './ResearchDetails'

export default function PublicationList() {
  const { language } = useSite()
  return (
    <ul className="publication-list">
      {publications.map(paper => (
        <li key={paper.url}>
          <p className="publication-venue" lang="en">{paper.venue}</p>
          <h2 className="publication-title" lang="en">
            <a href={paper.url} target="_blank" rel="noreferrer">{paper.title}<Arrow diagonal /></a>
          </h2>
          <p className="publication-authors" lang="en">
            {paper.authors.split(', ').map((author, index) => (
              <span key={author}>{index > 0 && ', '}{author === 'Junyan He' ? <strong>{author}</strong> : author}</span>
            ))}
          </p>
          <p className="publication-summary">{copy(paper.summary, language)}</p>
          <ResearchDetails supervisors={paper.supervisors} period={paper.period} approximatePeriod={paper.approximatePeriod} />
        </li>
      ))}
    </ul>
  )
}
