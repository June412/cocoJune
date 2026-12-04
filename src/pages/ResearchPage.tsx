import { projects, publications, copy, formatProjectPeriod } from '../data/content'
import { useSite } from '../lib/SiteContext'
import PublicationList from '../components/PublicationList'
import { Arrow } from '../components/Icons'

type ResearchTopic = {
  id: string
  title: string
  period?: string
  description?: string
  href?: string
}

export default function ResearchPage() {
  const { language, t } = useSite()
  const topics: ResearchTopic[] = [
    ...projects.filter(project => project.category === 'research').map(project => ({
      id: project.id,
      title: project.title,
      period: formatProjectPeriod(project.period, language),
      description: copy(project.description, language),
      href: `#/projects/${project.id}`,
    })),
    {
      id: 'robotic-grasp-detection',
      title: t('Robotic Grasp Detection', '机器人抓取检测'),
      period: formatProjectPeriod('08.2025 — 04.2026', language),
      description: t(
        'Supported RGB data collection, experimental calibration, parameter tuning, and debugging for real-time robotic grasp detection.',
        '参与实时机器人抓取检测的 RGB 数据采集、实验标定、参数调整与系统调试。',
      ),
    },
    {
      id: 'skeleton-action-recognition',
      title: t('Skeleton-based Action Recognition', '基于骨架的动作识别'),
    },
  ]

  return (
    <div className="wrapper page-content">
      <h1 className="visually-hidden">{t('Research', '研究')}</h1>
      <section className="research-experiences" aria-labelledby="experience-title">
        <div className="section-heading">
          <h2 id="experience-title">{t('Research experience & publications', '研究经历与论文')}</h2>
        </div>
        {topics.map(topic => {
          const papers = publications.filter(paper => paper.researchTopic === topic.id)
          return (
            <article className="research-row" key={topic.id} aria-labelledby={'research-' + topic.id}>
              {topic.period && <p className="eyebrow">{topic.period}</p>}
              <h3 id={'research-' + topic.id}>{topic.href
                ? <a href={topic.href}>{topic.title} <Arrow diagonal /></a>
                : topic.title}</h3>
              {topic.description && <p className="research-description">{topic.description}</p>}
              {papers.length > 0 && <PublicationList papers={papers} />}
            </article>
          )
        })}
      </section>
    </div>
  )
}
