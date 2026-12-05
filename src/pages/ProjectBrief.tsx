import ProjectFacts from '../components/ProjectFacts'
import ProjectBackLink from '../components/ProjectBackLink'
import { copy, projects } from '../data/content'
import ProjectOpening from '../components/ProjectOpening'
import ProjectResources, { ResourceLink } from '../components/ProjectResources'
import { useSite } from '../lib/SiteContext'
import ProjectProcess from '../components/ProjectProcess'
import { assetUrl } from '../data/projectVisuals'

export default function ProjectBrief({ previewGame }: { previewGame: boolean }) {
  const { language, t } = useSite()
  const project = projects.find(item => item.id === 'perspective-freeze')!
  const prototypeStill = <img src={assetUrl('projects/perspective-freeze/old-house/reel-poster.webp')} width="1920" height="1080" loading="lazy"
    alt={t('Old House · a photograph forms a bridge beside the puppet', '《旧屋》中，一张相纸在木偶身旁展开成桥')} />
  return <article className="graphics-report brief-project">
    <ProjectBackLink category={project.category} />
    <ProjectOpening id="overview" project={project.id} title={project.title}>
      <p>{copy(project.overview, language)}</p>
      <ProjectFacts id={project.id} />
    </ProjectOpening>
    <ProjectResources>
      <ResourceLink sketch="research-paper" href="#/projects/perspective-freeze#production">{t('Research plan', '研究计划')}</ResourceLink>
      {previewGame && <ResourceLink sketch="game-demo" href="#/projects/old-house">{t('Explore Old House', '走进《旧屋》')}</ResourceLink>}
    </ProjectResources>
    <div className="report-transcript coursework-prose">
      <section id="mechanics" data-thread-chapter className="study-section">
        <h2>{t('System', '交互系统')}</h2>
        <p>{t('The player first selects an object, such as a plank that falls short of a platform.', '玩家先选中一个物体，比如一块还够不到对面平台的木板。')}</p>
        <ProjectProcess label={t('How Perspective Freeze works', '视角冻结的五个步骤')} steps={[
          { sketch: 'move-viewpoint', title: t('Move to a new viewpoint', '移动身体，换个视点'),
            detail: t('The player steps sideways or crouches to see the plank from a different angle.', '玩家向旁边迈一步或蹲下，从新的位置观察木板。') },
          { sketch: 'align-shape', title: t('Check the alignment', '观察透视关系'),
            detail: t('From this angle, does the tip of the plank appear to touch the edge of the platform?', '从这个角度看，木板的末端和对面平台的边缘对齐了吗？') },
          { sketch: 'freeze-mesh', title: t('Press Freeze', '按下「冻结」'),
            detail: t('When the two edges look aligned, the player presses Freeze.', '当板端看起来刚好接上平台时，玩家按下 Freeze。') },
          { sketch: 'project-ray', title: t('Calculate the new 3D shape', '计算三维形变'),
            detail: t('The system reshapes the plank using the viewpoint at that instant, preserving its outline as seen from there.', '系统根据冻结瞬间的视点计算木板的新形状，使它从这里看仍保持刚才的轮廓。') },
          { sketch: 'clone-mesh', title: t('Create a solid object', '生成网格和碰撞体'),
            detail: t('The system creates a permanent 3D mesh and a matching collider. The player can leave that viewpoint and walk across the plank.', '系统生成并保留新的三维网格（Mesh）和匹配的碰撞体（Collider）。玩家离开原视点，仍能沿木板走到对面。') },
        ]} />
      </section>
      <section id="production" data-thread-chapter className="study-section">
        <h2>{t('Research', '研究计划')}</h2>
        <p>{t(
          'Different 3D shapes can share the same outline from one viewpoint. The planned study compares Perspective Freeze with direct 3D manipulation at different target distances and spatial scales.',
          '从同一视点看，不同的三维形状可能有相同的轮廓。实验计划在不同目标距离和空间尺度下，对比视角冻结与直接三维操控，考察三个问题。',
        )}</p>
        <ul className="project-icon-notes" role="list">
          <li data-project-icon="set-scale">
            <strong>{t('Task performance', '效率与精度')}</strong> · {t(
              'How long does alignment take with each method, and how close is the final shape to the target?',
              '用两种方式完成对齐各需多久？最终形状与目标相差多少？',
            )}
          </li>
          <li data-project-icon="clone-mesh">
            <strong>{t('Shape prediction', '形状预测')}</strong> · {t(
              'Can players predict the shape before freezing? The study will record first-attempt error, undos and repeat freezes.',
              '玩家能否预判冻结后的形状？将记录首次冻结的误差，以及撤销和重新冻结的次数。',
            )}
          </li>
          <li data-project-icon="move-viewpoint">
            <strong>{t('Movement strategies', '移动策略')}</strong> · {t(
              'As players gain practice, when do they sidestep, crouch or circle the object? How much effort does finding a viewpoint take?',
              '随着练习，玩家会在什么情况下侧移、下蹲或绕到另一侧？寻找视点需要付出多少体力？',
            )}
          </li>
        </ul>
        {project.note && <p>{copy(project.note, language)}</p>}
      </section>
      <section id="old-house" data-thread-chapter className="study-spread">
        <div>
          <h2>{t('Old House', '旧屋')}</h2>
          <p>{t('I’m currently developing the prototype for Old House, a tabletop VR puzzle game. A photograph can form a bridge for the puppet and cast a path for her shadow.',
            '我正在开发桌面 VR 解谜游戏《旧屋》的原型。玩家可以拍出一座让木偶通行的桥，再借桥的投影为墙上的影子铺路。')}</p>
          {previewGame && <a className="text-link" href="#/projects/old-house">{t('Explore the game', '查看游戏设计')} →</a>}
        </div>
        <figure>{previewGame ? <a href="#/projects/old-house">{prototypeStill}</a> : prototypeStill}</figure>
      </section>
    </div>
  </article>
}
