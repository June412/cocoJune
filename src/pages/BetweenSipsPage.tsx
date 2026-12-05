import ProjectFacts from '../components/ProjectFacts'
import ProjectBackLink from '../components/ProjectBackLink'
import ProjectOpening from '../components/ProjectOpening'
import ProjectResources, { ResourceLink } from '../components/ProjectResources'
import { StitchedVideo } from '../components/ProjectDemoVideo'
import { GameplayFrames } from './between-sips/PlayerJourney'
import { copy, projects } from '../data/content'
import { assetUrl, projectVisuals } from '../data/projectVisuals'
import { useSite } from '../lib/SiteContext'
import { CaseTable, Chapter, Plate, SceneSequence } from './between-sips/CaseElements'
import CharacterMotion from './between-sips/CharacterMotion'
import TeaRitual from './between-sips/TeaRitual'
import { DeepWorld, Mechanisms, ShallowWorld } from './between-sips/Worlds'
import './between-sips/between-sips.css'

const project = projects.find(item => item.id === 'between-sips')!
const slides = assetUrl('projects/between-sips/Between-Sips.pdf')

function GameplayFilm() {
  const { t } = useSite()
  const { demo, previewBorder } = projectVisuals['between-sips']
  if (!demo) return null
  return <figure className="sips-film">
    <StitchedVideo src={assetUrl(demo.video)} poster={assetUrl(demo.poster)} aspect={demo.aspect} border={previewBorder}
      title={t('Between Sips gameplay demo', '《心绪茶寮》实机演示')}
      cues={[
        { seconds: 13, label: t('Meet the guest', '接待') },
        { seconds: 24, label: t('Brew tea', '泡茶') },
        { seconds: 53, label: t('Shallow world', '浅层') },
        { seconds: 73, label: t('Deep world', '深层') },
      ]} />
  </figure>
}

function GameOverview() {
  const { t } = useSite()
  return <Chapter id="game-overview" title={t('Gameplay', '游戏玩法')}>
    <p>{t('Between Sips is a playable story demo. This chapter follows Evan, who stays up watching short videos because those late hours feel like the only time he has to himself. At the tea table, the player talks with the keeper, chooses a tea, steeps the leaves and pours into two cups. Where the water lands, the steeping time, the pour and the balance between the cups determine the tea’s quality and which inner world opens. The player guides Evan across the factory platforms to explore his memories. Back at the same table, the clues and memories he brings back change his response to the keeper.', '《心绪茶寮》是一个可玩的故事 Demo。这一章的客人是 Evan。他深夜还想再刷一条短视频，因为那好像是一天里唯一属于自己的时间。玩家在茶桌前与主理人交谈，选茶、候茶，再把一壶茶分进两只杯子。注水落点、候茶时间、出汤和分杯均衡共同决定茶汤品质，也决定能进入哪一层内心世界。玩家带着 Evan 穿过工厂里的平台与机关，探索他的记忆。回到同一张茶桌，带回的线索和记忆会改变 Evan 对主理人的回应。')}</p>
    <SceneSequence label={t('Chapter progression', '章节流程')} scenes={[
      { image: 'reception', title: t('Reception & Taste', '接待与问味'), detail: t('Talk across the table. Choose a light or roasted Tieguanyin.', '隔桌聊一会儿，从清香和浓香铁观音中选一款。'), alt: t('The pink-haired keeper sits opposite Evan as dialogue choices appear.', '粉发主理人与 Evan 隔桌对坐，画面中出现对话选项。') },
      { image: 'brewing', title: t('Brewing & Evaluation', '泡茶与品评'), detail: t('Steep the leaves and divide one pot between two cups.', '等茶叶浸开，把一壶茶均匀分进两只杯子。'), alt: t('The painted teapot pours a narrow stream into a pair of small cups.', '手绘茶壶在两只小茶杯间巡斟。') },
      { image: 'cover', title: t('Inner-World Exploration', '内心探索'), detail: t('Follow the belts and read the machinery through the guest’s eyes.', '从 Evan 的视角走上传送带，观察机器，寻找落脚处。'), alt: t('The guest travels beside a freight crate in the hand-painted factory.', 'Evan 在手绘工厂中跟随货箱移动。') },
      { image: 'return', title: t('Return & Response', '回到茶桌'), detail: t('Bring a clue or a memory back into the same conversation.', '带回线索或记忆，让同一张茶桌上有了不同的对话。'), alt: t('The capybara tea pet at the teahouse table after the journey.', '旅程结束，水豚茶宠重新出现在茶桌旁。') },
    ]} />
    <CaseTable caption={t('Tea Quality & World Access', '茶汤品质决定可以去哪里')}
      headers={[t('Tea quality', '茶汤品质'), t('World access', '可走的路线'), t('Back at the table', '回到茶桌后')]} rows={[
        [t('Murky tea', '浊茶'), t('Shallow world. Reach STOP and escape.', '进入浅层，按下 STOP 后撤离。'), t('A moment of quiet before the next notification.', '提示音再次响起前，获得片刻安宁。')],
        [t('Clear tea', '清茶'), t('Enter the deep world and gain one shallow-world clue.', '进入深层世界，并获得一条浅层世界的线索。'), t('Bring back the clue and the guest can say why they wanted the day to last.', '带回线索后，客人终于说得出，为什么舍不得让这一天结束。')],
        [t('Spirit tea', '灵茶'), t('Enter the deep world.', '进入深层世界。'), t('Returning with all three memories gives the guest a plan to draw again.', '从深层带回三段记忆后，客人决定重新摊开那张画。')],
      ]} />
    <section className="sips-study sips-teahouse-frame">
      <h4>{t('Game References', '游戏参考')}</h4>
      <div className="sips-reference-pictures">
        <figure><Plate name="reference-coffee" alt={t('A café conversation in Coffee Talk.', '《Coffee Talk》中的咖啡馆对话。')} />
          <figcaption><a href="https://www.togeproductions.com/project/coffee-talk/" target="_blank" rel="noreferrer">Coffee Talk · Toge Productions</a>
            <p>{t('Serving a drink gives the guest time to speak. In Between Sips, the tea also determines which memories the player can enter.', '准备饮品时，客人有时间慢慢开口。在《心绪茶寮》，泡出的茶还决定玩家能进入哪一层记忆。')}</p></figcaption></figure>
        <figure><Plate name="reference-gris" alt={t('A painted landscape in GRIS.', '《GRIS》中的手绘场景。')} />
          <figcaption><a href="https://nomada.studio/gris-game/" target="_blank" rel="noreferrer">GRIS · Nomada Studio</a>
            <p>{t('GRIS gives emotion a physical landscape. Evan’s effortless descent expresses his loss of control. Climbing back takes sustained effort.', '《GRIS》把情绪画成可以穿行的空间。Evan 被传送带轻易带下坡，对应他失去掌控的时刻；逆带爬回去，则需要持续用力。')}</p></figcaption></figure>
        <figure><Plate name="reference-inside" alt={t('An industrial scene in INSIDE.', '《INSIDE》中的工业场景。')} />
          <figcaption><a href="https://playdead.com/games/inside/" target="_blank" rel="noreferrer">INSIDE · Playdead</a>
            <p>{t('Moving through the machinery teaches its rhythm. In Evan’s factory, belts direct movement, presses set the timing and crates block the scanners.', '《INSIDE》让玩家在移动中读懂机器的节奏。在 Evan 的工厂，传送带引导方向，压机决定通过时机，货箱挡住扫描线。')}</p></figcaption></figure>
      </div>
    </section>
  </Chapter>
}

function CulturalReference() {
  const { t } = useSite()
  return <Chapter id="mechanics" title={t('Cultural reference & design', '文化参考与设计')}>
    <div className="sips-culture">
      <figure><Plate name="washing" alt={t('Hands rinse a small clay pot over a slatted tray during Chaozhou gongfu tea preparation.', '潮州工夫茶席上，双手在茶盘上方用水淋洗小壶。')} />
        <figcaption>{t('Rinsing the pot at a gongfu tea table.', '工夫茶席上的淋壶动作。')} <a href="https://commons.wikimedia.org/wiki/File:Teochew_Kanghu_tea_preparation.jpg" target="_blank" rel="noreferrer">James Creegan</a> · <a href="https://creativecommons.org/licenses/by/2.0/" target="_blank" rel="noreferrer">CC BY 2.0</a></figcaption>
      </figure>
      <div>
        <h3 data-project-icon="warm-cup">{t('Chaozhou gongfu tea', '潮州工夫茶')}</h3>
        <p>{t('I started with what the hands do at a shared tea table. Warming the cups gives the guest time to speak. Pouring back and forth gives both people a similar share of the same infusion.', '我从一桌人喝茶时手上做的事开始设计。温器给交谈留出时间，往返巡斟让对坐的两人分到相近的茶量和滋味。')}</p>
        <ul>
          <li><b>{t('Two teas', '两种茶')}</b> · {t('Light and roasted Tieguanyin have different steeping windows. The guest’s taste changes the conversation.', '清香与浓香铁观音各有适宜的候茶区间。客人的口味会改变对话。')}</li>
          <li><b>{t('Two cups', '两只杯')}</b> · {t('Serve the keeper and the guest from one pot, then offer the leftover tea to the ceramic tea pet.', '从同一壶中分出主客两杯，再把余茶淋给陶制茶宠。')}</li>
        </ul>
      </div>
    </div>
    <p>{t('UNESCO describes tea growing, processing, drinking and sharing as living social practices in China. I adapted the gestures of hosting a guest for a playable tea table.', '联合国教科文组织将中国的种茶、制茶、饮茶和分享茶汤描述为延续至今的社会实践。我从潮州工夫茶里选取待客与分茶的动作，做成一张可以操作的茶桌。')}</p>
    <TeaRitual />
    <h3>{t('Quality Evaluation', '四项茶汤评分')}</h3>
    <dl className="sips-score">{[
      [t('Water placement', '注水'), t('70% comes from water accepted by the pot and 30% from closeness to the target fill. Missing the pot or overfilling lowers the score.', '落入壶中的水占 70%，与目标水量的接近程度占 30%。倒偏或注水过多都会扣分。')],
      [t('Steeping', '候茶'), t('The selected tea earns full credit inside its steeping window. Pouring early or late lowers the score.', '在所选茶叶适宜的时间区间内出汤得满分，太早或太晚都会扣分。')],
      [t('Pouring', '出汤'), t('The share of poured tea that actually reaches a cup.', '倒出的茶汤中，实际进入杯内的比例。')],
      [t('Distribution', '分杯'), t('Both the balance and the quantity in the two cups count.', '同时看两杯是否均匀，以及每杯是否足量。')],
    ].map(([label, detail]) => <div key={label}><dt>{label} <b>25%</b></dt><dd>{detail}</dd></div>)}</dl>
    <section className="sips-study sips-tea-outcomes sips-teahouse-frame">
      <div>
        <h4>{t('Clear tea & spirit tea thresholds', '清茶和灵茶的判定门槛')}</h4>
        <ul>
        <li><b>{t('Clear tea', '清茶')}</b> · {t('A completed brew scores at least 60 out of 100.', '成功成茶后，总分达到 60 分。')}</li>
        <li><b>{t('Spirit tea', '灵茶')}</b> · {t('At least 85 points, a suitable steep and each cup at least 60% full. Portion deviation and spillage must each stay at or below 15%.', '总分至少 85 分，候茶时长适宜，两杯各达六成满。分杯偏差与洒漏各不超过 15%。')}</li>
        <li>{t('Warming the vessels and offering tea to the pet sit outside the score. Either tea can reach spirit quality.', '温器与献宠都不计分，两种铁观音都能泡出灵茶。')}</li>
        </ul>
      </div>
      <ol className="sips-tea-routes" aria-label={t('Tea quality and world access', '茶汤品质与世界路线')}>
        {[
          { cup: 'murky', tea: t('Murky tea', '浊茶'), world: t('Shallow World', '浅层世界') },
          { cup: 'clear', tea: t('Clear tea', '清茶'), world: t('Deep World', '深层世界'), clue: t('+ one shallow-world clue', '＋一条浅层世界线索') },
          { cup: 'spirit', tea: t('Spirit tea', '灵茶'), world: t('Deep World', '深层世界') },
        ].map(({ cup, tea, world, clue }) => <li key={cup}>
          <img src={assetUrl(`projects/between-sips/plates/cup-${cup}.png`)} width="640" height="350" alt="" loading="lazy" />
          <strong>{tea}</strong><span className="sips-route-arrow" aria-hidden="true">↳</span><div>{world}{clue && <small>{clue}</small>}</div>
        </li>)}
      </ol>
    </section>
  </Chapter>
}

function Characters() {
  const { t } = useSite()
  return <Chapter id="production" title={t('Character design & animation', '角色设计与动画')}>
    <div className="sips-character-sheet">
      <figure className="sips-portrait"><Plate name="guest" alt={t('Evan, with dark teal hair and a red hooded jacket.', 'Evan 立绘，青色头发，红色连帽外套。')} />
        <figcaption>{t('Evan', 'Evan')}</figcaption></figure>
      <figure className="sips-portrait"><Plate name="keeper" alt={t('The pink-haired teahouse keeper in glasses and a pale hooded coat.', '茶寮主理人立绘，粉发、眼镜和浅色连帽外套。')} />
        <figcaption>{t('Teahouse Keeper', '茶寮主理人')}</figcaption></figure>
      <div className="sips-character-studies">
        <figure><Plate name="study" alt={t('Initial character sheet with hand, hair and costume sketches alongside a colour study.', '早期角色设定稿，包含手部姿势、发型、服装线稿和上色研究。')} />
          <figcaption>{t('Evan · early character drawing, costume and colour study', 'Evan · 早期角色原画、服装和配色研究')}</figcaption></figure>
        <figure><Plate name="expressions" alt={t('The keeper listening, speaking, softening her expression and speaking softly.', '主理人的四种表情，依次是倾听、开口、神色放柔和轻声回应。')} />
          <figcaption>{t('Keeper · Dialogue Expressions', '主理人 · 对话表情')}</figcaption></figure>
      </div>
    </div>
    <CharacterMotion />
  </Chapter>
}

function TeaPreparation() {
  const { t } = useSite()
  return <Chapter id="tea-preparation" title={t('Tea preparation', '泡茶的画面反馈')}>
    <div className="sips-materials">
      <figure><Plate name="stream" alt={t('A thin highlighted ribbon of tea arcs from the painted spout into the left cup.', '带有细亮边的茶流从壶嘴弯落，进入左侧杯口。')} />
        <figcaption><b>{t('Stream & Cup Ripples', '水流与杯面涟漪')}</b><span>{t('The stream traces a gravity arc. Its landing point starts a ripple clipped to the tea surface inside the cup.', '水流沿重力弧线落下。落点触发一圈涟漪，只在杯口内的茶面上扩散。')}</span></figcaption></figure>
      <figure><Plate name="wet-stages" alt={t('The same ceramic capybara in three states, from pale and dry to partly wet to a fully saturated warm brown.', '同一只陶制水豚茶宠，从浅色干陶、局部湿润到全身呈现温暖的深褐色。')} />
        <div className="sips-wet-key" aria-hidden="true"><span>{t('Dry ceramic', '干燥陶面')}</span><span>{t('Spreading wetness', '湿痕扩散')}</span><span>{t('Fully wetted', '全身润湿')}</span></div>
        <figcaption><b>{t('Tea-Pet Wetness', '茶宠的湿润变化')}</b><span>{t('Wet pigment darkens while fresh highlights fade. Tea caught in the bath raises its waterline. A splash on the outer wall leaves a mark and counts as a spill.', '湿润处颜色加深，刚淋上的亮泽逐渐消退。流进盆内的茶会抬高水位，溅在外壁只留下湿痕，并计入洒漏。')}</span></figcaption></figure>
    </div>
    <section className="sips-study">
      <h4>{t('Surface Masks', '茶宠的表面遮罩')}</h4>
      <div className="sips-masks">
        <figure><Plate name="region-mask" alt={t('Colour mask of the capybara body in red, the bath interior in green and the tub wall in blue.', '区域遮罩用红色标记茶宠身体、绿色标记盆内、蓝色标记外壁。')} />
          <figcaption>{t('Where the tea landed · body, bath or outer wall.', '落点判定 · 身体、盆内或外壁。')}</figcaption></figure>
        <figure><Plate name="wet-mask" alt={t('Wet-history mask showing the spread of moisture down the ceramic body.', '湿润历史遮罩，记录茶水从上到下润湿陶面的过程。')} />
          <figcaption>{t('Wet history · lasting pigment and a short-lived sheen.', '湿润历史 · 分开记录留存的湿色和短暂的亮泽。')}</figcaption></figure>
        <p>{t('A rising elliptical waterline clips to the inside of the bath and the submerged body. The outer wall can darken independently.', '随水量上升的椭圆水线只覆盖盆内与浸入水中的身体。外壁可以独立变暗。')}</p>
      </div>
    </section>
    <section className="sips-study">
      <h4>{t('Shader details', '着色器细节')}</h4>
      <div className="sips-pair">
        <figure><Plate name="pour-shader" alt={t('Excerpt of HJYStream.shader for the shape and shading of the stream.', 'HJYStream.shader 中控制茶流轮廓与明暗的代码节选。')} />
          <figcaption><b>HJYStream.shader · 89–92, 97, 100–101</b> · {t('A sampled arc forms a tapering strip. Smoothstep softens the edges. An offset highlight and dark rim keep the stream visible.', '沿弧线采样形成渐细的带状网格。smoothstep 柔化边缘，偏置高光和暗边让细茶流清晰可见。')}</figcaption></figure>
        <figure><Plate name="ceramic-shader" alt={t('Excerpt from TeaPetWet.shader for wet pigment and a fading sheen.', 'TeaPetWet.shader 中处理湿色与短暂高光的代码节选。')} />
          <figcaption><b>TeaPetWet.shader · 32–35, 40–42</b> · {t('The history mask stores lasting wetness in red and fresh sheen in green. Luminance normalization keeps the underlying painted marks visible.', '历史遮罩在红通道保存润湿程度，在绿通道保存新鲜水光。亮度归一化让底层的手绘笔触依然可见。')}</figcaption></figure>
      </div>
    </section>
  </Chapter>
}

export default function BetweenSipsPage() {
  const { language, t } = useSite()
  return (
    <article className="graphics-report sips-page">
      <ProjectBackLink category="games" />
      <ProjectOpening id="overview" project="between-sips" title={project.title}
        film={<GameplayFilm />}>
        <p>{copy(project.overview, language)}</p>
        <ProjectFacts id="between-sips" />
      </ProjectOpening>
      <ProjectResources>
        <ResourceLink sketch="poster-sheet" href={slides} target="_blank" rel="noreferrer">{t('Project slides (PDF)', '项目演示稿（PDF）')}</ResourceLink>
      </ProjectResources>
      <div className="report-transcript sips-prose">
        <GameOverview />
        <CulturalReference />
        <Characters />
        <TeaPreparation />
        <ShallowWorld />
        <DeepWorld />
        <Mechanisms />
        <GameplayFrames />
        <nav className="sips-end-links" aria-label={t('Continue reading', '继续阅读')}>
          <ResourceLink sketch="poster-sheet" href={slides} target="_blank" rel="noreferrer">{t('Project slides (PDF)', '项目演示稿（PDF）')}</ResourceLink>
          <a href="#/projects/category/games">{t('Back to Games & XR', '返回游戏与 XR')}</a>
        </nav>
      </div>
    </article>
  )
}
