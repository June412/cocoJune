import { useId, useState } from 'react'
import { useSite } from '../lib/SiteContext'

const levels = [
  { en: 'Whole route', zh: '整条路线', view: '0 0 240 160',
    cue: ['Start low on the left, climb up and right, then turn back towards the top centre.', '从左下方起步，先向右上方攀爬，再转回岩壁顶部中央。'] },
  { en: 'Lower section', zh: '下半段', view: '20 70 140 93.3',
    cue: ['In the lower section, the handholds run up to the right. A foothold on the left supports the move.', '下半段的手点向右上延伸，左边有一个可以借力的脚点。'] },
  { en: 'One move', zh: '单个动作', view: '33 78 108 72',
    cue: ['From this hold, the next right-hand target is at two o’clock, about an arm’s reach away.', '从这个岩点出发，右手的目标在两点钟方向，约一臂远。'] },
] as const

const route = [[38, 141], [65, 128], [105, 105], [130, 87], [164, 75], [153, 51], [131, 24]]
const otherHolds = [[26, 93], [42, 46], [58, 66], [75, 28], [83, 86], [104, 47], [114, 139],
  [134, 66], [158, 124], [180, 108], [186, 42], [198, 79], [213, 25], [214, 132]]
const grip = 'M-5 .5 Q-5.6-1 -3-2.4 L.5-4 Q3-4.7 5-2.2 L5.5 .5 Q5 2.8 1.5 3.4 L-2.8 3 Q-4.5 2.6 -5 .5Z'

export default function HoldLightPreview() {
  const { t } = useSite()
  const [level, setLevel] = useState(0)
  const group = useId()
  const current = levels[level]
  const visibleRoute = level === 0 ? route : level === 1 ? route.slice(0, 4) : route.slice(1, 3)
  return <figure className="holdlight-preview">
    <fieldset>
      <legend>{t('Preview detail', '预览层级')}</legend>
      <div className="holdlight-levels">
        {levels.map(({ en, zh }, i) => <label key={en}>
          <input type="radio" name={group} checked={level === i} onChange={() => setLevel(i)} />
          <span>{t(en, zh)}</span>
        </label>)}
      </div>
    </fieldset>
    <svg className="holdlight-route-map" viewBox={current.view} aria-hidden="true">
      {level < 2 && <g className="wall-context">
        {otherHolds.map(([x, y]) => <path key={x} d={grip} transform={`translate(${x} ${y}) rotate(${x % 80})`} />)}
      </g>}
      <polyline className="wall-route" points={visibleRoute.map(point => point.join(',')).join(' ')} />
      {visibleRoute.map(([x, y]) => <g key={x} transform={`translate(${x} ${y}) rotate(${x % 70})`}>
        <path className="wall-grip" d={grip} />
        <path className="wall-lip" d="M-3 .1 Q-.6-1.4 2.8-2" />
        <circle className="wall-bolt" cx="1.2" cy="1.1" r=".6" />
      </g>)}
      {level === 0 && <g className="wall-labels">
        <text x="48" y="150">{t('Start', '起点')}</text><text x="142" y="24">{t('Finish', '终点')}</text>
      </g>}
      {level === 1 && <g className="wall-labels wall-foot">
        <path className="wall-grip" d={grip} transform="translate(47 132) rotate(25)" />
        <path className="wall-leader" d="M46 126 L42 117 H29" />
        <text x="28" y="114">{t('Foothold', '脚点')}</text>
      </g>}
      {level === 2 && <g className="wall-clock">
        <circle cx="65" cy="128" r="15" />
        <path d="M65 113v3 M80 128h-3 M65 143v-3 M50 128h3 M65 128l12-7" />
        <text x="102" y="95" textAnchor="middle">{t('2 o’clock', '两点钟')}</text>
      </g>}
    </svg>
    <figcaption>
      <p aria-live="polite" aria-atomic="true">{t(current.cue[0], current.cue[1])}</p>
      <a href="https://arxiv.org/html/2610.13445v1#S4.F4" target="_blank" rel="noreferrer">{t('Illustrative route based on Fig. 4 and Table 3', '路线示意依据论文图 4 和表 3')}</a>
    </figcaption>
  </figure>
}
