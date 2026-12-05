import ProjectFacts from '../components/ProjectFacts'
import ProjectBackLink from '../components/ProjectBackLink'
import { holdLightPaper } from '../data/content'
import { assetUrl } from '../data/projectVisuals'
import PortfolioIcon from '../components/PortfolioIcon'
import { ProjectZoomButton } from '../components/ProjectImageZoom'
import ProjectOpening from '../components/ProjectOpening'
import ProjectResources, { ResourceLink } from '../components/ProjectResources'
import { useSite } from '../lib/SiteContext'
import { HoldLightResults } from './ProjectFindings'
import HoldLightPreview from './HoldLightPreview'
import './holdlight.css'

const conferencePhoto = assetUrl('projects/holdlight/conference-photo.png')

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
  const conferenceCaption = t(
    'Junyan He and Chenyu Du at the conference presentation on HoldLight.',
    'Junyan He 和 Chenyu Du 在 HoldLight 会议报告现场。',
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
      <ProjectResources>
        <ResourceLink icon={<PortfolioIcon id="github" />} href="https://github.com/Yuuu-05/HoldLight" target="_blank" rel="noreferrer">GitHub</ResourceLink>
        <ResourceLink icon={<PortfolioIcon id="research" />} href="https://yuuu-05.github.io/CPT208-ClimbProject-C2-4/" target="_blank" rel="noreferrer">{t('Portfolio', '作品集')}</ResourceLink>
        <ResourceLink sketch="poster-sheet" href={assetUrl('projects/holdlight/poster.pdf')} download="HoldLight-Poster.pdf" aria-label={t('Download poster (PDF)', '下载海报（PDF）')}>{t('Poster (PDF)', '海报（PDF）')}</ResourceLink>
        <ResourceLink sketch="research-paper" href={holdLightPaper.url} target="_blank" rel="noreferrer">{t('View paper', '查看论文')}</ResourceLink>
        <ResourceLink sketch="campus-panorama" href={news} target="_blank" rel="noreferrer">{t('XJTLU News', '西浦新闻报道')}</ResourceLink>
      </ProjectResources>
      <div className="report-transcript">
        <section aria-labelledby="holdlight-role" className="study-section holdlight-role">
          <h2 id="holdlight-role" data-thread-chapter>{t('My role', '我的职责')}</h2>
          <ul>
            <li><strong>{t('Interface & front end', '界面与前端')}</strong> · {t('I led UI design and built the React and TypeScript screens for wall scanning, route preview and in-climb guidance.', '我主导 UI 设计，用 React 和 TypeScript 开发岩壁扫描、路线预览和攀爬引导界面。')}</li>
            <li><strong>{t('User studies', '用户实验')}</strong> · {t('I helped run user tests and surveyed blind and low-vision climbers about how they learn a route and when a spoken cue helps.', '我参与用户测试和问卷调查，了解盲人及低视力攀岩者如何读线，以及什么时候听到提示最有帮助。')}</li>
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
        <section id="holdlight-questions" data-thread-chapter aria-labelledby="holdlight-questions-title" className="study-section">
          <h2 id="holdlight-questions-title">{t('Research questions', '研究问题')}</h2>
          <dl className="holdlight-questions">
            {researchQuestions.map(({ id, en, zh }) => (
              <div key={id}><dt lang="en">{id}</dt><dd>{t(en, zh)}</dd></div>
            ))}
          </dl>
        </section>
        <section id="holdlight-inquiry" data-thread-chapter aria-labelledby="holdlight-inquiry-title" className="study-section">
          <h2 id="holdlight-inquiry-title">{t('What climbers told us', '从攀岩者的经验出发')}</h2>
          <div className="holdlight-methods">
            <div>
              <h3>{t('Questionnaires & interviews', '问卷与访谈')}</h3>
              <p>{t('Eleven blind and low-vision climbers completed a questionnaire. We interviewed four of them, along with three sighted guides and two coaches. Climbers described trying to piece together a route from separate instructions while already on the wall.',
                '11 位盲人及低视力攀岩者填写了问卷，其中 4 位接受了访谈。我们也访谈了 3 位明眼向导和 2 位教练。攀岩者提到，有时上墙后还得把零散的口头指令拼成一条完整路线。')}</p>
            </div>
            <div>
              <h3>{t('Four-climber pilot', '四人预试')}</h3>
              <p>{t('Four climbers listened to a preview, recalled the route and tried a short climb. Long descriptions were difficult to remember, and a prompt mid-reach could interrupt a move. We shortened the default cue and let climbers choose when to hear more.',
                '4 位攀岩者先听路线预览、复述路线，再试爬一段。长篇讲解很难记住，伸手途中响起的提示也会打断动作。我们据此缩短默认提示，让攀岩者自己决定何时追问。')}</p>
            </div>
          </div>
        </section>
        <section id="holdlight-design" data-thread-chapter aria-labelledby="holdlight-design-title" className="study-section holdlight-design">
          <h2 id="holdlight-design-title">{t('Route guidance', '路线引导设计')}</h2>
          <div className="holdlight-design-pair">
            <div>
              <h3 id="holdlight-overview" data-project-icon="hold-route">{t('Before the climb', '上墙前读线')}</h3>
              <p>{t('A phone photograph gives HoldLight a map of the wall. A companion can correct the position or colour of a hold before the climber confirms the route.',
                '手机先拍下岩壁，生成岩点图。同伴可以修正识别有误的位置或颜色，再由攀岩者确认路线。')}</p>
              <p>{t('The climber first hears where the route goes. They can stop there, revisit a difficult section or ask how to make one move. Switch levels to see how the description of the same wall changes.',
                '攀岩者先听整条路线的走向，再决定是否重听某一段，或细问一个动作。切换预览层级，可以看到同一面岩壁在每一层会讲什么。')}</p>
            </div>
            <HoldLightPreview />
          </div>
          <div className="holdlight-design-pair holdlight-on-wall">
            <div>
              <h3 data-project-icon="listen-ear">{t('Between moves', '两个动作之间')}</h3>
              <p>{t('A phone facing the wall tracks the climber. At a pause, one short cue names the limb, clock direction and distance to the next hold. The system stays quiet during a reach.',
                '架在岩壁前的手机跟踪攀岩者的动作。等动作停下来，一句提示说清该用哪只手或脚、几点钟方向、离得多远。伸手时系统保持安静。')}</p>
              <blockquote>{t('“Right hand, two o’clock, far.”', '“右手，两点钟方向，较远。”')}</blockquote>
            </div>
            <div>
              <h3 data-project-icon="dialogue">{t('When the target is uncertain', '找不准下一处岩点时')}</h3>
              <p>{t('The climber can repeat a cue, ask for more detail, pause or call the guide. If tracking loses the climber or the camera no longer lines up with the wall map, HoldLight announces the uncertainty and suspends directions to a specific hold.',
                '攀岩者可以要求重听、追问细节、暂停或请向导介入。如果手机跟丢动作，或画面与岩壁图对不上，系统会说明原因，并暂停播报具体岩点的方位。')}</p>
            </div>
          </div>
        </section>
        <HoldLightResults />
      </div>
    </article>
  )
}
