import { useState } from 'react'
import { useSite } from '../../lib/SiteContext'
import { Plate } from './CaseElements'

const stages = [
  { key: 'warm', en: 'Warm & roll', zh: '温壶滚杯', action: ['Warm the pot, then roll the little cups through the hot water.', '先温壶，再让小杯在热水中滚过一圈。'] },
  { key: 'rinse', en: 'Load & rinse', zh: '投茶润茶', action: ['Add the leaves and give them a quick rinse before the first infusion.', '将茶叶拨入壶内，短暂润茶，再开始第一泡。'] },
  { key: 'skim', en: 'Skim the foam', zh: '壶盖刮沫', action: ['Guide the lid across the surface to gather the foam at the rim.', '用壶盖沿茶面掠过，把浮沫刮向壶沿。'] },
  { key: 'shower', en: 'Shower the lid', zh: '淋盖追热', action: ['Close the lid and wash hot water over it to keep the pot warm.', '合好壶盖，将热水淋过盖面，给壶身保温。'] },
  { key: 'high', en: 'High pour & steep', zh: '提铫高冲', action: ['Aim into the pot, then let the chosen Tieguanyin steep in its time band.', '提起水壶，对准壶口注水，按所选铁观音的时间区间候茶。'] },
  { key: 'low', en: 'Lower the spout', zh: '低位出汤', action: ['Bring the spout close to the cups. A short stream is easier to land.', '把壶嘴放低，靠近杯口，让茶汤落进杯中。'] },
  { key: 'patrol', en: 'Circle the cups', zh: '关公巡城', action: ['“Guan Gong patrols the city” — move between the two cups, adding a little tea to each in turn.', '壶嘴在两杯间往返，每次只添少量，让两个人分到相近的茶量与滋味。'] },
  { key: 'drops', en: 'Divide the last drops', zh: '韩信点兵', action: ['“Han Xin counts the troops” — place the last concentrated drops one at a time before sharing the tea.', '将最后几滴较浓的茶汤逐滴分入两杯，再一起品茶。'] },
] as const

export default function TeaRitual() {
  const { language, t } = useSite()
  const [selected, setSelected] = useState(0)
  const changeStep = (direction: number) => {
    setSelected(current => (current + direction + stages.length) % stages.length)
  }
  const step = stages[selected]
  const caption = t(step.action[0], step.action[1])
  return <div className="sips-ritual">
    <div className="sips-ritual-controls">
      <h3>{t('Tea for Two', '两个人的茶席')}</h3>
      <ol role="list" aria-label={t('Tea preparation stages', '茶席分镜')}>
        {stages.map((stage, index) => <li key={stage.key}>
          <button type="button" aria-pressed={index === selected} aria-controls="ritual-view"
            onClick={() => setSelected(index)}>
            <span aria-hidden="true">{index + 1}</span>{t(stage.en, stage.zh)}
          </button>
        </li>)}
      </ol>
    </div>
    <figure id="ritual-view">
      <div className="browse-frame browse-side-rails" onKeyDown={event => {
        if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') return
        event.preventDefault()
        changeStep(event.key === 'ArrowLeft' ? -1 : 1)
      }}>
        <button className="browse-arrow browse-prev" type="button" onClick={() => changeStep(-1)}
          aria-label={t('Previous tea preparation step', '上一个茶席步骤')} aria-controls="ritual-view" />
        <div className="browse-slide"><Plate name={`tea-${language}-${step.key}`} alt={caption} /></div>
        <button className="browse-arrow browse-next" type="button" onClick={() => changeStep(1)}
          aria-label={t('Next tea preparation step', '下一个茶席步骤')} aria-controls="ritual-view" />
      </div>
      <figcaption aria-live="polite"><b>{t(step.en, step.zh)}</b> · {caption}</figcaption>
    </figure>
  </div>
}
