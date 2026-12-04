import { useEffect, useState } from 'react'
import { ProjectImageZoomProvider, ProjectZoomButton } from '../../components/ProjectImageZoom'
import { copy, type Localized } from '../../data/content'
import { assetUrl } from '../../data/projectVisuals'
import { useSite } from '../../lib/SiteContext'
import { Plate } from './CaseElements'
import type { PlateName } from './plateSizes'

const sources = {
  game: { en: 'Gameplay capture', zh: '实机录制' },
  drawings: { en: 'Original drawings', zh: '逐帧原画' },
  rig: { en: 'Unity animation preview', zh: 'Unity 动作预览' },
  poses: { en: 'Key pose study', zh: '关键姿态研究' },
}

type Action = {
  plate: PlateName
  title: Localized
  source: keyof typeof sources
  frames: number
  fps: number
  description?: Localized
}

const featured: Action[] = [
  { plate: 'jump', title: { en: 'Jump & landing', zh: '跳跃与落地' }, source: 'game', frames: 63, fps: 25,
    description: { en: 'Seven poses trace takeoff, the apex, landing and recovery.', zh: '七个关键姿态依次画出起跳、腾空、落地和站稳。' } },
  { plate: 'run-cycle', title: { en: 'Run cycle', zh: '跑步循环' }, source: 'drawings', frames: 16, fps: 24,
    description: { en: 'Six drawings show how Evan shifts his weight from one foot to the other while running.', zh: '六张跑步原画展示 Evan 迈步时重心如何在两脚之间转移。' } },
  { plate: 'loss-of-balance', title: { en: 'Loss of balance', zh: '失衡倒地' }, source: 'drawings', frames: 19, fps: 18,
    description: { en: 'Evan tips sideways, loses his footing and comes to rest on the ground.', zh: 'Evan 身体歪向一侧，脚下失去支撑，最后侧倒在地。' } },
]

const studies: Action[] = [
  { plate: 'walk-cycle', title: { en: 'Walk cycle', zh: '行走循环' }, source: 'drawings', frames: 52, fps: 36 },
  { plate: 'short-dash', title: { en: 'Short dash', zh: '短冲刺' }, source: 'rig', frames: 56, fps: 20 },
  { plate: 'crouch-and-sneak', title: { en: 'Crouch & sneak', zh: '下蹲与潜行' }, source: 'poses', frames: 6, fps: 5 },
  { plate: 'look-around', title: { en: 'Looking around', zh: '环顾四周' }, source: 'poses', frames: 5, fps: 5 },
  { plate: 'collect', title: { en: 'Picking up energy', zh: '拾取能量' }, source: 'rig', frames: 56, fps: 20 },
  { plate: 'inspect-memory', title: { en: 'Examining a memory', zh: '查看记忆' }, source: 'poses', frames: 5, fps: 5 },
  { plate: 'place-tea-pet', title: { en: 'Placing the tea pet', zh: '放置茶宠' }, source: 'rig', frames: 56, fps: 20 },
  { plate: 'scanner-reaction', title: { en: 'Reacting to a scan', zh: '扫描惊觉' }, source: 'rig', frames: 56, fps: 20 },
  { plate: 'catch-breath', title: { en: 'Catching breath', zh: '跑后喘息' }, source: 'poses', frames: 5, fps: 5 },
  { plate: 'rest', title: { en: 'Resting', zh: '休息放松' }, source: 'poses', frames: 5, fps: 5 },
  { plate: 'jump-drawings', title: { en: 'Drawn jump study', zh: '跳跃原画' }, source: 'drawings', frames: 20, fps: 20 },
]

const faces = [
  ['natural', 'Neutral', '自然'], ['happy', 'Happy', '开心'], ['puzzled', 'Puzzled', '疑惑'],
  ['surprised', 'Surprised', '惊讶'], ['worried', 'Worried', '担心'], ['tired', 'Tired', '疲惫'],
  ['blink', 'Blink', '眨眼'], ['focused', 'Focused', '专注'], ['relieved', 'Relieved', '释然'],
]

function FramePlayer({ action }: { action: Action }) {
  const { t, language } = useSite()
  const [frame, setFrame] = useState(0)
  const [playing, setPlaying] = useState(true)
  const [ready, setReady] = useState(false)
  const [failed, setFailed] = useState(false)
  const last = action.frames - 1
  const ended = frame === last
  const running = ready && playing && !ended
  const columns = Math.ceil(Math.sqrt(action.frames))
  const title = copy(action.title, language)
  const frameText = t(`Frame ${frame + 1} of ${action.frames}`, `第 ${frame + 1} 帧，共 ${action.frames} 帧`)

  useEffect(() => {
    if (!running) return
    const timer = window.setInterval(() => setFrame(current => Math.min(current + 1, last)), 1000 / action.fps)
    return () => window.clearInterval(timer)
  }, [running, last, action.fps])

  function togglePlayback() {
    if (ended) {
      setFrame(0)
      setPlaying(true)
    } else {
      setPlaying(!playing)
    }
  }

  if (failed) return <div className="sips-frame-player">
    <img src={assetUrl('projects/between-sips/plates/' + action.plate + '.webp')} alt={title} />
    <p role="status">{t('The animation could not be loaded.', '暂时无法载入这段动画。')}</p>
  </div>

  return <div className="sips-frame-player">
    <div className={'sips-frame-stage' + (action.source === 'game' ? ' is-gameplay' : '')} role="img" aria-label={title} aria-busy={!ready}>
      <img src={assetUrl('projects/between-sips/motion/' + action.plate + '.webp')} alt="" draggable={false}
        onLoad={() => setReady(true)} onError={() => setFailed(true)}
        style={{ width: columns * 100 + '%', left: -(frame % columns) * 100 + '%', top: -Math.floor(frame / columns) * 100 + '%' }} />
    </div>
    <div className="sips-frame-info">
      <span>{copy(sources[action.source], language)}</span>
      <span>{t('Frame', '帧')} {frame + 1} / {action.frames}</span>
    </div>
    <div className="sips-frame-controls">
      <button type="button" onClick={togglePlayback} disabled={!ready}>
        {!ready ? t('Loading…', '载入中…') : ended ? t('Replay', '重播') : running ? t('Pause', '暂停') : t('Play', '播放')}
      </button>
      <input type="range" min={1} max={action.frames} value={frame + 1} disabled={!ready}
        aria-label={t('Animation frame', '动画帧')} aria-valuetext={frameText}
        onChange={event => { setPlaying(false); setFrame(event.currentTarget.valueAsNumber - 1) }} />
    </div>
  </div>
}

function ActionStudy({ action }: { action: Action }) {
  const { t, language } = useSite()
  const title = copy(action.title, language)
  return <figure className="sips-action-study">
    <Plate name={action.plate} alt={action.description ? copy(action.description, language) : t('Key poses for ' + title.toLowerCase() + '.', title + '的关键姿态。')} />
    <figcaption>
      <span><strong>{title}</strong><small className="sips-action-source">{copy(sources[action.source], language)}</small></span>
      <ProjectZoomButton className="sips-play-action" label={t('Play', '播放') + ' · ' + title} caption={title}
        graphic={<FramePlayer key={action.plate} action={action} />}>
        <span aria-hidden="true" />{t('Play', '播放')}
      </ProjectZoomButton>
    </figcaption>
  </figure>
}

export default function CharacterMotion() {
  const { t } = useSite()
  const [showStudies, setShowStudies] = useState(false)
  return <>
    <h3>{t('Animation', '角色动画')}</h3>
    <div className="sips-featured-actions">{featured.map(action => <ActionStudy key={action.plate} action={action} />)}</div>
    <ul className="sips-rig-notes">
      <li><b>{t('Two-Bone IK', '双骨骼 IK')}</b>{t('The knees bend towards the ankle targets while the feet stay planted on landing.', '落地时脚掌贴住地面，膝盖随脚踝目标弯曲。')}</li>
      <li><b>{t('UV-Preserving Deformation', '保留 UV 的网格变形')}</b>{t('The trouser mesh bends at the knee while the painted folds keep their shape.', '裤腿网格绕膝盖弯折，手绘的衣褶纹理随之贴合。')}</li>
      <li><b>{t('Secondary Motion', '跟随动作')}</b>{t('Evan’s hair tips and loose tuft lag behind a turn. A damped spring brings them back into place.', '转头时，发梢和翘起的一缕头发稍晚跟上，再由阻尼弹簧拉回原位。')}</li>
    </ul>
    <section className="sips-study">
      <h4><button type="button" className="sips-action-disclosure" aria-expanded={showStudies}
        aria-controls="sips-other-animations" onClick={() => setShowStudies(open => !open)}>
        {t('Other animations', '其他的动画')}
      </button></h4>
      <div id="sips-other-animations" hidden={!showStudies}>
        {showStudies && <ProjectImageZoomProvider>
          <div className="sips-action-library">{studies.map(action => <ActionStudy key={action.plate} action={action} />)}</div>
        </ProjectImageZoomProvider>}
      </div>
    </section>
    <section className="sips-teahouse-frame">
      <h3 data-project-icon="dialogue">{t('Guest Expressions', 'Evan 的表情')}</h3>
      <div className="sips-guest-faces">
        {faces.map(([key, en, zh]) => {
          const label = t(en, zh)
          const src = assetUrl('projects/between-sips/motion/expressions/' + key + '.webp')
          const alt = t('Evan · ' + en, 'Evan · ' + zh)
          return <figure key={key}>
            <ProjectZoomButton src={src} caption={alt}>
              <img src={src} width={419} height={500} alt={alt} loading="lazy" decoding="async" />
            </ProjectZoomButton>
            <figcaption>{label}</figcaption>
          </figure>
        })}
      </div>
    </section>
  </>
}
