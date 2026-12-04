import { copy, projects } from '../data/content'
import { useSite } from '../lib/SiteContext'
import PublicationList from '../components/PublicationList'
import ResearchDetails from '../components/ResearchDetails'
import { Arrow } from '../components/Icons'

export default function ResearchPage() {
  const { language, t } = useSite()
  return (
    <div className="wrapper page-content research-page">
      <section aria-labelledby="publications-title">
        <h1 id="publications-title">{t('Publications', '研究论文')}</h1>
        <PublicationList />
      </section>
      <section className="research-projects" aria-labelledby="research-projects-title">
        <h2 id="research-projects-title">{t('Project briefs', '项目简介')}</h2>
        <ul className="research-project-list">
          {projects.filter(project => project.category === 'research').map(project => (
            <li key={project.id}>
              <h3><a href={`#/projects/${project.id}`}>{project.title}<Arrow /></a></h3>
              <p>{copy(project.description, language)}</p>
              <ResearchDetails supervisors={project.supervisors} period={project.period} />
            </li>
          ))}
        </ul>
      </section>
    </div>
  )
}
