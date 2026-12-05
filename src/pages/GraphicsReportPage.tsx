import ProjectFacts from '../components/ProjectFacts'
import ProjectBackLink from '../components/ProjectBackLink'
import { reportIntroductions, type ReportId } from '../data/graphicsReports'
import { copy } from '../data/content'
import PortfolioIcon from '../components/PortfolioIcon'
import { projectVisuals } from '../data/projectVisuals'
import ProjectOpening from '../components/ProjectOpening'
import { useSite } from '../lib/SiteContext'
import GreetingCardReport from './reports/GreetingCardReport'
import CyberTravelReport from './reports/CyberTravelReport'
import { CyberTravelResults, GreetingCardResults } from './ProjectFindings'

export default function GraphicsReportPage({ id, title }: { id: ReportId; title: string }) {
  const { t, language } = useSite()
  const visual = projectVisuals[id]
  const isCard = id === 'opengl-2d-greeting-card'
  const [introduction, designNotes] = reportIntroductions[id]
  return <article className="graphics-report coursework-report">
    <ProjectBackLink category="tools" />
    <ProjectOpening id="project-film" project={id} title={title}>
      <p>{copy(introduction, language)}</p>
      <ProjectFacts id={id} />
      <p>{copy(designNotes, language)}</p>
      {visual.link && <a className="text-link" href={visual.link.href} target="_blank" rel="noreferrer"><PortfolioIcon id="github" /> GitHub ↗</a>}
    </ProjectOpening>
    <div className="report-transcript coursework-prose">
      <p className="report-handoff">{t('Below is my original project report, with the figures from the submission.', '以下是我的项目报告，配图沿用提交时的版本。')}</p>
      <div className="report-body" lang={language === 'zh' ? 'zh-CN' : 'en'}>{isCard ? <GreetingCardReport /> : <CyberTravelReport />}</div>
      {isCard ? <GreetingCardResults /> : <CyberTravelResults />}
    </div>
    <a className="text-link" href="#/projects/category/tools">← {t('Back to graphics & tools', '返回图形与工具')}</a>
  </article>
}
