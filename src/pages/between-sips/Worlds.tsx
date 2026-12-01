import { useSite } from '../../lib/SiteContext'
import { ProjectZoomButton } from '../../components/ProjectImageZoom'
import { assetUrl } from '../../data/projectVisuals'
import { CaseTable, Chapter, Plate, SceneSequence } from './CaseElements'
import FactoryTiming from './FactoryTiming'
import { plateSizes } from './plateSizes'

export function ShallowWorld() {
  const { t } = useSite()
  return <Chapter id="shallow-world" title={t('Shallow World', '浅层世界')}>
    <h3>{t('Realm of Shattered Time', '碎时之境')}</h3>
    <p>{t('The first conveyor carries you towards a press. From there, a chain of short landings leads down to a red STOP button.', '第一条传送带把你送向压机。从这里换过几个高低落脚点，就能看见下方的红色停止按钮。')}</p>
    <figure className="sips-map-wide">
      <Plate name="shallow-map" alt={t('Panorama of the shallow level, from the green press hall on the left down to the orange exit on the right.', '浅层全景。路线从左侧青绿色压机车间向下延伸，尽头是橙色的出口。')} />
      <figcaption>{t('The shallow route runs from left to right. Each transfer leaves the next landing in view.', '浅层路线从左向右展开，起跳前可以先看清下一个落点。')}</figcaption>
    </figure>
    <h3>{t('Layout Studies', '关卡布局推演')}</h3>
    <SceneSequence label={t('Shallow-world progression', '浅层行进路线')} scenes={[
      { image: 'belt-study', title: t('Read the rhythm', '读懂机器节奏'), detail: t('Watch one press cycle before crossing its belt.', '先看完压机的一次升降，再踏上传送带。'), alt: t('Painted motion study of conveyors and overhead presses.', '传送带与上方压机的动作草图。') },
      { image: 'transfer-study', title: t('Change heights', '换到另一层'), detail: t('Use slopes and small platforms to reach the upper or lower connection.', '用斜坡与短平台在上下两条连接之间换线。'), alt: t('Level plan showing two platform heights, slopes and connecting landings.', '浅层布局稿中用斜坡和小平台连接两个高度。') },
      { image: 'stop', title: t('STOP & escape', '停机并撤离'), detail: t('Hit STOP below the belt. Run towards the light as the supports shake and fall.', '在末段传送带下按下 STOP，趁支撑台摇晃坠落前跑向亮光。'), alt: t('The red STOP button underneath the last conveyor in the orange factory.', '橙色车间最后一条传送带下方的红色 STOP 按钮。') },
    ]} />
  </Chapter>
}

// Positions of the six numbered locations in the final-route slide, in image percentages.
const mapStops = [[2.7,40.9], [33,94], [64.1,79], [26.6,34.2], [85.3,22.3], [48.6,9.9]]

function DeepRouteMap() {
  const { t } = useSite()
  const description = t('Final map of the Endless Playback Factory. Follow the six numbered stops from the freight descent to the door back to the teahouse.', '无尽播放工厂定稿地图。六个编号依次标出货运带下行、台灯记忆、回程爬升、上层车间、工厂坍塌与茶寮出口。')
  const [width, height] = plateSizes['deep-map']
  const map = <span className="sips-keyed-map">
    <img src={assetUrl('projects/between-sips/plates/deep-map.webp')} alt={description} width={width} height={height} loading="lazy" />
    {mapStops.map(([x, y], index) => <span key={index} className="sips-map-pin" aria-hidden="true"
      style={{ left: `clamp(.8rem, ${x}%, calc(100% - .8rem))`, top: y + '%' }}>{index + 1}</span>)}
  </span>
  return <figure className="sips-deep-map">
    <ProjectZoomButton graphic={map} caption={description}>{map}</ProjectZoomButton>
    <figcaption>{t('Final route · the descent, the climb and the workshops above.', '定稿路线 · 下行段、回升段与上层车间。')}</figcaption>
  </figure>
}

export function DeepWorld() {
  const { t } = useSite()
  const route = [
    [t('Freight descent', '沿货运带下行'), t('Ride with the belts and use moving crates as cover.', '顺着传送带下行，借移动货箱躲开扫描。')],
    [t('Lamp memory', '谷底的台灯'), t('A late-night lamp recalls the only hours the guest felt were theirs. The tea pet wakes.', '深夜的台灯唤起一天里终于属于自己的片刻。茶宠在这里醒来。')],
    [t('Recovery & ascent', '恢复与上行'), t('Climb against the belts to find an old book, a teacup and the unfinished drawing.', '逆着带面，找回旧书、茶杯和那张没画完的小画。')],
    [t('Upper workshops', '上层车间'), t('Cross alternating floors. Pause at safe landings to read the machines.', '在相互折返的楼层间穿行，站稳后再观察机关。')],
    [t('Factory collapse', '工厂坍塌'), t('Press ACTIVATE. Follow the remaining supports to the memory of one last swipe.', '按下 ACTIVATE，沿剩余支撑抵达控制室，想起屏幕暗下前的最后一次划动。')],
    [t('Teahouse return', '回到茶桌'), t('Step into the light with all three memories and share what came back.', '带着三段记忆走进亮光，在原来的茶桌前说出新的打算。')],
  ]
  return <Chapter id="deep-world" title={t('Deep World', '深层世界')}>
    <h3>{t('Endless Playback Factory', '无尽播放工厂')}</h3>
    <p>{t('I laid out the factory as a V. Going down feels as effortless as watching another video. On the way back, every uphill belt pushes against you.', '我把工厂摆成一个 V 形。下坡像顺手刷到下一条视频一样轻松，回来时，每一段上坡的传送带都推着你往回走。')}</p>
    <div className="sips-route-spread">
      <DeepRouteMap />
      <ol className="sips-route-key player-loop" role="list" aria-label={t('Deep-world route', '深层行进路线')}>
        {route.map(([title, detail]) => <li key={title}><strong>{title}</strong><p>{detail}</p></li>)}
      </ol>
    </div>
    <details className="sips-fold">
      <summary>{t('Level Iteration · three layout studies', '关卡迭代 · 三版布局草图')}</summary>
      <SceneSequence label={t('Development of the V-shaped route', 'V 形路线的演变')} scenes={[
        { image: 'branches', title: t('Branching study', '横向分支'), detail: t('The descent, central room and climb read as separate passages.', '最初的下行、中央房间与上行分散在一条很长的横向路线上。'), alt: t('Early branching layout stretched across a long horizontal grid.', '最早的长条形网格布局稿。') },
        { image: 'v-study', title: t('V-shaped structure', '收拢成 V 形'), detail: t('Moving the bottom to the centre made the uphill return visible.', '把谷底收拢到中央，回程需要爬升的方向一眼可见。'), alt: t('V-shaped layout sketch with rest branches at the side of the climb.', 'V 形改稿，在上坡一侧加入可休息的小支路。') },
        { image: 'upper-study', title: t('Upper workshops', '向上叠放车间'), detail: t('Stacking floors above the V kept the turning point on the main route.', '车间向上叠放，谷底折返点留在主路上。'), alt: t('Revised map with factory floors stacked over the V.', '在 V 形路线之上叠放工厂楼层的后续改稿。') },
      ]} />
    </details>
    <CaseTable caption={t('Two resources for the return climb', '逆带上行时的两种资源')}
      headers={[t('Resource', '资源'), t('Recover it', '如何补充'), t('Spend it', '如何消耗')]} rows={[
        [t('Short-term dopamine · 2 charges', '短效多巴胺 · 2 格'), t('Press E at a fixed energy crate for one charge.', '在固定能量箱旁按 E，补充 1 格。'), t('One charge places the tea pet to slow nearby machinery.', '花 1 格放置茶宠，让附近的机器减速。')],
        [t('Long-term dopamine · 4 units', '长效多巴胺 · 4 格'), t('A core memory or an unlocked rest point refills all four units.', '找回核心记忆，或在已解锁的休息点补满 4 格。'), t('Climbing against a belt costs energy by distance, including jumps and dashes begun on the slope.', '逆带上坡按距离消耗。从坡面起跳和冲刺的距离也计入。')],
      ]} />
    <div className="sips-memory">
      <Plate name="pet-awakes" alt={t('At the bottom of the factory, the Flicker Guest meets the capybara tea pet for the first time.', '在工厂谷底，闪屏客第一次遇见醒来的水豚茶宠。')} />
      <blockquote><p>{t('“Tonight I want to lay out that unfinished drawing first. Even if I only sit with it a while.”', '“今晚回去，我想先把那张没画完的小画摊开。哪怕只坐一会儿。”')}</p>
        <cite>{t('The Flicker Guest, back at the tea table', '闪屏客，回到茶桌后')}</cite>
      </blockquote>
    </div>
  </Chapter>
}

export function Mechanisms() {
  const { t } = useSite()
  return <Chapter id="factory-mechanisms" title={t('Mechanisms', '机关设计')}>
    <h3>{t('Visible Scan Geometry & Moving Cover', '看得见的扫描范围与移动掩体')}</h3>
    <div className="sips-pair">
      <figure><Plate name="scan-fan" alt={t('Scan rays meet the nearest crate or belt and define the edge of the visible beam.', '扫描线在最近的货箱或平台处截断，构成可见光束的边缘。')} />
        <figcaption>{t('49 rays form a 48-triangle fan. Platforms and crates block both the drawn beam and detection.', '49 条射线组成 48 个三角形。平台和货箱同时遮住光束与侦测。')}</figcaption>
      </figure>
      <figure><Plate name="cover" alt={t('The guest crouches on the sheltered side of a moving freight crate on a sloping belt.', '闪屏客蹲在斜向传送带上，藏在移动货箱的背光侧。')} />
        <figcaption>{t('Hold S or ↓ to crouch beside a moving crate. Brief exposure raises a warning that fades back in cover.', '按住 S 或 ↓，蹲在货箱背光侧随箱移动。短暂暴露会触发警告，回到遮挡后会消退。')}</figcaption>
      </figure>
    </div>
    <ul>
      <li><b>{t('Patrol drone', '巡逻无人机')}</b> · {t('Sweeps overhead and pauses at either end of its route.', '沿固定路线扫过头顶，在两端各停一会。')}</li>
      <li><b>{t('Wheel robot', '滚轮机器人')}</b> · {t('Follows the platform. Jump over its low body to avoid being pushed back.', '贴地滚动，跳过低矮机身可以避开推撞。')}</li>
      <li><b>{t('Flying robot', '飞行机器人')}</b> · {t('Its scan follows the lens through six hover poses. Check the next landing before jumping.', '光束跟随六帧悬停动作中的镜头移动，起跳前先确认落点。')}</li>
    </ul>
    <h3>{t('Tea-Pet Placement', '茶宠放置')}</h3>
    <ol className="sips-inline-flow player-loop" aria-label={t('Placing the tea pet', '茶宠操作流程')} role="list">
      <li><strong>{t('Hold Q', '按住 Q')}</strong><p>{t('Aim at ground within 4 units.', '瞄准 4 单位内的可落脚表面。')}</p></li>
      <li><strong>{t('Release Q', '松开 Q')}</strong><p>{t('Valid ground costs one charge. Walls block placement.', '有效落点消耗 1 格短效能量，墙体会阻挡放置。')}</p></li>
      <li><strong>{t('Cross', '穿过机关')}</strong><p>{t('Machines within 3 units run at 40% speed for up to 3 seconds.', '半径 3 单位内的机器以 40% 速度运行，最长 3 秒。')}</p></li>
      <li><strong>{t('Recall', '召回茶宠')}</strong><p>{t('Press Q again to recall early, or let the field expire.', '再按 Q 可提前召回，时间耗尽也会自动结束。')}</p></li>
    </ol>
    <FactoryTiming />
    <CaseTable caption={t('Reading the factory floor', '读懂工厂里的六种机关')} headers={[t('Mechanism', '机关'), t('Visible cue', '可见信号'), t('Player response', '应对方式')]} rows={[
      [t('Conveyors & slopes', '传送带与斜坡'), t('The belt shows its direction of travel.', '带面滚动显示运行方向。'), t('Ride downhill. Refill long-term energy before climbing against it.', '顺带下行，逆带爬坡前先恢复长效能量。')],
      [t('Periodic platforms', '周期平台'), t('An outline marks a gap. A solid platform supports weight.', '轮廓表示悬空，实体出现时才能落脚。'), t('Wait on stable ground, then cross while solid.', '在安全台面等待，趁平台实体化后再跳。')],
      [t('Freight crates', '货运箱'), t('Full-size boxes block the beam and carry weight.', '完整货箱能挡住扫描，也能承重。'), t('Ride on top or crouch alongside. Step off before the box shrinks.', '可搭乘，也可蹲在侧面躲避。缩小前及时离开。')],
      [t('Downward presses', '下压机'), t('The warning light comes on before the strike.', '压头下落前先亮起警示灯。'), t('Cross while raised. Slowing a lowered plate also prolongs the danger.', '在抬起时穿过。压下时减速也会延长危险。')],
      [t('Electric barriers', '持续电障'), t('A fixed arc marks a live boundary.', '持续亮起的电弧划出了边界。'), t('Reach the next side landing to go around it.', '借旁边的平台绕过带电区。')],
      [t('Timed gates', '周期电闸'), t('Endpoint lights show power off, precharge and live.', '端点灯显示断电、预充与通电。'), t('Watch the full cycle and cross while the arc is off.', '观察一轮变化，在电弧关闭的窗口通过。')],
    ]} />
  </Chapter>
}
