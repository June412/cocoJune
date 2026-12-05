import ProjectFacts from '../components/ProjectFacts'
import ProjectBackLink from '../components/ProjectBackLink'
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
const previewFigure = assetUrl('projects/holdlight/layered-preview.webp')

const researchQuestions = [
  {
    id: 'RQ1',
    en: 'What makes indoor routes hard for blind and low-vision climbers to read? What guidance do they want, and how do they judge whether it helps?',
    zh: '盲人和低视力攀岩者读线时会遇到哪些困难？他们想要怎样的引导，又怎样判断它是否有用？',
  },
  {
    id: 'RQ2',
    en: 'How can a phone help climbers learn a route before leaving the ground and locate the next hold on the wall?',
    zh: '手机怎样帮助攀岩者在上墙前了解路线，并在攀爬中找到下一处岩点？',
  },
  {
    id: 'RQ3a',
    en: 'Compared with on-demand human guidance in our indoor study, how well does HoldLight help climbers understand the route and regain their bearings when the next hold is unclear?',
    zh: '在受控实验中，同一位攀岩者分别使用 HoldLight 和按需人工引导时，理解路线、重新找到下一处岩点的表现有何不同？',
  },
  {
    id: 'RQ3b',
    en: 'How much control do climbers feel in each condition, and how often does someone need to step in to clarify the route?',
    zh: '两种方式下，攀岩者觉得自己有多大主动权？需要同伴介入说明路线的次数又有何不同？',
  },
]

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
  const previewAlt = t(
    'A climber previews the entire route on a phone. The route splits into sections, then a close-up shows the move between two selected holds.',
    '攀岩者在手机上预览整条路线。中图将路线分为几段，右图放大了两个岩点之间的一次移动。',
  )
  return (
    <article className="graphics-report holdlight-page">
      <ProjectBackLink category="research" />
      <ProjectOpening id="holdlight-demo" project="holdlight" title="HoldLight">
        <p>{t(
          'HoldLight began as a group project in my third-year Human-Centric Computing course at XJTLU. Working with Dr Yue Li, we designed a mobile system that lets blind and low-vision climbers preview a route by ear and hear short directions to the next hold.',
          '大三下学期，我和同学在西交利物浦大学的人机交互课程（Human-Centric Computing）中开始了 HoldLight 项目。在李月老师的指导下，我们为盲人和低视力攀岩者设计了一套手机引导系统，让他们在上墙前听懂路线，攀爬时听取下一处岩点的方位。',
        )}</p>
        <ProjectFacts id="holdlight" />
      </ProjectOpening>
      <div className="holdlight-resource-block">
        <h3 id="holdlight-resources-title">{t('Project resources', '项目资料')}</h3>
        <nav className="holdlight-resources" aria-labelledby="holdlight-resources-title">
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
      </div>
      <div className="report-transcript">
        <section id="holdlight-abstract" data-thread-chapter aria-labelledby="holdlight-abstract-title" className="study-section">
          <h2 id="holdlight-abstract-title" data-project-icon="research-paper">{t('Paper abstract', '论文摘要')}</h2>
          <p>{t(
            'Indoor climbing creates access barriers for blind and low-vision (BLV) climbers because route understanding and in-climb next-hold localization are typically visually mediated and socially dependent. We present HoldLight, a workflow-centered accessibility system combining layered pre-climb route preview, concise real-time next-hold cueing, and explicit fallback under uncertainty.',
            '在室内攀岩中，理解路线和寻找下一处岩点通常依赖视觉，盲人和低视力攀岩者因而常需他人协助。我们提出了 HoldLight，一套围绕攀岩流程设计的无障碍系统。它在上墙前提供分层路线预览，在攀爬时实时给出简短的下一岩点提示，并在引导信息不确定时提供明确的后备方案。',
          )}</p>
          <p>{t(
            'We grounded the design through formative inquiry with BLV climbers, refined the interaction via pilot testing, and conducted a controlled within-subjects evaluation comparing HoldLight with a controlled on-demand human-support condition derived from current support practices. Findings provide initial evidence that structured support can improve pre-climb route understanding, support recovery from next-hold uncertainty, and reduce immediate human re-entry for routine route-information clarification under controlled conditions. HoldLight contributes a bounded accessibility workflow, demonstrating where structured route-information is helpful, where explicit fallback is necessary, and how technical assistance can integrate with retained human safety oversight.',
            '设计以对盲人和低视力攀岩者的前期调研为基础，并通过预试改进交互。在受控实验中，同一批参与者分别使用 HoldLight 和参考现有做法设置的按需人工引导。初步结果表明，结构化引导有助于攀岩者在上墙前理解路线，在找不到下一岩点时重新定位，并减少为确认常规路线信息而立即求助的次数。HoldLight 界定了这套辅助流程的适用范围，说明哪些环节适合提供结构化路线信息、何时需要启动后备方案，以及如何在保留人工安全监督的同时使用技术辅助。',
          )}</p>
        </section>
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
        <section id="holdlight-questions" data-thread-chapter aria-labelledby="holdlight-questions-title" className="study-section">
          <h2 id="holdlight-questions-title">{t('Research questions', '研究问题')}</h2>
          <dl className="holdlight-questions">
            {researchQuestions.map(({ id, en, zh }) => (
              <div key={id}><dt lang="en">{id}</dt><dd>{t(en, zh)}</dd></div>
            ))}
          </dl>
        </section>
        <section id="holdlight-design" data-thread-chapter aria-labelledby="holdlight-design-title" className="study-section holdlight-design">
          <h2 id="holdlight-design-title">{t('Design decisions', '关键设计')}</h2>
          <figure className="holdlight-paper-figure">
            <ProjectZoomButton src={previewFigure} caption={previewAlt}>
              <img src={previewFigure} width="1550" height="714" loading="lazy" decoding="async" alt={previewAlt} />
            </ProjectZoomButton>
            <figcaption>
              {t('Three levels of audio preview.', '语音路线预览的三个层次。')}{' '}
              <a href="https://arxiv.org/html/2610.13445v1#S4.F4" target="_blank" rel="noreferrer">{t('Du et al., ASSETS ’26, Fig. 4', '杜晨予等，ASSETS ’26 论文图 4')}</a>
              {' · '}<a href="https://creativecommons.org/licenses/by/4.0/" target="_blank" rel="noreferrer">CC BY 4.0</a>
            </figcaption>
          </figure>
          <ul>
            <li><strong>{t('Layered preview.', '分层听路线。')}</strong>{' '}{t(
              'In our pilot with four climbers, long descriptions were hard to recall on the wall. We split the preview into the whole route, a chosen section and optional detail for a single move.',
              '在四人预试中，攀岩者上墙后很难记住一整段讲解。现在可以先听整条路线，再选一个路段，按需要细听其中某个动作。',
            )}</li>
            <li><strong>{t('Short cues between moves.', '在动作间隙给短提示。')}</strong>{' '}{t(
              '“Right hand, two o’clock, far.” One phrase gives the limb, direction and distance. HoldLight stays quiet while the climber is making the move.',
              '“右手，两点钟方向，较远。”一句话说清用哪只手或脚、往哪伸、伸多远。攀岩者正在做动作时，系统保持安静。',
            )}</li>
            <li><strong>{t('When tracking is lost.', '跟踪不稳时发出提醒。')}</strong>{' '}{t(
              'If the phone loses track of the climber or cannot match the camera view to the wall map, it announces the problem and pauses directions to specific holds.',
              '如果手机无法继续跟踪动作，或无法把画面与岩壁图对齐，就会提醒攀岩者，并暂停播报具体岩点的方位。',
            )}</li>
            <li><strong>{t('Control over help.', '自己决定何时求助。')}</strong>{' '}{t(
              'Climbers can replay a cue, ask for detail, pause or call a guide. A companion can correct a hold’s position or colour during setup, and a person oversees safety throughout.',
              '攀岩者可以重听、追问细节、暂停或请向导介入。准备时，同伴也能修正岩点的位置或颜色。全程由现场人员负责安全保护。',
            )}</li>
          </ul>
        </section>
        <HoldLightResults />
      </div>
    </article>
  )
}
