import { ResultFigure, ResultsSection, ResultsTable } from '../components/ProjectResults'
import { useSite } from '../lib/SiteContext'

export function HoldLightResults() {
  const { t } = useSite()
  return <ResultsSection title={t('Climbing study results', '攀岩研究结果')} context={t(
    'Twelve climbers (six blind, six with low vision) each tried three routes with a human guide and three with HoldLight. The guide gave a route summary and offered cues on request or when a climber got stuck. We counterbalanced the order and kept human safety support in both conditions.',
    '12 位攀岩者（6 位盲人、6 位低视力者）每人各爬了 3 条人工引导路线和 3 条 HoldLight 路线。人工引导时，向导先概述路线，等攀岩者提问或遇到困难再给提示。两种条件的先后顺序做了平衡，现场始终有人负责安全保护。',
  )}>
    <div className="result-spread">
      <div className="result-images result-phones">
        <ResultFigure file="holdlight/results/route-check.webp" width={368} height={800}
          title={t('Before the climb', '上墙前')}
          alt={t('Interface prototype with a red route traced between holds on the wall.', '界面原型在岩壁照片上用红线连接同一路线的岩点。')}
          note={t('A companion can check the highlighted route.', '同伴可以核对高亮路线。')} />
        <ResultFigure file="holdlight/results/on-wall-session.png" width={252} height={445}
          title={t('On the wall', '攀爬中')}
          alt={t('A hand taps a mounted phone showing the climbing wall, with a climber high on the wall behind it.', '一只手正在点按支架上的手机，屏幕显示岩壁，背景中一名攀岩者已爬到高处。')}
          note={t('HoldLight in use at the foot of the wall during a climb.', '攀爬过程中，现场人员在岩壁下使用 HoldLight。')} />
      </div>
      <div>
        <ResultsTable caption={t('Medians across 12 climbers', '12 位攀岩者的中位数')}
          columns={[t('Measure', '指标'), t('Guide', '人工'), 'HoldLight']}
          rows={[
            [t('Route score (0–4)', '路线理解（0–4 分）'), '2.0', '3.5'],
            [t('Breakdowns while locating the next hold', '寻找下一岩点时受阻（次）'), '4.0', '2.0'],
            [t('Requests for route help', '路线信息求助次数'), '3.5', '1.0'],
            [t('Perceived autonomy (1–5)', '自主感自评（1–5 分）'), '3.0', '5.0'],
            [t('Time (m:ss)', '用时（分∶秒）'), '4:15', '4:30'],
          ]} />
        <p className="result-note">{t(
          'With HoldLight, climbers scored higher on route understanding (p = .005) and asked the guide fewer questions about the route (p = .003). The difference in climbing time was inconclusive (p = .420).',
          '使用 HoldLight 时，攀岩者的路线理解得分更高（p = .005），向向导询问路线的次数更少（p = .003）。两种条件的用时差异未达到统计显著（p = .420）。',
        )} <a href="https://arxiv.org/html/2610.13445v1#S6.T4" target="_blank" rel="noreferrer">{t('ASSETS ’26, Table 4', 'ASSETS ’26 论文表 4')} ↗</a></p>
      </div>
    </div>
    <div className="holdlight-study-limit">
      <h3>{t('Where a guide was still needed', '什么时候仍然需要向导')}</h3>
      <p>{t(
        'Glare on the wall contributed to manual corrections in 7 of 36 initial scans. In three trials the tracker selected a hold on a neighbouring route, and the climber paused to ask a guide. These short indoor sessions also kept a person responsible for safety on every climb.',
        '36 次初始扫描中，有 7 次需要人工修正，常见原因是岩点反光。在 3 次试爬中，系统认成了相邻路线的岩点，攀岩者暂停并请向导帮忙。这些短时室内实验每次都由现场人员负责安全保护。',
      )}</p>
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
