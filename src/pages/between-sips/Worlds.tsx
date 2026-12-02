import { useSite } from '../../lib/SiteContext'
import { ProjectZoomButton } from '../../components/ProjectImageZoom'
import { assetUrl } from '../../data/projectVisuals'
import { Chapter, Plate, SceneSequence } from './CaseElements'
import FactoryTiming from './FactoryTiming'
import { plateSizes } from './plateSizes'
import PlayerJourney from './PlayerJourney'

export function ShallowWorld() {
  const { t } = useSite()
  return <Chapter id="shallow-world" title={t('Shallow World', '浅层世界')}>
    <h3>{t('Realm of Shattered Time', '碎时之境')}</h3>
    <p>{t('Murky tea opens this route. The first conveyor carries you towards a press. From there, a chain of short landings leads down to a red STOP button.', '浊茶通往浅层世界。第一条传送带把你送向压机。从这里换过几个高低落脚点，就能看见下方的红色停止按钮。')}</p>
    <figure className="sips-map-wide">
      <Plate name="shallow-map" alt={t('Panorama of the shallow level, from the green press hall on the left down to the orange exit on the right.', '浅层全景。路线从左侧青绿色压机车间向下延伸，尽头是橙色的出口。')} />
      <figcaption>{t('The shallow route runs from left to right. Each transfer leaves the next landing in view.', '浅层路线从左向右展开，起跳前可以先看清下一个落点。')}</figcaption>
    </figure>
    <h3>{t('Layout Studies', '关卡布局推演')}</h3>
    <div className="sips-study-pairs">
      {([
        ['layout-belts', 'belt-study', t('Conveyors and presses', '传送带与压机')],
        ['layout-heights', 'motion-heights', t('Upper and lower connections', '上下层的连接')],
        ['layout-exit', 'motion-exit', t('The descent to STOP', '通向 STOP 的下行段')],
      ] as const).map(([plan, motion, title]) => <figure key={plan}>
        <Plate name={plan} alt={title + t(' · layout', ' · 布局图')} /><Plate name={motion} alt={title + t(' · motion study', ' · 动态推演')} />
        <figcaption>{title}</figcaption>
      </figure>)}
    </div>
    <SceneSequence label={t('Shallow-world progression', '浅层行进路线')} scenes={[
      { image: 'belt-study', title: t('Read the rhythm', '读懂机器节奏'), detail: t('Watch one press cycle before crossing its belt.', '先看完压机的一次升降，再踏上传送带。'), alt: t('Painted motion study of conveyors and overhead presses.', '传送带与上方压机的动作草图。') },
      { image: 'transfer-study', title: t('Change heights', '换到另一层'), detail: t('Use slopes and small platforms to reach the upper or lower connection.', '用斜坡与短平台在上下两条连接之间换线。'), alt: t('Level plan showing two platform heights, slopes and connecting landings.', '浅层布局稿中用斜坡和小平台连接两个高度。') },
      { image: 'stop', title: t('STOP & escape', '停机并撤离'), detail: t('Hit STOP below the belt. Run towards the light as the supports shake and fall.', '在末段传送带下按下 STOP，趁支撑台摇晃坠落前跑向亮光。'), alt: t('The red STOP button underneath the last conveyor in the orange factory.', '橙色车间最后一条传送带下方的红色 STOP 按钮。') },
    ]} />
    <div className="sips-collapse">
      <figure><Plate name="collapse-warning" alt={t('The stepped support starts to shake after STOP.', '按下 STOP 后，阶梯状支撑开始摇晃。')} /><figcaption>{t('Warning · the camera follows the collapse back along the travelled route.', '预警 · 镜头沿着来路拍下逐段逼近的坍塌。')}</figcaption></figure>
      <figure><Plate name="collapse-fall" alt={t('A support falls behind Evan during the escape.', '撤离途中，Evan 身后的支撑已经坠落。')} /><figcaption>{t('Escape · control returns for the last crossing. Move right across the remaining supports and enter the light.', '撤离 · 最后一段恢复操控，向右穿过剩余支撑，进入亮光。')}</figcaption></figure>
    </div>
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
    <p>{t('Clear and spirit tea open this route. I laid out the factory as a V. Going down feels as effortless as watching another video. On the way back, every uphill belt pushes against you.', '清茶和灵茶都会通向深层世界。我把工厂摆成一个 V 形。下坡像顺手刷到下一条视频一样轻松，回来时，每一段上坡的传送带都推着你往回走。')}</p>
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
      <ul>
        <li>{t('Each jump shows its next landing and hazard. Walls and live boundaries close the shortcut to the lamp.', '起跳前可以看到下一处落点与障碍。墙和带电边界挡住了直达谷底台灯的捷径。')}</li>
        <li>{t('Climbable belts stay at 45° or less. A recovery landing leads back to a refill point after a missed jump.', '可攀爬传送带的坡度不超过 45°。失足后可以从缓冲平台返回补给点。')}</li>
        <li>{t('The upper checkpoint sits outside the pushback zone. Patrols, presses and gates appear individually before the route combines them.', '上层检查点位于击退范围之外。路线先分别介绍巡逻、压机和电闸，再把它们组合起来。')}</li>
      </ul>
    </details>
    <div className="sips-memory">
      <Plate name="pet-awakes" alt={t('At the bottom of the factory, Evan meets the capybara tea pet for the first time.', '在工厂谷底，Evan 第一次遇见醒来的水豚茶宠。')} />
      <blockquote><p>{t('“Tonight I want to lay out that unfinished drawing first. Even if I only sit with it a while.”', '“今晚回去，我想先把那张没画完的小画摊开。哪怕只坐一会儿。”')}</p>
        <cite>{t('Evan, back at the tea table', 'Evan，回到茶桌后')}</cite>
      </blockquote>
    </div>
    <PlayerJourney />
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
      <figure><Plate name="cover" alt={t('The guest crouches on the sheltered side of a moving freight crate on a sloping belt.', 'Evan 蹲在斜向传送带上，藏在移动货箱的背光侧。')} />
        <figcaption>{t('Hold S or ↓ to crouch beside a moving crate. Brief exposure raises a warning that fades back in cover.', '按住 S 或 ↓，蹲在货箱背光侧随箱移动。短暂暴露会触发警告，回到遮挡后会消退。')}</figcaption>
      </figure>
    </div>
    <p>{t('The scanner checks Evan’s head, shoulders and torso against the same obstacles as the visible beam. Crouching lowers the collider and all test points. Match the crate on the first crossing, then jump out as the next beam sweeps away. Filling the warning meter returns Evan to the checkpoint.', '扫描会检查 Evan 的头、肩与躯干，判断遮挡时使用与可见光束相同的障碍物。下蹲会同步降低碰撞体和检测点。第一次与货箱同步移动，下一次则趁光束移开跳出掩护。警戒槽蓄满后返回检查点。')}</p>
    <details className="sips-fold"><summary>{t('Scan geometry in Unity', 'Unity 中的扫描几何')}</summary>
      <figure><Plate name="scanner-code" alt={t('ScoutDrone.cs, lines 136–139, showing the sector boundary calculation.', 'ScoutDrone.cs 第 136–139 行的扇区边界计算。')} /><figcaption>ScoutDrone.cs · 136–139</figcaption></figure>
    </details>
    <div className="sips-robot-row">
      <figure><Plate name="robot-patrol" alt={t('Patrol drone from the design sheet.', '设定稿中的巡逻无人机。')} /><figcaption>{t('Patrol drone', '巡逻无人机')}</figcaption></figure>
      <figure><Plate name="robot-wheel" alt={t('Wheel robot from the design sheet.', '设定稿中的滚轮机器人。')} /><figcaption>{t('Wheel robot', '滚轮机器人')}</figcaption></figure>
      <figure><Plate name="robot-flying" alt={t('Flying robot from the design sheet.', '设定稿中的飞行机器人。')} /><figcaption>{t('Flying robot', '飞行机器人')}</figcaption></figure>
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
    <p>{t('Invalid ground or Esc costs nothing. Early recall spends the charge. Pausing freezes the field timer. Release Q before placing the pet again. The preview and slowdown sample the same control points, so a machine outside the field keeps its own clock.', '无效落点或按 Esc 取消均不耗能；提前召回不会返还消耗。暂停会冻结力场计时，再次放置前需要松开 Q。预览和减速使用同一组控制点，因此范围外的机器仍按原速运行。')}</p>
    <div className="sips-pair">
      <figure><Plate name="grounded-field" alt={t('The tea pet rests on the ground with the press control within its radius and the gate outside.', '茶宠落在地面，压机的控制点位于半径内，电闸在半径外。')} /><figcaption>{t('Position the field · the ground fixes its centre, and the upright press control falls inside.', '确认落点 · 地面决定力场中心，竖立的压机控制盒位于范围内。')}</figcaption></figure>
      <figure><Plate name="dangerous-phase" alt={t('The gate is off but the lowered plate still blocks Evan.', '电闸已经断电，压下的压板仍挡住 Evan。')} /><figcaption>{t('Dangerous phase · slowing a lowered plate prolongs the obstruction even if both gate arcs are off.', '危险相位 · 压板落下时放慢机器会延长阻挡，即使电闸的两条电弧都已断开。')}</figcaption></figure>
    </div>
    <FactoryTiming />
    <h3>{t('Reading the factory floor', '读懂工厂里的六种机关')}</h3>
    <div className="sips-machine-grid">{([
      ['mach-belt', t('Conveyors & slopes', '传送带与斜坡'), t('Downhill travel is free. Uphill travel spends long-term energy by distance, even on a slowed belt.', '顺带下坡免费。逆带上行按距离消耗长效能量，传送带减速也不会降低消耗。'), t('Read the belt direction and landings. Refill before climbing.', '先看带面方向和落点，再补充能量上坡。')],
      ['mach-platform', t('Periodic platforms', '周期平台'), t('The same clock controls drawing and collision. An outline marks absent support, dimming warns that the platform will disappear.', '同一时钟控制平台显隐和碰撞。轮廓表示悬空，渐暗则预告台面即将消失。'), t('Wait on stable ground and jump while the platform is solid.', '在稳定台面上等候，趁平台实体化时通过。')],
      ['mach-crate', t('Freight crates', '货运箱'), t('Boxes cross transfers and pass through pipes. Full-size crates carry weight and block scans. Shrunken or hidden boxes lose support.', '货箱能跨过带面间隙并穿过管道。完整货箱能承重、挡扫描，缩小或隐藏后失去支撑。'), t('Ride, clear or shelter behind a box. Ordinary freight carries no energy.', '可以搭乘、越过或躲在箱后。普通货箱不提供能量。')],
      ['mach-press', t('Downward presses', '下压机'), t('A lamp warns before descent. A strike to the head sends Evan back to a checkpoint.', '压头下落前先亮起警示灯。头部受到撞击会返回检查点。'), t('Wait outside the plate’s path and cross while it is raised.', '在压板行程之外等候，趁抬起时过路。')],
      ['mach-barrier', t('Continuous electric barriers', '持续电障'), t('Floor and wall arcs remain live. Contact causes failure and the tea pet cannot switch them off.', '地面和墙面的电弧持续带电，接触会失败，茶宠也无法令其断电。'), t('Use side platforms to clear the energized segment.', '借侧面落脚点绕过带电区。')],
      ['mach-gate', t('Timed electric gates', '周期电闸'), t('Endpoint lights show power off, harmless precharge and live. One clock drives the arc and hazard.', '端点灯显示断电、无伤害预充与通电，同一时钟驱动电弧和伤害。'), t('Cross in the safe interval. Slowing a live arc extends its danger.', '在安全窗口通过，若给通电中的电弧减速，会延长危险期。')],
    ] as const).map(([image, title, rule, response]) => <figure key={image}>
      <Plate name={image} alt={title + ' · ' + rule} />
      <figcaption><b>{title}</b><span>{rule}</span><span>{response}</span></figcaption>
    </figure>)}</div>
  </Chapter>
}
