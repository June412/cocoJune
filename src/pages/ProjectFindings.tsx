import { ResultFigure, ResultsSection, ResultsTable } from '../components/ProjectResults'
import { holdLightPaper } from '../data/content'
import { useSite } from '../lib/SiteContext'

export function HoldLightResults() {
  const { t } = useSite()
  return <ResultsSection title={t('Climbing study results', '攀岩研究结果')} context={t(
    'Twelve climbers (six blind, six with low vision) climbed three routes with on-demand human guidance and three with HoldLight. We balanced the order and provided safety support on every route.',
    '12 位攀岩者（6 位盲人、6 位低视力者）分别在按需人工引导和 HoldLight 引导下各攀爬 3 条路线。两种条件的顺序经过平衡，全程提供安全保护。',
  )}>
    <div className="result-spread">
      <div className="result-images result-phones">
        <ResultFigure file="holdlight/results/route-check.webp" width={368} height={800}
          title={t('Before the climb', '上墙前')}
          alt={t('Interface prototype with a red route traced between holds on the wall.', '界面原型在岩壁照片上用红线连接同一路线的岩点。')}
          note={t('A companion can check the highlighted route.', '同伴可以核对高亮路线。')} />
        <ResultFigure file="holdlight/results/next-hold.webp" width={464} height={837}
          title={t('On the wall', '攀爬中')}
          alt={t('Mobile guidance screen with a four-o’clock cue for the left hand and a replay button.', '手机引导界面提示左手向四点钟方向移动，并提供重播按钮。')}
          note={t('The climber can replay the next-hold cue.', '攀岩者可以重听下一岩点的方位。')} />
      </div>
      <div>
        <ResultsTable caption={t('Medians across 12 climbers', '12 位攀岩者的中位数')}
          columns={[t('Measure', '指标'), t('Guide', '人工'), 'HoldLight']}
          rows={[
            [t('Route score (0–4)', '路线理解（0–4 分）'), '2.0', '3.5'],
            [t('Requests for route help', '路线信息求助次数'), '3.5', '1.0'],
            [t('Time (m:ss)', '用时（分∶秒）'), '4:15', '4:30'],
          ]} />
        <p className="result-note">{t(
          'Climbers understood the route better (p = .005) and asked fewer route questions (p = .003). The time difference was inconclusive (p = .420).',
          '路线理解得分提高（p = .005），路线信息求助减少（p = .003）。用时差异未达到统计显著（p = .420）。',
        )} <a href={holdLightPaper.url} target="_blank" rel="noreferrer">{t('ASSETS ’26, Table 4', 'ASSETS ’26 论文表 4')} ↗</a></p>
      </div>
    </div>
  </ResultsSection>
}

export function BrewingResults() {
  const { t } = useSite()
  return <ResultsSection title={t('Brewing outcomes', '泡茶结果')} context={t(
    'Two playthroughs used the same light Tieguanyin. The serving screen shows what the player can do next.',
    '两次游玩选了同一款清香铁观音。上茶时，结算画面会告诉玩家接下来能做什么。',
  )}>
    <div className="result-images">
      <ResultFigure file="between-sips/results/empty-cups.webp" width={1400} height={814}
        title={t('Empty cups', '空杯上茶')}
        alt={t('The Chinese serving screen shows empty cups and offers a fresh brew.', '空杯的结算界面提示「尚未成茶」，可以重新调茶。')}
        note={t('With no tea served, brewing again returned the player to tea selection.', '没有茶入杯，选择重新调茶后回到选茶界面。')} />
      <ResultFigure file="between-sips/results/spirit-score.webp" width={1400} height={814}
        title={t('Spirit tea · 99.7/100', '灵茶 · 99.7 分')}
        alt={t('The Chinese Spirit tea screen shows a 99.7 score and dialogue choices for both dream worlds.', '灵茶结算画面显示总分 99.7，并列出通往深层、浅层世界的对话选项。')}
        note={t('Both replies became available. Choosing to sit with the guest opened the Shallow World.', '两句回应都已开放。这次选择陪客人坐一会儿，进入了浅层世界。')} />
    </div>
    <dl className="result-stats" aria-label={t('Spirit tea subscores out of 100, weighted equally', '灵茶四项得分，各占 25%，满分均为 100')}>
      <div><dt>{t('Water filling', '注水')}</dt><dd>99.9 / 100</dd></div>
      <div><dt>{t('Steeping', '候茶')}</dt><dd>100 / 100</dd></div>
      <div><dt>{t('Pouring', '斟茶')}</dt><dd>100 / 100</dd></div>
      <div><dt>{t('Portion balance', '分杯')}</dt><dd>98.7 / 100</dd></div>
    </dl>
  </ResultsSection>
}

export function FreezeResults() {
  const { t } = useSite()
  return <ResultsSection title={t('Freeze and collision test', '冻结与碰撞验证')} context={t(
    'One board, two cameras. Each camera stayed fixed while the Unity prototype changed the board’s depth.',
    '同一块板、两个机位。Unity 原型改变板的深度时，两个机位均保持固定。',
  )}>
    <div className="result-spread">
      <div><h3>{t('Original viewpoint', '原视点')}</h3><div className="result-images result-sequence">
        <ResultFigure file="perspective-freeze/results/fixed-before.webp" width={1920} height={1080}
          title={t('Before freezing', '冻结前')} alt={t('Original camera showing the board before its depth changes.', '冻结前，原机位看到的板与远端平台。')} />
        <ResultFigure file="perspective-freeze/results/fixed-after.webp" width={1920} height={1080}
          title={t('After freezing', '冻结后')} alt={t('Same camera after freezing, with the board occupying the same silhouette.', '冻结后，从同一机位看到的板仍保持原有轮廓。')} />
      </div><p className="result-note">{t(
        'Only 16 of 2,073,600 pixels changed. The largest change in any colour channel was 1/255.',
        '逐像素比对了 2,073,600 个位置，仅 16 个有变化。单个颜色通道最大差值为 1/255。',
      )}</p></div>
      <div><h3>{t('Side view', '侧视')}</h3><div className="result-images result-sequence">
        <ResultFigure file="perspective-freeze/results/side-before.webp" width={1230} height={544}
          title={t('Gap before freezing', '冻结前的缺口')} alt={t('Side camera shows a gap between the end of the short board and the far platform.', '侧面可以看到短板与远端平台之间留有空隙。')} />
        <ResultFigure file="perspective-freeze/results/side-after.webp" width={1230} height={544}
          title={t('Test ball reaches the platform', '测试球抵达平台')} alt={t('The extended board spans the gap and the yellow collision-test ball has reached the far platform.', '变长的板跨过缺口，黄色碰撞测试球已到达远端平台。')} />
      </div><p className="result-note">{t(
        'The longer board supported the ball all the way across the gap.',
        '伸长的板提供了连续的碰撞面，测试球顺利通过。',
      )}</p></div>
    </div>
  </ResultsSection>
}

export function SphereResults() {
  const { t } = useSite()
  return <ResultsSection title={t('Sphere boundary check', '球体边缘验证')} context={t(
    'I reconstructed the projection from a calibration volume containing a sphere of radius 20 mm. On the 256 × 256 detector, each pixel spans 1 mm.',
    '从半径 20 mm 的标准球体模数据重建投影，用理论边界核对结果。探测器为 256 × 256 像素，每个像素对应 1 mm。',
  )}>
    <div className="result-images">
      <ResultFigure file="xray/results/sphere-boundary.webp" width={1000} height={620}
        title={t('Predicted outline over the projection', '预测边界叠加到投影上')}
        alt={t('A circular grayscale sphere projection with a dashed outline marking its calculated boundary.', '灰度球体投影上叠加了表示理论边界的虚线圆。')} />
      <ResultFigure file="xray/results/sphere-edge.webp" width={1000} height={620}
        title={t('Outermost pixel with a signal', '最外侧的信号像素')}
        alt={t('The detail marks the theoretical boundary at 40.032 mm and the last detected pixel centre at 40.50 mm.', '局部放大图标出 40.032 mm 的理论边界和 40.50 mm 处最后一个有信号的像素中心。')}
        note={t('The dot marks the last pixel centre with optical depth above 10⁻⁶.', '圆点标出光学厚度大于 10⁻⁶ 的最后一个像素中心。')} />
    </div>
    <dl className="result-stats">
      <div><dt>{t('Predicted radius', '理论投影半径')}</dt><dd>40.032 mm</dd></div>
      <div><dt>{t('Measured on both axes', '横纵轴实测半径')}</dt><dd>40.50 mm</dd></div>
      <div><dt>{t('Difference', '差值')}</dt><dd>0.468 px</dd></div>
    </dl>
  </ResultsSection>
}

export function GreetingCardResults() {
  const { t } = useSite()
  return <ResultsSection title={t('Window-size test', '窗口尺寸测试')} context={t(
    'The same anniversary scene was rendered three seconds into the celebration at 0.65× zoom. Only the window width changed.',
    '在庆祝动画开始后第 3 秒抓取同一场景，缩放固定为 0.65 倍，只改变窗口宽度。',
  )}>
    <div className="result-images result-viewports">
      <ResultFigure file="reports/card/results/campus-wide.webp" width={960} height={540}
        title={t('960 × 540 · full greeting', '960 × 540 · 标题完整')}
        alt={t('Wide OpenGL capture showing the full anniversary greeting above the campus buildings.', '宽窗口的 OpenGL 画面中，完整的周年祝词位于校园建筑上方。')}
        note={t('The main building and the block on its right are both visible.', '主楼与右侧楼体都清晰可见。')} />
      <ResultFigure file="reports/card/results/campus-narrow.webp" width={600} height={540}
        title={t('600 × 540 · cropped greeting', '600 × 540 · 标题被裁切')}
        alt={t('Narrow OpenGL capture clips both ends of the greeting and shows overlapping campus façades.', '窄窗口的 OpenGL 画面裁掉祝词两端，右侧楼体与主楼产生遮挡。')}
        note={t('Both ends of the title are clipped. The right façade overlaps the main building.', '祝词两端被裁掉，右侧楼体遮住了部分主楼。')} />
    </div>
  </ResultsSection>
}

export function CyberTravelResults() {
  const { t } = useSite()
  return <ResultsSection title={t('Street loop test', '街区循环测试')} context={t(
    'The street offset z wraps every 3,600 game units. The frames are one walking step (1.9 units) apart, with the same camera and daylight.',
    '街道位移 z 每 3,600 个游戏单位回绕一次。保持同一视角和日照，每向前走一步（1.9 单位）截取一帧。',
  )}>
    <div className="result-images">
      <ResultFigure file="reports/travel/results/loop-before.webp" width={1000} height={600}
        title={t('Before the wrap', '回绕前')} note="z = −3598.54"
        alt={t('Approaching the loop boundary along the road centreline, with dark façades close to the camera.', '沿路面中线接近循环边界，两侧近景为深色楼面。')} />
      <ResultFigure file="reports/travel/results/loop-wrap.webp" width={1000} height={600}
        title={t('First step across', '跨过边界')} note="z = −0.44"
        alt={t('Across the boundary, the centreline continues but new façades appear alongside the camera.', '跨过边界后，道路中线仍然相接，镜头两侧的近景楼面已经改变。')} />
      <ResultFigure file="reports/travel/results/loop-after.webp" width={1000} height={600}
        title={t('One step later', '再向前一步')} note="z = −2.34"
        alt={t('A further step on the same road shows the new façades and continued lane markings.', '再向前走一步，新的近景楼面仍然可见，车道标线向前延伸。')} />
    </div>
    <p className="result-note">{t(
      'Follow the centreline across the three frames. It stays aligned through the wrap, while the façades nearest the camera switch.',
      '沿三张图的道路中线看，跨界时标线能接上，两侧的近景楼面则会换样。',
    )}</p>
  </ResultsSection>
}
