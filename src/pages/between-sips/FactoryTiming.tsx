import { useState } from 'react'
import { useSite } from '../../lib/SiteContext'
import { Plate } from './CaseElements'

const endOfChart = 8

function Interval({ label, start, end }: { label: string; start: number; end: number }) {
  return <div className="sips-clock-track">
    <span>{label}</span>
    <div className="sips-clock-grid" aria-hidden="true">
      {end > start && <i style={{ left: `${start / endOfChart * 100}%`, width: `${(end - start) / endOfChart * 100}%` }} />}
    </div>
  </div>
}

export default function FactoryTiming() {
  const { t } = useSite()
  const [slowed, setSlowed] = useState(false)
  const pressEnd = slowed ? 4.8 : 3
  const caption = slowed
    ? t('With the press slowed, the raised plate and the unpowered gate leave a shared opening.', '压机减速后，抬起的压头和断电的闸门之间出现了可穿过的空隙。')
    : t('The raised press is beside a live X-shaped gate. The tea pet can reach the press control from here.', '抬起的压机旁，X 形电闸仍然带电。在这里放下茶宠可以覆盖压机的控制盒。')
  return <div className="sips-timing">
    <div>
      <h3>{t('Clock Synchronisation', '两台机关的时序')}</h3>
      <p>{t('Place the tea pet beside the raised press. The X gate sits outside its reach and keeps its own time.', '在抬起的压机旁放下茶宠。X 形电闸在作用范围外，继续按自己的周期运行。')}</p>
      <div className="sips-switch" role="group" aria-label={t('Compare machine timing', '对照机关时序')}>
        <button type="button" aria-pressed={!slowed} onClick={() => setSlowed(false)}>{t('Normal speed', '原速')}</button>
        <button type="button" aria-pressed={slowed} onClick={() => setSlowed(true)}>{t('Slow the press', '让压机减速')}</button>
      </div>
      <div className="sips-clock" role="img" aria-label={t(
        `Safe intervals in seconds. Press, 0 to ${pressEnd}. Gate, 3.5 to 6.5. ${slowed ? 'Both, 3.5 to 4.8.' : 'No overlap.'}`,
        `安全时段以秒计。压机 0 至 ${pressEnd}，电闸 3.5 至 6.5。${slowed ? '两者重合于 3.5 至 4.8 秒。' : '两者没有重合。'}`,
      )}>
        <div className="sips-clock-axis" aria-hidden="true">{[0, 2, 4, 6, 8].map(n => <span key={n}>{n}s</span>)}</div>
        <Interval label={t('Press clear', '压机抬起')} start={0} end={pressEnd} />
        <Interval label={t('Gate clear', '电闸断电')} start={3.5} end={6.5} />
        <Interval label={t('Both clear', '共同安全')} start={3.5} end={Math.max(3.5, pressEnd)} />
      </div>
      <p className="sips-result" aria-live="polite">{slowed
        ? t('At 40% speed for 3 seconds, the press stays raised until 4.8 s. Both are clear for 1.3 s.', '压机以 40% 的速度运行 3 秒，直到第 4.8 秒才落下。两台机关有 1.3 秒同时安全。')
        : t('The press closes at 3 s. The gate opens at 3.5 s. Their safe intervals miss each other.', '压机在第 3 秒落下，电闸到第 3.5 秒才断电，两段安全时间刚好错过。')}</p>
    </div>
    <figure><Plate name={slowed ? 'joint-opening' : 'press-gate'} alt={caption} /><figcaption>{caption}</figcaption></figure>
  </div>
}
