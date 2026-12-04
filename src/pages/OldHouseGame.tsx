import { ProjectZoomButton } from '../components/ProjectImageZoom'
import ProjectProcess from '../components/ProjectProcess'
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
    'The shadow figure stands on a strip of shade beside the shoe rack, just above the wooden puppet.',
    '木偶站在鞋架前，墙影停在它左上方的一道投影上。',
  )
  const keepsakes = stillUrl('keepsakes')
  const keepsakesAlt = t('Six small keepsakes lie in front of the closed box and its brass plaque.', '木盒已经合拢，六件小物排在黄铜铭牌前。')
  return <>
    <section id="old-house" data-thread-chapter className="study-spread old-house-mechanics">
      <div>
        <h2>{t('Old House · Game mechanics', '《旧屋》游戏机制')}</h2>
        <p>{t(
          'I first built Perspective Freeze into Old House, a single-player VR puzzle game set on the last night before moving out. Moncage inspired the wooden box on the desk. Each of its six faces is a window into a different room of the same home.',
          '我先把视角冻结做成了单人 VR 解谜游戏《旧屋》。故事发生在搬家前的最后一晚。我参考了《笼中窥梦》的立方体视窗，把老屋里的六间房分别藏进桌上木盒的六个面。',
        )}</p>
        <ul>
          <li><strong>{t('Frame a connection.', '取景搭桥。')}</strong> {t(
            'The player raises the camera in their right hand and leans until the broken plank lines up with a ledge. The viewfinder previews the shape. Pressing the trigger fixes it in place, so the puppet can cross and the new plank can cast a shadow.',
            '玩家右手举起相机，探身让断板与对面的平台在取景框中接上。取景框会预览木板的形状。扣下扳机后，木板便固定下来，既能承住木偶，也能在墙上投影。',
          )}</li>
          <li><strong>{t('Guide the two figures.', '给两个角色指路。')}</strong> {t(
            'With the camera lowered, pointing at furniture or a box directs the puppet. Pointing at a patch of shade directs its shadow along the upper edge. Moving the lamp with the left hand carries the shadow figure with that edge.',
            '放下相机，右手点选家具表面或箱子，木偶就会走过去或推箱。点选墙上的暗处，墙影就沿投影上缘行走。左手移动台灯时，那条边也会载着墙影升降或横移。',
          )}</li>
          <li><strong>{t('Turn the box.', '转盒换房。')}</strong> {t(
            'The puppet must reach the physical threshold and its shadow the mark on the wall. When both arrive, the player grips the base and turns it 90° towards the exit to open the next room.',
            '木偶走到实体门槛，墙影抵达墙上的出口标记。两者到齐，玩家就能握住底座，朝出口方向转动 90°，打开下一间房。',
          )}</li>
        </ul>
      </div>
      <figure>
        <ProjectZoomButton src={characters} caption={charactersAlt}>
          <img src={characters} width="1280" height="720" alt={charactersAlt} loading="lazy" decoding="async" />
        </ProjectZoomButton>
        <figcaption>{t('In the entry hall, the puppet is ready to leave. Its shadow on the wallpaper is the part of it that still wants to stay.', '玄关里，木偶是准备出发的自己，留在墙纸上的影子是对旧家的牵挂。')}</figcaption>
      </figure>
    </section>
    <section id="old-house-design" data-thread-chapter className="study-section">
      <h2>{t('Game design', '游戏设计')}</h2>
      <h3>{t('The study · Holding the door for each other', '书房 · 隔着一道屏风合作')}</h3>
      <ProjectProcess layout="strip" label={t('The book box and the pressure plate', '书箱与窗台压板的配合')} steps={[
        { sketch: 'find-light', title: t('Lift the shadow', '压低台灯'),
          detail: t('The book box casts a higher shadow as the lamp moves down. The shadow figure rides it up to the left windowsill.', '台灯越低，书箱在墙上投出的影子越高。墙影乘着箱影，登上左侧窗台。') },
        { sketch: 'pull-switch', title: t('Hold the switch', '踩住压板'),
          detail: t('The figure’s weight on the sill switch lifts a screen. While it stays there, the puppet pushes the book box through.', '墙影踩住窗台压板，屏风升起。趁墙影留在原处，木偶把书箱推过门。') },
        { sketch: 'move-viewpoint', title: t('Bring the shadow across', '用斜影接回同伴'),
          detail: t('A low light from the far right stretches the box’s shadow back to the sill. Sweeping the lamp left carries the figure to the exit.', '把灯拉到最右侧的低处，门后的书箱就会投出一道斜影，伸回窗台。再向左移灯，把墙影送到出口。') },
      ]} />
      <h3>{t('The living room · One plank, two routes', '客厅 · 走过的路成为屏风')}</h3>
      <p>{t(
        'I gave the living room a single plank to photograph. Once the puppet has crossed, its shadow is still below the exit. The B button removes both the bridge and its cast shadow, freeing the plank for a second shot from a lower angle.',
        '我在客厅只留了一块可以拍的木板。木偶过桥后，墙影还够不到高处的出口。按右手 B 键撤销，桥和它的投影会一起消失。此时玩家可以蹲低，仰拍刚刚走过的那块木板。',
      )}</p>
      <GameStills stills={[
        { file: 'walkable-bridge', title: t('A ramp for the puppet', '青绿缓坡，让木偶过桥'),
          detail: t('At 35° or less the preview turns turquoise. The puppet can push the box up this ramp to the far edge of the cabinet.',
            '坡度不超过 35° 时，预览呈青绿色。木偶沿缓坡将箱子推上高柜，停在靠墙的边缘。'),
          alt: t('A turquoise plank slopes from a table to the cabinet where the puppet stands.', '青绿木板从桌面斜搭到木偶所在的高柜。') },
        { file: 'shadow-screen', title: t('A screen for the shadow figure', '琥珀陡板，为墙影挡光'),
          detail: t('Above 35° the preview turns amber. The steep plank blocks the lamp. Turning the lamp arm joins the plank’s shadow to the box’s, completing the high route.',
            '超过 35° 时，预览呈琥珀色。立起的陡板挡住灯光。转动弧形灯臂，让板影接上箱影，墙上就多出一条通往高处的路。'),
          alt: t('In the same room, the amber plank now stands nearly upright on the table.', '同一间客厅里，琥珀色木板几乎直立在桌上。') },
      ]} />
      <p className="old-house-recovery">{t(
        'Moving the light can also take the ground out from under the shadow figure. It has a quarter of a second to regain its footing before the game returns it to the last safe patch of shade.',
        '移灯也可能抽走墙影脚下的路。如果投影在 0.25 秒内重新接上，墙影就能站稳。错过这段时间，它会回到上一次站稳的暗处。',
      )}</p>
    </section>
    <section id="old-house-demo" data-thread-chapter className="study-section old-house-rooms">
      <h2>{t('Demo screenshots', '试玩截图')}</h2>
      <p>{t(
        'Each room brings back a familiar action and changes one rule. The lamp starts out free to move, then follows a curved arm, a fixed-height rail and finally a track that turns a corner. These screenshots come from Unity Play Mode.',
        '六个房间按游玩顺序排列。每间都会用到前面学过的动作，再加一条新规则。起初台灯能自由移动，后来换成弧形摇臂、固定高度的直轨，最后还要沿轨道拐弯。以下画面截自 Unity 运行中的游戏。',
      )}</p>
      <GameStills stills={[
        { file: 'entry-hall', title: t('01 · Entry hall', '01 · 玄关'),
          detail: t('Freeze a bridge for the puppet, then push the shoe box towards the back wall. A small adjustment to the lamp turns the box’s shadow into a step at the threshold.', '先把断板拍成木偶的桥，再把鞋箱推近后墙。微调台灯，箱影就能在门槛前搭出一级矮台阶。'),
          alt: t('The puppet and a packing box beside the shoe rack.', '木偶和纸箱停在玄关鞋架旁。') },
        { file: 'study', title: t('02 · Study', '02 · 书房'),
          detail: t('The screen drops as soon as the shadow figure steps off the switch. The book box needs to be on the far side before its shadow can pick up the figure again.', '墙影一离开压板，屏风就会落下。木偶得先把书箱送到另一侧，才能借箱影把同伴从窗台接回来。'),
          alt: t('A small desk, a tall bookcase and a raised window inside the study.', '木盒中的书房摆着长书桌、高书架和一扇高窗。') },
        { file: 'living-room', title: t('03 · Living room', '03 · 客厅'),
          detail: t('The curved lamp arm limits the angle of the light. The box at the edge of the cabinet casts the last stretch of the shadow figure’s path.', '弧形灯臂限制了光线能照来的方向。木偶留在高柜边缘的箱子正好投出一段影子，补上墙影到出口的最后几步。'),
          alt: t('The shadow figure high on the living-room wall, level with a small bookshelf.', '墙影沿客厅墙面上升，到了与壁架齐平的位置。') },
        { file: 'attic', title: t('04 · Attic', '04 · 阁楼'),
          detail: t('Only one bridge can stay frozen. The suitcase’s shadow ferries the figure across a band of skylight into an alcove. The player can then dismantle the first span and build the next.', '一次只能保留一座桥。先让墙影乘皮箱的影子穿过天窗照亮的地带，停进壁龛。这样就能拆掉身后的桥，搭出通往下一座平台的路。'),
          alt: t('Three separate platforms at different heights beneath the attic rafters.', '阁楼的斜梁下，三个高低错落的平台彼此分开。') },
        { file: 'storeroom', title: t('05 · Storeroom', '05 · 储藏室'),
          detail: t('Keep the wardrobe tall until its shadow reaches the high switch. Once the figure is safe on a ledge, photograph the wardrobe from above. Its flattened top becomes a step for the puppet.', '先借高衣柜的投影触到左墙开关。等墙影退到中层，再俯拍衣柜，让它变矮。原先挡路的柜顶，此时正好能让木偶垫脚。'),
          alt: t('A tall wardrobe beside the puppet and a stack of luggage in the storeroom.', '储藏室里，高衣柜立在木偶和几摞行李之间。') },
        { file: 'corner-hallway', title: t('06 · Corner hallway', '06 · 转角走廊'),
          detail: t('The doorway looks aligned from the front. A quarter turn reveals the gap. Moving the lamp along its L-shaped rail carries the figure onto the side wall. A second bridge blocks the light coming through the lattice.', '从正面看，断板仿佛已接上门口。转盒 90° 才看清缺口。沿 L 形灯轨把箱影带过墙角，再从侧面拍出第二座桥，挡住木格透出的亮斑。'),
          alt: t('The puppet faces the front door with its shadow at its feet and a pair of shoes on the mat.', '木偶站在家门前，影子落在脚边，门垫上摆着一双鞋。') },
      ]} />
      <div className="old-house-ending">
        <div>
          <h3>{t('Leaving the old house', '离开旧屋')}</h3>
          <p>{t(
            'I gave each room a short inscription on the brass plaque. The first reads “A crack can be bridged.” At the front door, the shadow finally settles at the puppet’s feet. The lamp dims, the box closes and the plaque reads “Old House · All six sides packed.”',
            '我给每间房的黄铜铭牌留了一句话。玄关写着「裂痕可以接上」。直到家门口，墙影才回到木偶脚下。台灯渐暗，木盒合拢，铭牌上的字换成了「旧屋 · 六面皆已装箱」。',
          )}</p>
        </div>
        <figure>
          <ProjectZoomButton src={keepsakes} caption={keepsakesAlt}>
            <img src={keepsakes} width="1280" height="720" alt={keepsakesAlt} loading="lazy" decoding="async" />
          </ProjectZoomButton>
        </figure>
      </div>
    </section>
  </>
}
