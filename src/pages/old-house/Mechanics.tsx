import { useState } from 'react'
import { useSite } from '../../lib/SiteContext'
import { oldHouseAsset } from './media'
import Still from './Still'
import Tabs from './Tabs'

function CoreLoop() {
  const { t } = useSite()
  const [chosen, choose] = useState(0)
  const [hovered, hover] = useState<number | null>(null)
  const active = hovered ?? chosen
  const rings = [
    { x: 91, y: 82, dy: -8, lines: [t('Light ⇄ Action', '光影协作')], color: '#7c8a3e',
      body: t('The puppet pushes a box and the player moves the brass lamp. A shadow can become a stair, a lift or a diagonal crane. The shadow figure rides it to a switch that opens the puppet’s path.',
        '木偶推箱，玩家移灯。箱影便能成为台阶、升降梯或斜向吊臂。墙影乘着它触到开关，再替木偶打开前路。') },
    { x: 211, y: 82, dy: -12, lines: [t('Perspective', '视角'), t('Freeze', '冻结')], color: '#007697',
      body: t('Through the camera, a short plank can line up with a distant ledge. Pressing the shutter fixes that shape in space. The new bridge supports the puppet and casts a second path on the wall.',
        '从相机里看，短板可以接上远处的平台。按下快门，这个形状便固定在空间中。新桥承住木偶，也把另一条路投在墙上。') },
    { x: 151, y: 170, dy: 4, lines: [t('Non-Euclidean', '非欧'), t('Box', '木盒')], color: '#926837',
      body: t('Turning the box a quarter turn reveals depth that was hidden head-on. A shadow bends onto the next wall. Once both figures reach the exit, another face of the box opens into the next room.',
        '将木盒转过四分之一圈，正面藏住的深度便显露出来，影路也能绕上相邻的墙。两个角色抵达出口后，木盒的下一面会打开另一个房间。') },
  ]
  return <div className="oh-loop-row">
    <svg className="oh-loop" viewBox="0 0 302 248" role="group" aria-label={t('Explore the three mechanics', '探索三种相互作用的机制')} onPointerLeave={() => hover(null)}>
      {rings.map(({ x, y, dy, lines, color }, i) => <g key={i} tabIndex={0} role="button" aria-label={lines.join(' ')}
        aria-pressed={chosen === i} aria-controls="oh-loop-copy" data-active={active === i}
        onPointerEnter={event => { if (event.pointerType !== 'touch') hover(i) }}
        onClick={() => { choose(i); hover(null) }}
        onFocus={() => hover(null)}
        onKeyDown={event => { if (event.key === 'Enter' || event.key === ' ') { event.preventDefault(); choose(i); hover(null) } }}>
        <circle cx={x} cy={y} r="67" fill={active === i ? color : 'transparent'} fillOpacity=".13" stroke={color} />
        <circle className="oh-loop-seam" cx={x} cy={y} r="61" stroke={color} />
        <text x={x} y={y + dy} textAnchor="middle">{lines.map((line, k) => <tspan key={k} x={x} dy={k ? 19 : 0}>{line}</tspan>)}</text>
      </g>)}
    </svg>
    <div className="oh-loop-copy" id="oh-loop-copy" aria-live="polite">
      <h3>{t('Core Loop', '核心循环')}</h3>
      <p><strong>{rings[active].lines.join(' ')}</strong></p><p>{rings[active].body}</p>
    </div>
  </div>
}

function FreezeStudy() {
  const { t } = useSite()
  const [state, select] = useState(0)
  const [zoomed, zoom] = useState(false)
  const teal = state === 0
  return <div className="oh-freeze">
    <h3>{t('Dual-State Freeze', '双态冻结')}</h3>
    <Tabs id="oh-freeze" label={t('Freeze state', '冻结状态')} labels={[t('Teal · Walkable Bridge', '青绿 · 可行走的桥'), t('Amber · Shadow Screen','琥珀 · 造影屏风')]}
      colors={['#4c9c93','#c58136']} index={state} onSelect={select} />
    <div id="oh-freeze-panel" role="tabpanel" tabIndex={0} aria-labelledby={'oh-freeze-tab-' + state}>
      <div className="oh-shot-pair">
        <Still file={teal ? 'finder-teal' : 'finder-amber'} alt={teal ? t('The eyepiece shows a teal outline over a plank aligned with the cabinet.', '目镜中的青绿轮廓与远处柜边对齐。') : t('The eyepiece shows an amber rectangle seen from below.', '仰拍时，目镜中的矩形变为琥珀色。')} caption={t('Through the eyepiece', '目镜中的预览')} />
        <Still file={teal ? 'bridge-paper' : 'amber-screen'} alt={teal ? t('A developed photograph spans the gap. Soft gold dashes mark its paper edges.', '显影后的相纸跨过缺口，柔和的金色虚线勾出纸边。') : t('The exposed amber plank stands steeply beside the puppet and casts a high shadow.', '琥珀色陡板立在木偶身旁，将影子投向高处。')} caption={t('After the shutter', '按下快门后')} />
      </div>
      <p><strong className="oh-angle">{teal ? '≤ 35°' : '> 35°'}</strong>{teal
        ? t('A level exposure makes a solid bridge. Soft gold dashes mark the paper edge as the puppet and crate cross.', '平缓的曝光面变成实体桥。木偶和箱子都能跨过，柔和的金色虚线勾出纸边。')
        : t('An upward exposure makes a steep screen. It catches the lamp and casts a high route for the wall shadow.', '仰拍会冻出陡峭的屏风。它截住灯光，为墙影投出一条高路。')}</p>
    </div>
    <p className="oh-reversal"><strong>{t('Form reversal', '形态反转')}</strong> {t('The storage-room wardrobe first gives the shadow a tall ladder. Photographed from above, the same wardrobe flattens into a step for the puppet.',
      '储藏室的衣柜先以高高的柜影充当影梯。再从上方俯拍，同一个衣柜就能压成给木偶垫脚的矮台。')}</p>
    <ol className="oh-exposure" aria-label={t('The life of a photograph', '一张相纸的经历')}>
      <li><button type="button" className="oh-optics" aria-pressed={zoomed} aria-label={t('Toggle eyepiece magnification', '切换目镜倍率')} onClick={() => zoom(!zoomed)}>
        <img src={oldHouseAsset(zoomed ? 'eyepiece-close.webp' : 'finder-teal.webp')} alt={t('The plank through the optical viewfinder', '光学目镜里的木板')} loading="lazy" />
        <b>{zoomed ? '2×' : '1×'} ⇄</b>
      </button><strong><span className="oh-number">1</span>{t('Frame', '取景')}</strong><p>{t('Turn the lens ring to choose the framing for the print.', '转动镜环变焦，相纸会留下目镜里的构图。')}</p></li>
      <li><video controls playsInline preload="none" muted poster={oldHouseAsset('exposed-print.webp')} src={oldHouseAsset('developing-film.mp4')} aria-label={t('Watch a print eject, develop and fly into the gap', '观看相纸吐出、显影并飞入缺口')} />
        <strong><span className="oh-number">2</span>{t('Develop', '显影')}</strong><p>{t('The sheet ejects, develops in mid-air and unfolds into a bridge.', '相纸从前槽吐出，在空中显影，飞入缺口展开成桥。')}</p></li>
      <li><Still file="reload" alt={t('A blank sheet lifts out of the green film pack beside the box.', '木盒旁的绿色相纸包装中抽出一张空白纸。')} />
        <strong><span className="oh-number">3</span>{t('Reload', '装纸')}</strong><p>{t('Draw a fresh sheet from the desk pack and slide it into the camera base.', '从桌边纸盒抽出新相纸，送进机底的纸舱。')}</p></li>
    </ol>
  </div>
}

function LampRails() {
  const { t } = useSite()
  const [active, setActive] = useState(0)
  const rails = [
    { name: t('Free Rail', '自由移灯'), path: 'M9 28 L49 10 M9 10 L49 28', body: t('Entryway and study · Move the lamp sideways or down to turn a box shadow into a step or a lift.', '玄关与书房 · 灯可以侧移和升降，让箱影成为一级台阶或一部升降梯。') },
    { name: t('Curved Arm', '弧形摇臂'), path: 'M7 30 Q23 1 51 13', body: t('Parlor · Swing the arm along its arc until two separate shadows overlap.', '客厅 · 沿圆弧摆动灯臂，让两道分开的影子相接。') },
    { name: t('Fixed Top Rail', '顶部直轨'), path: 'M6 14 H52 M8 10 V20 M50 10 V20', body: t('Attic and storage room · Lamp height is fixed. The furniture height now determines how far its shadow can reach.', '阁楼与储藏室 · 灯的高度固定，家具本身的高度决定了影子能延伸多远。') },
    { name: t('90° L-Corner Rail', '90° 转角轨'), path: 'M8 8 V28 H51', body: t('Corner hallway · Slide the lamp around the elbow to carry a shadow from the back wall onto the side wall.', '转角走廊 · 把灯滑过弯角，让同一道影子从后墙转上侧墙。') },
  ]
  return <div className="oh-rail-block">
    <h3>{t('Lamp Rails', '灯轨演进')}</h3>
    <div className="oh-rails" role="group" aria-label={t('Lamp rail progression', '灯轨活动范围的变化')}>
      {rails.map((rail, i) => <button type="button" key={i} aria-pressed={i === active} aria-controls="oh-rail-note" onClick={() => setActive(i)}>
        <svg viewBox="0 0 60 40" aria-hidden="true"><path d={rail.path} /></svg>{rail.name}
      </button>)}
    </div>
    <p id="oh-rail-note" aria-live="polite">{rails[active].body}</p>
  </div>
}

export default function Mechanics() {
  const { t } = useSite()
  return <section id="mechanics" data-thread-chapter className="study-section">
    <h2>{t('Mechanics', '游戏机制')}</h2><CoreLoop /><FreezeStudy /><LampRails />
  </section>
}
