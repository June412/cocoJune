import { createElement } from 'react'
import { ProjectZoomButton } from '../../components/ProjectImageZoom'
import { useSite } from '../../lib/SiteContext'
import { Chapter } from './CaseElements'
import { StitchedVideo } from '../../components/ProjectDemoVideo'
import type { PlateName } from './plateSizes'
import { assetUrl, projectVisuals } from '../../data/projectVisuals'

type TextPair = readonly [string, string]
type JourneyStop = { image: PlateName; title: TextPair; action: TextPair; response: TextPair; mood: TextPair }
const stops: JourneyStop[] = [
  {
    image: 'rider', title: ['Ride downhill', '顺带下行'],
    action: ['Crouch behind a freight crate. Jump clear before the gap.', '蹲在货箱后。到缺口前跳开。'],
    response: ['Let go and the belt still carries Evan downhill.', '松开按键，传送带仍会载着 Evan 下行。'],
    mood: ['Uneasy', '不安'],
  },
  {
    image: 'lamp', title: ['Stop at the lamp', '在灯下停步'],
    action: ['Read the desk-lamp memory. The tea pet wakes beside Evan.', '阅读台灯里的记忆。茶宠在 Evan 身旁醒来。'],
    response: ['After a long day, Evan wanted a little time of his own.', '忙了一天，Evan 想留一点属于自己的时间。'],
    mood: ['Calmer', '逐渐平静'],
  },
  {
    image: 'ascent', title: ['Climb uphill', '逆带上行'],
    action: ['Push against the belt. Place the tea pet to slow the gate.', '逆着传送带向上爬。放下茶宠，让电闸减速。'],
    response: ['Uphill travel drains energy. The book and drawing refill it.', '上坡消耗能量。书和画能把它补满。'],
    mood: ['Strained', '吃力'],
  },
  {
    image: 'choice', title: ['Choose a route', '选择路线'],
    action: ['Take the long slope or wait for the press on the side path.', '走长坡，或在支路上等压机抬起。'],
    response: ['The slope costs more energy. On the platforms, Evan can wait.', '长坡更费能量。在平台上，Evan 可以停下来等。'],
    mood: ['Focused', '专注'],
  },
  {
    image: 'tea-return', title: ['Return to tea', '回到茶桌'],
    action: ['Press ACTIVATE. Find the last memory and return to tea.', '按下 ACTIVATE。找到最后一段记忆，回到茶桌。'],
    response: ['The final memory freezes just before Evan swipes again.', '最后一段记忆定格在 Evan 即将再次滑动屏幕的一刻。'],
    mood: ['Relieved', '释然'],
  },
]

// Relative positions follow the qualitative curve drawn on page 7.
const moodHeights = [61, 45, 77, 53, 39]
const moodImages = ['uneasy', 'calmer', 'strained', 'focused', 'relieved']
const plateUrl = (name: string) => assetUrl('projects/between-sips/plates/' + name + '.webp')

export default function PlayerJourney() {
  const { t } = useSite()
  return <section id="player-journey" className="sips-journey" data-thread-chapter aria-labelledby="player-journey-heading">
    <header className="sips-journey-heading">
      <h3 id="player-journey-heading"><span>05 › {t('Deep World', '深层世界')}</span> {t('Player journey', '玩家旅程')}</h3>
      <p>{t('Help Evan bring three memories back to the tea table.', '帮助 Evan 把三段记忆带回茶桌。')}</p>
    </header>
    <div className="sips-journey-scroll" role="region" tabIndex={0} aria-labelledby="player-journey-heading">
      <div className="sips-journey-sheet">
        <table className="sips-journey-table" aria-labelledby="player-journey-heading">
          <colgroup><col className="sips-journey-stub" />{stops.map(item => <col key={item.image} />)}</colgroup>
          <thead><tr><th scope="col">{t('Stage', '阶段')}</th>{stops.map((item,i) =>
            <th key={item.image} scope="col"><span className="sips-stage-number">{String(i+1).padStart(2, '0')}</span>{t(...item.title)}</th>)}</tr></thead>
          <tbody>
            <tr className="sips-journey-photos"><td />{stops.map(item => <td key={item.image}>
              <figure tabIndex={0} aria-label={t(...item.title)}><span className="sips-journey-pin" aria-hidden="true">📌</span><img src={plateUrl(item.image)} width="765" height="431" loading="lazy" decoding="async" alt={t(...item.title)} /></figure>
            </td>)}</tr>
            <tr><th scope="row">{t('Player action', '玩家动作')}</th>{stops.map(item => <td key={item.image}>{t(...item.action)}</td>)}</tr>
            <tr><th scope="row">{t('Level response', '关卡回应')}</th>{stops.map(item => <td key={item.image}>{t(...item.response)}</td>)}</tr>
            <tr><th scope="row">{t('Intended player mood', '预期玩家情绪')}<small>{t('Higher = calmer', '越高越平静')}</small></th>
              <td colSpan={5} className="sips-journey-curve"><figure>
                <svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true" focusable="false">
                  <polyline points={moodHeights.map((y,i) => (10+20*i) + ',' + y).join(' ')} fill="none" stroke="currentColor" strokeWidth="2.2" vectorEffect="non-scaling-stroke" />
                </svg>
                <ol>{stops.map((item,i) => <li key={item.image} style={{ left: (10+20*i) + '%' }}>
                  <span className="sips-mood-point" style={{ top: moodHeights[i] + '%' }}><img alt="" src={plateUrl('journey-'+moodImages[i])} loading="lazy" decoding="async" /></span>
                  <b>{t(...item.mood)}</b>
                </li>)}</ol>
              </figure></td>
            </tr>
          </tbody>
        </table>
        <section className="sips-journey-energy" aria-labelledby="energy-sources-heading"
          style={{ borderImageSource: `url("${plateUrl('energy-hud')}")` }}>
          <h4 id="energy-sources-heading">{t('Energy sources and uses', '能量来源与用途')}</h4>
          <div className="sips-journey-energy-grid">
            <figure className="sips-energy-token"><img src={plateUrl('energy-crate')} width="340" height="290" alt="" loading="lazy" /><figcaption>{t('Energy crate', '能量箱')}</figcaption></figure>
            <div><h5>{t('Short-term dopamine', '短效多巴胺')}<small>{t('2 charges', '2 格')}</small></h5><dl>
              <dt>{t('Source', '来源')}</dt><dd>{t('A fixed blue crate gives one charge.', '固定蓝箱补充一格。')}</dd>
              <dt>{t('Use', '用途')}</dt><dd>{t('Spend it to slow nearby machines.', '消耗一格，让附近的机器减速。')}</dd>
              <dt>{t('In Evan’s life', 'Evan 的日常')}</dt><dd>{t('The quick lift of watching one more clip.', '再看一条短视频时的短暂满足。')}</dd>
            </dl></div>
            <figure className="sips-hud"><img src={plateUrl('energy-hud')} width="721" height="452" alt={t('Four green climb units and two orange tea-pet charges.', '四格绿色爬坡能量和两格橙色茶宠充能。')} loading="lazy" /><figcaption>{t('In-game energy HUD', '实机能量面板')}</figcaption></figure>
            <figure className="sips-energy-token"><img src={plateUrl('core-memory')} width="271" height="254" alt="" loading="lazy" /><figcaption>{t('Core memory', '核心记忆')}</figcaption></figure>
            <div><h5>{t('Long-term dopamine', '长效多巴胺')}<small>{t('4 units', '4 格')}</small></h5><dl>
              <dt>{t('Source', '来源')}</dt><dd>{t('A memory or unlocked rest point refills all four.', '记忆或已解锁的休息点补满四格。')}</dd>
              <dt>{t('Use', '用途')}</dt><dd>{t('Spend energy as Evan climbs against the belt.', 'Evan 逆着传送带上坡时消耗能量。')}</dd>
              <dt>{t('In Evan’s life', 'Evan 的日常')}</dt><dd>{t('The drawing he kept putting off until tomorrow.', '那张总想留到明天再画的小画。')}</dd>
            </dl></div>
          </div>
        </section>
      </div>
    </div>
  </section>
}

const frames: { image: PlateName; caption: TextPair }[] = [
  { image: 'p9-demo-01', caption: ['Preparing the tea table', '准备茶席'] },
  { image: 'p9-demo-02', caption: ['The factory route breaks apart', '工厂路线开始崩解'] },
  { image: 'p9-demo-03', caption: ['A landing beside the playback screens', '播放屏旁的落脚点'] },
  { image: 'p9-demo-04', caption: ['Inside the warning zone', '进入警戒区'] },
  { image: 'p9-demo-05', caption: ['Through the playback factory', '穿过播放工厂'] },
  { image: 'p9-demo-06', caption: ['Crossing between belts', '在传送带间换线'] },
  { image: 'p9-demo-07', caption: ['A conversation from the teahouse', '来自茶寮的对话'] },
  { image: 'p9-demo-08', caption: ['Freight on the sloping belt', '坡带上的货箱'] },
  { image: 'p9-demo-09', caption: ['Following the freight crate', '跟随货箱前行'] },
  { image: 'p9-demo-10', caption: ['Evan and the tea pet', 'Evan 与茶宠'] },
  { image: 'p9-demo-11', caption: ['Passing below a raised press', '经过抬起的压机'] },
  { image: 'p9-demo-12', caption: ['Jumping to the next support', '跳向下一个落脚点'] },
]

export function GameplayFrames() {
  const { language, t } = useSite()
  const { demo, previewBorder } = projectVisuals['between-sips']
  const images = frames.map(frame => ({ src: plateUrl(frame.image), caption: t(...frame.caption) }))
  return <Chapter id="demo" title={t('Game demo', '游戏演示')}>
    {createElement('portfolio-demo-gallery', { lang: language, heading: 'external' },
      images.map((image, index) => <figure key={image.src} slot="frame">
        <ProjectZoomButton images={images} index={index}>
          <img src={image.src} width="827" height="465" alt={image.caption} loading="lazy" decoding="async" />
        </ProjectZoomButton>
        <figcaption>{image.caption}</figcaption>
      </figure>),
      demo && <figure slot="video">
        <StitchedVideo src={assetUrl(demo.video)} poster={assetUrl(demo.poster)} aspect={demo.aspect} border={previewBorder}
          title={t('Between Sips gameplay recording', '《心绪茶寮》实机录屏')} />
        <figcaption>{t('Gameplay recording · 2 min 16 sec', '实机录屏 · 2 分 16 秒')}</figcaption>
      </figure>,
    )}
  </Chapter>
}
