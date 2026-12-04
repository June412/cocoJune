import { useState } from 'react'
import { useSite } from '../../lib/SiteContext'
import { rooms } from './rooms'
import Still from './Still'
import Tabs from './Tabs'

export default function RoomExplorer() {
  const { t } = useSite()
  const [index, setIndex] = useState(0)
  const room = rooms[index]
  return <section className="study-section oh-rooms" id="rooms" data-thread-chapter>
    <h2>{t('Six Rooms', '六间房')}</h2>
    <Tabs id="oh-room" label={t('Choose a room', '选择房间')} index={index} onSelect={setIndex}
      labels={rooms.map(entry => t(...entry.name))} colors={rooms.map(entry => entry.palette[1][0])} numbered />
    <div role="tabpanel" id="oh-room-panel" aria-labelledby={'oh-room-tab-' + index} tabIndex={0}>
      <div className="oh-room-spread">
        <div>
          <Still file={'level-0' + (index + 1)} alt={t(...room.alt)} />
          <ul className="oh-swatches" aria-label={t('Room palette', '房间色板')}>
            {room.palette.map(([hex, en, zh]) => <li key={hex} title={hex}>
              <i style={{ backgroundColor: hex }} aria-hidden="true" /><span>{t(en, zh)}</span>
            </li>)}
          </ul>
        </div>
        <div className="oh-room-notes">
          <h3>{t(...room.name)}</h3>
          <blockquote>“{t(...room.theme)}”</blockquote>
          <dl>
            <dt>{t('Difficulty', '难度')}</dt>
            <dd><span className="oh-difficulty" role="img" aria-label={t(room.difficulty + ' out of 5', '五级中的第 ' + room.difficulty + ' 级')}>
              {[1, 2, 3, 4, 5].map(n => <i key={n} data-filled={n <= room.difficulty} />)}
            </span></dd>
            <dt>{t('New mechanic', '新增机制')}</dt><dd>{t(...room.focus)}</dd>
            <dt>{t('Keepsake', '纪念物')}</dt><dd>{t(...room.keepsake)}</dd>
          </dl>
        </div>
      </div>
      <ol className="oh-flow" aria-label={t('Puzzle sequence', '解谜步骤')}>
        {room.steps.map((step, n) => <li key={step[0]}><span className="oh-number" aria-hidden="true">{n + 1}</span>{t(...step)}</li>)}
      </ol>
    </div>
  </section>
}
