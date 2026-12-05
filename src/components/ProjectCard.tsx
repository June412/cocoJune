import { copy, type ProjectEntry } from '../data/content'
import { useSite } from '../lib/SiteContext'
import { Arrow } from './Icons'
import ProjectIllustration from './ProjectIllustration'
import ProjectPreview from './ProjectPreview'
import { projectDetailUrl } from '../data/projectRoutes'

export default function ProjectCard({ project }: { project: ProjectEntry }) {
  const { language } = useSite()
  const detailUrl = projectDetailUrl(project.id, language)
  const titleId = `project-${project.id}`
  const lastWordStart = project.title.lastIndexOf(' ') + 1
  return (
    <article className="project-entry" aria-labelledby={titleId}>
      <a className="report-cover-link" href={detailUrl} aria-labelledby={titleId} tabIndex={-1}>
        <ProjectPreview id={project.id} title={project.title} />
      </a>
      <div className="project-caption">
        <h3 id={titleId} lang="en">
          <a href={detailUrl}>
            {project.title.slice(0, lastWordStart)}
            <span className="project-title-end">{project.title.slice(lastWordStart)}<Arrow /></span>
          </a>
        </h3>
        <ul className="project-keywords" role="list">
          {project.keywords.map(keyword => <li key={keyword.en}>{copy(keyword, language)}</li>)}
        </ul>
      </div>
      <ProjectIllustration id={project.id} />
    </article>
  )
}
