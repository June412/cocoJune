import { copy, projectIndex, workCategories } from '../data/content'
import { useSite } from '../lib/SiteContext'
import ProjectCard from '../components/ProjectCard'

export function ProjectsPage() {
  const { language, t } = useSite()
  return (
    <div className="wrapper page-content">
      <h1 className="visually-hidden">{t('Works', '项目')}</h1>
      {workCategories.map((group) => (
        <section className="work-group" key={group.id} aria-labelledby={`category-${group.id}`}>
          <h2 className="category-heading" id={`category-${group.id}`}>
            {copy(group.label, language)}
          </h2>
          <div className="project-index">
            {projectIndex
              .filter((project) => project.category === group.id)
              .map((project) => (
                <ProjectCard key={project.id} project={project} />
              ))}
          </div>
        </section>
      ))}
    </div>
  )
}
