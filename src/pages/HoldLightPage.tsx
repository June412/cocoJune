import ProjectFacts from '../components/ProjectFacts'
import { holdLightPaper } from '../data/content'
import { assetUrl } from '../data/projectVisuals'
import PortfolioIcon from '../components/PortfolioIcon'
import { ProjectZoomButton } from '../components/ProjectImageZoom'
import ProjectOpening from '../components/ProjectOpening'
import { ProjectSketch } from '../components/ProjectProcess'
import { useSite } from '../lib/SiteContext'
import { HoldLightResults } from './ProjectFindings'
import './holdlight.css'

const workflowFigure = assetUrl('projects/holdlight/paper-figure-1.webp')
const conferencePhoto = assetUrl('projects/holdlight/conference-photo.png')

export default function HoldLightPage() {
  const { t } = useSite()
  const news = t(
    'https://www.xjtlu.edu.cn/en/news/2026/12/students-develop-a-new-way-to-guide-visually-impaired-climbers',
    'https://www.xjtlu.edu.cn/zh/news/2026/11/shizhangpanyanshangdinghui',
  )
  const figureAlt = t(
    'A climber photographs the wall. Two wall diagrams show the detected holds and the selected route. On the wall, the climber hears the next move.',
    '攀岩者先用手机拍摄岩壁。中间两幅图分别显示识别出的岩点和选定路线。上墙后，攀岩者听取下一步提示。',
  )
  const conferenceCaption = t(
    'Junyan He and Chenyu Du at the conference presentation on HoldLight.',
    'Junyan He 和 Chenyu Du 在 HoldLight 会议报告现场。',
  )
  return (
    <article className="graphics-report holdlight-page">
      <a className="eyebrow" href="#/projects/category/research">← {t('Interaction', '交互设计')}</a>
      <ProjectOpening id="holdlight-demo" project="holdlight" title="HoldLight">
        <p>{t(
          'HoldLight began as a group project in my third-year Human-Centric Computing course at XJTLU. Working with Dr Yue Li, we designed a mobile system that lets blind and low-vision climbers preview a route by ear and hear short directions to the next hold.',
          '大三下学期，我和同学在西交利物浦大学的人机交互课程（Human-Centric Computing）中开始了 HoldLight 项目。在李月老师的指导下，我们为盲人和低视力攀岩者设计了一套手机引导系统，让他们在上墙前听懂路线，攀爬时听取下一处岩点的方位。',
        )}</p>
        <ProjectFacts id="holdlight" />
        <h3>{t('Project resources', '项目资料')}</h3>
        <nav className="holdlight-resources" aria-label={t('Project resources', '项目资料')}>
          <a className="holdlight-resource" href="https://github.com/Yuuu-05/HoldLight" target="_blank" rel="noreferrer">
            <PortfolioIcon id="github" />
            <span>GitHub</span>
          </a>
          <a className="holdlight-resource" href="https://yuuu-05.github.io/CPT208-ClimbProject-C2-4/" target="_blank" rel="noreferrer">
            <PortfolioIcon id="research" />
            <span>{t('Portfolio', '作品集')}</span>
          </a>
          <a className="holdlight-resource" href={assetUrl('projects/holdlight/poster.pdf')} download="HoldLight-Poster.pdf" aria-label={t('Download poster (PDF)', '下载海报（PDF）')}>
            <ProjectSketch name="poster-sheet" />
            <span>{t('Poster (PDF)', '海报（PDF）')}</span>
          </a>
          <a className="holdlight-resource" href={holdLightPaper.url} target="_blank" rel="noreferrer">
            <ProjectSketch name="research-paper" />
            <span>{t('View paper', '查看论文')}</span>
          </a>
          <a className="holdlight-resource" href={news} target="_blank" rel="noreferrer">
            <ProjectSketch name="campus-panorama" />
            <span>{t('XJTLU News', '西浦新闻报道')}</span>
          </a>
        </nav>
      </ProjectOpening>
      <div className="report-transcript">
        <section aria-labelledby="holdlight-overview" className="study-section holdlight-guidance">
          <h2 id="holdlight-overview" data-thread-chapter>{t('Route guidance', '路线引导')}</h2>
          <figure className="holdlight-paper-figure">
            <ProjectZoomButton src={workflowFigure} caption={figureAlt}>
              <img src={workflowFigure} width="1521" height="777" loading="lazy" decoding="async" alt={figureAlt} />
            </ProjectZoomButton>
            <figcaption>
              {t('From wall capture to an audio preview and on-wall guidance.', '从拍摄岩壁、收听路线预览，到上墙后听取引导。')}{' '}
              <a href="https://arxiv.org/html/2610.13445v1#S0.F1" target="_blank" rel="noreferrer">{t('Du et al., ASSETS ’26, Fig. 1', '杜晨予等，ASSETS ’26 论文图 1')}</a>
              {' · '}<a href="https://creativecommons.org/licenses/by/4.0/" target="_blank" rel="noreferrer">CC BY 4.0</a>
            </figcaption>
          </figure>
          <ol className="holdlight-route-steps" aria-label={t('Route guidance workflow', '路线引导流程')}>
            <li><strong>{t('Scan the wall.', '拍摄岩壁。')}</strong>{' '}{t('Take a photo with the phone so HoldLight can locate the holds. Retake it if part of the wall is missing.', '用手机拍下岩壁，系统标出岩点。画面不完整时可以重拍。')}</li>
            <li><strong>{t('Confirm the route.', '确认路线。')}</strong>{' '}{t('Review the suggested route and correct any misidentified holds before confirming it.', '核对系统建议的路线，修正识别有误的岩点，再确认路线。')}</li>
            <li><strong>{t('Listen before climbing.', '上墙前听路线。')}</strong>{' '}{t('Hear the start, finish and main turns first. Choose a section to hear a particular move in more detail.', '先听起点、终点和主要转向，再选择某一段，细听其中的动作。')}</li>
            <li><strong>{t('Find the next hold.', '听取下一岩点方位。')}</strong>{' '}{t('A phone facing the wall tracks movement. A brief cue gives the hand or foot, clock direction and distance. The system stays quiet while the climber moves smoothly.', '架在岩壁前的手机跟踪动作。短提示说明用哪只手或脚、几点钟方向和大致距离。动作顺畅时，系统保持安静。')}</li>
            <li><strong>{t('Recover when unsure.', '不确定时重新定位。')}</strong>{' '}{t('The climber can repeat a cue, ask for detail, pause or call a guide. If tracking fails, HoldLight suspends specific directions. A person oversees safety throughout.', '攀岩者可要求重复、补充细节、暂停或请求人工引导。跟踪失效时，系统暂停具体方位提示，全程由现场人员负责安全保护。')}</li>
          </ol>
        </section>
        <section aria-labelledby="holdlight-role" className="study-section holdlight-role">
          <h2 id="holdlight-role" data-thread-chapter>{t('My role', '我的职责')}</h2>
          <ul>
            <li><strong>{t('Interface & front end', '界面与前端')}</strong> · {t('I led UI design and built the React and TypeScript screens for wall scanning, route preview and in-climb guidance.', '我主导 UI 设计，用 React 和 TypeScript 开发岩壁扫描、路线预览和攀爬引导界面。')}</li>
            <li><strong>{t('User studies', '用户实验')}</strong> · {t('I helped with user testing and a survey of 11 blind and low-vision climbers about how they prepare for a route and what guidance they want on the wall.', '我参与用户测试，并参与了对 11 位盲人及低视力攀岩者的问卷调查，了解他们如何预习路线、上墙时需要哪些提示。')}</li>
            <li><strong>{t('Hold-colour recognition', '岩点颜色识别')}</strong> · {t('I contributed to a classifier that combines HSV colour rules with a 55-feature neural network to distinguish white, black and other holds.', '我参与岩点颜色分类，将 HSV 颜色规则与使用 55 项特征的神经网络结合，区分白色、黑色和其他颜色岩点。')}</li>
            <li><strong>{t('Course portfolio & poster', '课程作品集与海报')}</strong> · {t('I produced both to document the user research, interface iterations and working prototype.', '我制作了作品集与海报，记录用户研究、界面迭代和原型实现。')}</li>
          </ul>
          <figure className="holdlight-conference-photo">
            <ProjectZoomButton src={conferencePhoto} caption={conferenceCaption}>
              <img src={conferencePhoto} width="437" height="327" loading="lazy" decoding="async"
                alt={t('An audience member raises a hand as the team stands beside the HoldLight slides.', '团队站在 HoldLight 报告的投影幕旁，一位听众举手提问。')} />
            </ProjectZoomButton>
            <figcaption>{conferenceCaption}</figcaption>
          </figure>
        </section>
        <HoldLightResults />
      </div>
    </article>
  )
}
