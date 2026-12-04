import { copy, researchStudies, type ResearchStudy } from '../data/content'
import { useSite } from '../lib/SiteContext'
import PublicationList from '../components/PublicationList'
import ResearchDetails from '../components/ResearchDetails'
import { Arrow } from '../components/Icons'

function StudySection({ id, title, studies }: { id: string; title: string; studies: ResearchStudy[] }) {
  const { language } = useSite()
  return (
    <section id={id} className="research-projects" aria-labelledby={`${id}-title`}>
      <h2 id={`${id}-title`}>{title}</h2>
      <ul className="research-project-list">
        {studies.map(study => {
          const name = copy(study.title, language)
          return (
            <li key={study.title.en}>
              <div>
                <h3>{study.projectId ? <a href={`#/projects/${study.projectId}`}>{name}<Arrow /></a> : name}</h3>
                <p>{copy(study.summary, language)}</p>
              </div>
              <ResearchDetails supervisors={study.supervisors} period={study.period} approximatePeriod={study.approximatePeriod} />
            </li>
          )
        })}
      </ul>
    </section>
  )
}

export default function ResearchPage() {
  const { t } = useSite()
  return (
    <div className="wrapper page-content research-page">
      <h1 className="visually-hidden">{t('Research', '研究')}</h1>
      <section id="publications" className="research-publications" aria-labelledby="publications-title">
        <h2 id="publications-title">{t('Publications', '研究论文')}</h2>
        <PublicationList />
      </section>
      <StudySection id="selected-research" title={t('Selected Research', '精选研究')} studies={researchStudies.filter(study => !study.ongoing)} />
      <StudySection id="ongoing-research" title={t('Ongoing Research', '进行中的研究')} studies={researchStudies.filter(study => study.ongoing)} />
    </div>
  )
}
