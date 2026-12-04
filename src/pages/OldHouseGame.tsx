import { ProjectZoomButton } from '../components/ProjectImageZoom'
import { assetUrl } from '../data/projectVisuals'
import { useSite } from '../lib/SiteContext'
import './old-house.css'

type GameStill = { file: string; title: string; detail: string; alt: string }

function stillUrl(file: string) {
  return assetUrl('projects/perspective-freeze/old-house/' + file + '.webp')
}

function GameStills({ stills }: { stills: GameStill[] }) {
  const images = stills.map(still => ({ src: stillUrl(still.file), caption: still.title + ' · ' + still.detail }))
  return <div className="old-house-stills">
    {stills.map(({ file, title, detail, alt }, index) => <figure key={file}>
      <ProjectZoomButton images={images} index={index}>
        <img src={images[index].src} width="1280" height="720" alt={alt} loading="lazy" decoding="async" />
      </ProjectZoomButton>
      <figcaption><strong>{title}</strong>{detail}</figcaption>
    </figure>)}
  </div>
}

export default function OldHouseGame() {
  const { t } = useSite()
  const characters = stillUrl('puppet-and-shadow')
  const charactersAlt = t(
    'The paper figure stands on a shadow beside the shoe rack, just above the wooden puppet.',
    '木偶站在鞋架前，纸影停在它左上方的墙面投影上。',
  )
  return <>
    <section id="old-house" data-thread-chapter className="study-spread old-house-mechanics">
      <div>
        <h2>{t('Old House · Game mechanics', '《旧屋》游戏机制')}</h2>
        <p>{t(
          'My first use of Perspective Freeze was a tabletop VR puzzle game. In Old House, it is the last night before a move. Each face of a wooden box opens onto a room in the old home. A wooden puppet is ready to leave, but its paper shadow still lingers on the wall. The player guides them both to the door.',
          '我先用视角冻结做了一款桌面 VR 解谜游戏《旧屋》。故事发生在搬家前的最后一晚。桌上木盒的六个面，各藏着老屋里的一间房。木偶准备离开，纸影还留恋着这栋房子。玩家要带它们一起走到门口。',
        )}</p>
        <ul>
          <li><strong>{t('Make a bridge.', '拍照搭桥。')}</strong> {t(
            'Aim the right-hand camera at a broken plank. Line up its far end with a ledge and press the shutter. The puppet can walk across the new bridge and push a box.',
            '右手举起相机，找到断板末端与对面平台接上的角度，按下快门。木偶就能踏上这座桥，把箱子推过去。',
          )}</li>
          <li><strong>{t('Move the light.', '移灯铺路。')}</strong> {t(
            'Slide the lamp with the left hand. A box or plank casts a moving shadow on the wall. Point to its upper edge to send the paper figure along it.',
            '左手移动台灯，箱子和木板的投影会沿墙移动。玩家点选投影的上缘，纸影便沿着这条路前进。',
          )}</li>
          <li><strong>{t('Turn the box.', '转盒换房。')}</strong> {t(
            'Bring both characters to their exits, then turn the box a quarter turn towards the door to enter the next room.',
            '两名角色分别到达出口后，沿门的方向把木盒转动 90°，进入下一间房。',
          )}</li>
        </ul>
      </div>
      <figure>
        <ProjectZoomButton src={characters} caption={charactersAlt}>
          <img src={characters} width="1280" height="720" alt={charactersAlt} loading="lazy" decoding="async" />
        </ProjectZoomButton>
        <figcaption>{t('The entry hall. The puppet walks on the furniture and the paper figure walks on its shadow.', '玄关里，木偶走在家具上，纸影走在家具投下的影子上。')}</figcaption>
      </figure>
    </section>
    <section id="old-house-design" data-thread-chapter className="study-section">
      <h2>{t('Game design', '游戏设计')}</h2>
      <h3>{t('One plank, two routes', '客厅里的一块板，两条路')}</h3>
      <p>{t(
        'I designed the living room around a bridge the player has a reason to take apart. Once the puppet and its box reach the high cabinet, the paper figure is still stranded on the wall. The player can undo the bridge, lower the camera and photograph the same plank from below.',
        '设计客厅时，我想让玩家有理由亲手拆掉刚搭好的桥。木偶把箱子推上高柜后，纸影还困在墙上。这时可以撤掉旧桥，压低相机，从下方重拍同一块板。',
      )}</p>
      <GameStills stills={[
        { file: 'walkable-bridge', title: t('A ramp for the puppet', '青绿缓坡，让木偶过桥'),
          detail: t('At 35° or less, the plank turns turquoise. Its slope is gentle enough for the puppet to push the box across.',
            '坡度在 35° 以内时，木板呈青绿色，木偶能沿缓坡把箱子推上高柜。'),
          alt: t('A turquoise plank slopes from a table to the cabinet where the puppet stands.', '青绿木板从桌面斜搭到木偶所在的高柜。') },
        { file: 'shadow-screen', title: t('A screen for the paper shadow', '琥珀陡板，给纸影铺路'),
          detail: t('Above 35°, the plank turns amber. Move the lamp along its curved rail until the tall plank and the box cast one continuous path.',
            '超过 35° 时，陡板呈琥珀色。沿弧形轨道移灯，让板影接上箱影，纸影就能走到高处。'),
          alt: t('In the same room, the amber plank now stands nearly upright on the table.', '同一间客厅里，琥珀色木板几乎直立在桌上。') },
      ]} />
    </section>
    <section id="old-house-demo" data-thread-chapter className="study-section old-house-rooms">
      <h2>{t('Demo screenshots', '试玩截图')}</h2>
      <p>{t('Six rooms in play order, captured in Unity Play Mode.', '以下是 Unity 运行时截取的六个房间，按游玩顺序排列。')}</p>
      <GameStills stills={[
        { file: 'entry-hall', title: t('01 · Entry hall', '01 · 玄关'),
          detail: t('Push the shoe box towards the back wall. Its low shadow gives the paper figure a step up to the threshold.', '把鞋箱推近后墙。箱影成了一级矮台阶，纸影可以借它跨过门槛。'),
          alt: t('The puppet and a packing box beside the shoe rack.', '木偶和纸箱停在玄关鞋架旁。') },
        { file: 'study', title: t('02 · Study', '02 · 书房'),
          detail: t('The paper figure holds down a switch on the windowsill. The screen lifts, giving the puppet time to push the book box through.', '纸影踩住窗台上的压板，屏风随之升起，木偶便能推着书箱过门。'),
          alt: t('A small desk, a tall bookcase and a raised window inside the study.', '木盒中的书房摆着长书桌、高书架和一扇高窗。') },
        { file: 'living-room', title: t('03 · Living room', '03 · 客厅'),
          detail: t('After the puppet crosses, join the shadows of the plank and box so the paper figure can reach the high exit.', '木偶过桥后，让木板和箱子的影子接在一起，纸影才能抵达高处的出口。'),
          alt: t('The paper figure high on the living-room wall, level with a floating bookshelf.', '纸影沿客厅墙面上升，到了与壁架齐平的位置。') },
        { file: 'attic', title: t('04 · Attic', '04 · 阁楼'),
          detail: t('Only one bridge can stay frozen. Leave the paper figure in a sheltered alcove before dismantling the first span to build the second.', '阁楼一次只能保留一座桥。先把纸影送进安全的壁龛，再拆掉第一座桥，搭出后一段路。'),
          alt: t('Three separate platforms at different heights beneath the attic rafters.', '阁楼的斜梁下，三个高低错落的平台彼此分开。') },
        { file: 'storeroom', title: t('05 · Storeroom', '05 · 储藏室'),
          detail: t('Use the tall wardrobe’s shadow to reach a switch. Then photograph the wardrobe from above to flatten it into a step for the puppet.', '先借高衣柜的影子够到开关，再从上方拍矮衣柜，让木偶踩着柜顶登上平台。'),
          alt: t('A tall wardrobe beside the puppet and a stack of luggage in the storeroom.', '储藏室里，高衣柜立在木偶和几摞行李之间。') },
        { file: 'corner-hallway', title: t('06 · Corner hallway', '06 · 转角走廊'),
          detail: t('An L-shaped lamp rail carries the paper figure around the corner onto a second wall. At the front door it becomes the puppet’s shadow again.', '沿 L 形灯轨移灯，把纸影从后墙送到侧墙。到了家门口，它终于回到木偶脚下。'),
          alt: t('The puppet faces the front door with its shadow at its feet and a pair of shoes on the mat.', '木偶站在家门前，影子落在脚边，门垫上摆着一双鞋。') },
      ]} />
    </section>
  </>
}
