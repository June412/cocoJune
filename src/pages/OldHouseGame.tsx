import { StitchedVideo } from '../components/ProjectDemoVideo'
import ProjectReader from '../components/ProjectReader'
import { useSite } from '../lib/SiteContext'
import Mechanics from './old-house/Mechanics'
import PuppetViewer from './old-house/PuppetViewer'
import RoomExplorer from './old-house/RoomExplorer'
import Still from './old-house/Still'
import { oldHouseAsset } from './old-house/media'
import './old-house.css'

function Hero() {
  const { t } = useSite()
  const stats = [
    ['6', t('Non-Euclidean Rooms', '非欧房间')],
    ['3D ⇄ 2D', t('Real-Time Shadow Coupling', '实时光影联动')],
    ['72 Hz', t('Standalone VR Target', '一体机目标刷新率')],
    ['0 B', t('Hot-Path GC Allocation', '高频运算内存分配')],
  ]
  return <header className="oh-hero">
    <a className="eyebrow" href="#/projects/perspective-freeze">← Perspective Freeze</a>
    <div className="oh-hero-spread">
      <div>
        <h1 id="overview" data-thread-chapter data-thread-start>{t('Old House', '旧屋')}</h1>
        <p className="oh-tagline">{t('A non-Euclidean VR diorama puzzle about packing away memory.', '一款关于收拾旧日记忆的非欧 VR 箱庭解谜游戏。')}</p>
        <ul className="oh-tags">
          <li>Meta Quest 3 · VR &amp; MR</li><li>Unity · URP · OpenXR</li>
          <li>{t('Solo Design & Tech Art', '独立设计与技术美术')}</li>
        </ul>
      </div>
      <div className="oh-reel"><StitchedVideo src={oldHouseAsset('gameplay-reel.mp4')} poster={oldHouseAsset('reel-poster.webp')}
        title={t('Old House · gameplay reel', '《旧屋》实机演示')} aspect="16 / 9" border="blue" /></div>
    </div>
    <dl className="oh-stats">{stats.map(([value, label]) => <div key={value}><dt>{label}</dt><dd>{value}</dd></div>)}</dl>
  </header>
}

function Story() {
  const { t } = useSite()
  const cast = [
    [t('You (Outside)', '盒外的玩家'), t('Present Self', '当下的自己'), t('Move the brass lamp, aim the camera and turn the six-sided box.', '推移黄铜灯，举起相机，转动六面木盒。')],
    [t('3D Puppet', '立体木偶'), t('Moving On', '准备出发'), t('Walks the furniture, pushes boxes and holds down heavy floor switches.', '走过家具，推开箱子，踩住沉重的地面压板。')],
    [t('2D Shadow', '墙上剪影'), t('Left Behind', '仍有牵挂'), t('Climbs furniture shadows on the wallpaper to reach high wall switches.', '沿墙纸上的家具投影攀爬，触到高处的开关。')],
  ]
  const beats = [
    ['lamp-lit', t('Light the Lamp', '点亮台灯'), t('Switch on the desk lamp to unseal the box.', '点亮桌灯，解开木盒的封印。'), t('The box opens in lamplight to reveal the first room.', '桌灯亮起，木盒打开，露出第一间房。')],
    ['silent-cues', t('Silent Cues', '无声的回应'), t('A wave, a glance back, a spark when one helps the other.', '挥手、回望，彼此搭把手时亮起一簇星光。'), t('Golden sparks appear above the puppet at the bridge.', '金色星光浮现在桥边的木偶上方。')],
    ['keepsakes', t('Six Keepsakes', '六件纪念物'), t('Each room leaves a journal stamp and a keepsake on the desk.', '每过一间房，手账添一枚印章，桌边多一件纪念物。'), t('A key, bookmark, coaster, button, yarn ball and doorplate sit in a row.', '钥匙、书签、杯垫、纽扣、毛线团和门牌在桌边排成一列。')],
    ['morning-door', t('Morning Door', '晨光里的门'), t('Her shadow settles beneath her shoes. The box ties shut.', '影子滑回鞋底，木盒系绳封存。'), t('Morning light falls across the doormat as the puppet reaches the threshold.', '木偶抵达门槛，晨光斜落在门垫上。')],
  ]
  return <section id="story" className="study-section" data-thread-chapter>
    <h2>{t('The Story', '故事')}</h2>
    <div className="oh-story-spread">
      <div>
        <p>{t('On the last night before moving out, a six-sided wooden box sits on a quiet desk beside a brass lamp and a vintage camera. Each face opens into a different room of an old home—fractured by memory, separating a small 3D puppet from her 2D wall shadow. Instead of picking them up directly, you reshape their world through light, perspective, and turning the box itself.',
          '搬家前的最后一晚，安静的书桌上摆着一只六面木盒、一盏黄铜灯和一台老相机。木盒每一面都通向旧家的一间房。记忆把房间拆散，也把小木偶和她墙上的影子分开了。玩家在盒外移灯、取景、转动木盒，为她们重新搭出会合的路。')}</p>
        <div className="oh-cast">{cast.map(([name, role, text]) => <div key={name}><h3>{name}</h3><em>{role}</em><p>{text}</p></div>)}</div>
        <div className="oh-beats">{beats.map(([file, name, text, alt]) => <div key={file}>
          <Still file={file} alt={alt} /><h3>{name}</h3><p>{text}</p>
        </div>)}</div>
      </div>
      <PuppetViewer />
    </div>
  </section>
}

function DiegeticUX() {
  const { t } = useSite()
  const photos = [
    ['journal', t('Moving Journal', '搬家手账'), t('Coloured room tabs and a vermilion Packed stamp on a kraft-paper chapter list.', '牛皮纸章节表上的彩色房间标签和朱红色装箱印章。')],
    ['keepsakes', t('Desk Keepsakes', '桌边纪念物'), t('Six miniature mementos below the brass desk plaque.', '黄铜铭牌下排着六件微缩纪念物。')],
    ['lamp-lit', t('Opening Light', '开场灯光'), t('Warm light reaches the entryway as the wooden box opens.', '木盒敞开时，暖光照进玄关。')],
    ['reunion', t('Shadow Reunion', '双影重逢'), t('At the last door, the shadow slips onto the floor beneath the girl’s shoes.', '最后一道家门前，墙影回落到女孩脚下。')],
    ['sealed-box', t('Sealed Box', '系绳封箱'), t('The closed wooden box on the desk with its packing label, twine and six keepsakes.', '桌上的木盒已经合拢，封签、包裹绳与六件纪念物留在灯下。')],
  ]
  return <section id="desk" className="study-section" data-thread-chapter>
    <h2>{t('Diegetic UX', '桌上交互')}</h2>
    <div className="oh-desk-grid">{photos.map(([file, title, alt]) => <Still key={file} file={file} alt={alt} caption={title} />)}</div>
    <div className="oh-notes">
      <div><h3>{t('Tactile Desk UI', '桌上的界面')}</h3><p>{t('Choose a room by its coloured journal tab. A vermilion stamp marks it packed. Controls fold into a postcard, and light sweeps across the brass nameplate when a hint is ready.',
        '循着手账的彩色标签选房间，朱红印章记下已装箱的房间。操作说明收在桌角的明信片里，提示出现时，一道光掠过黄铜铭牌。')}</p></div>
      <div><h3>{t('Comfort & Accessibility', '舒适与无障碍')}</h3><p>{t('The rooms turn on a stationary tabletop. Seated Auto-Focus brings the box to chest height. One-Handed Assist holds the lamp where it is released, leaving the same hand free for the camera.',
        '房间在固定的桌面上转动。坐姿自动对焦把木盒调至胸前。单手辅助会把台灯锁在松手的位置，同一只手就能接着使用相机。')}</p></div>
      <div><h3>{t('Progressive Soundscape', '渐次成形的配乐')}</h3><p>{t('Each room adds one synchronised layer of music box or nylon-string guitar. At the last door, all six layers resolve into a chord.',
        '每间房加入一层同步的八音盒或尼龙弦吉他声。最后一道家门开启时，六层旋律合成一个和弦。')}</p></div>
    </div>
  </section>
}

function Engineering() {
  const { t } = useSite()
  return <section id="engineering" className="study-section" data-thread-chapter>
    <h2>{t('Engineering', '技术实现')}</h2>
    <div className="oh-notes oh-engineering">
      <div><h3>{t('Stencil-Masked Portals', '模板遮罩视窗')}</h3><p>{t('Each box face writes its own URP stencil value (1–6). Single-pass instanced stereo preserves binocular depth through all six openings and avoids a separate render texture for each portal.',
        '盒子的六个面分别写入 1–6 号 URP 模板值。单通道实例化立体渲染保留双眼深度，也省去了为每个视窗单独绘制渲染纹理的开销。')}</p></div>
      <div><h3>{t('Analytic 2D Shadows', '解析式二维投影')}</h3><p>{t('Clipper2 and LibTessDotNet project convex shapes across walls while preserving openings. The same geometry draws the shadow, finds steps and carries the figure. Wall and floor shadows both transmit about 45% of the light.',
        'Clipper2 与 LibTessDotNet 将凸形代理投到多面墙上，同时保留镂空。同一份几何用于绘制阴影、识别台阶和承载墙影。地面与墙面的阴影透光率均约为 45%。')}</p></div>
      <div><h3>{t('Deterministic Core', '确定性几何核心')}</h3><p>{t('The engine-independent C# geometry core allocates 0 B on its hot path. The corner scene takes about 656 draw calls with two cameras. Across 360 simulated hand-jitter trials, 349 alignments held (96.9%).',
        '独立于引擎的 C# 几何核心在高频运算中分配 0 B 内存。转角场景双机位绘制约需 656 次调用。360 次模拟手抖取景中，349 次仍能对齐，成功率为 96.9%。')}</p></div>
    </div>
  </section>
}

export default function OldHouseGame() {
  return <ProjectReader id="old-house"><article className="graphics-report old-house-page">
    <Hero />
    <div className="report-transcript">
      <Story /><Mechanics /><RoomExplorer /><DiegeticUX /><Engineering />
    </div>
  </article></ProjectReader>
}
