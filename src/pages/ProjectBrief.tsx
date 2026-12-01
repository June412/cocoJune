import { copy, projects } from '../data/content'
import ProjectOpening from '../components/ProjectOpening'
import { useSite } from '../lib/SiteContext'
import ProjectProcess from '../components/ProjectProcess'
import { FreezeResults } from './ProjectFindings'

export default function ProjectBrief() {
  const { language, t } = useSite()
  const project = projects.find(item => item.id === 'perspective-freeze')!
  return <article className="graphics-report brief-project">
    <a className="eyebrow" href={'#/projects/category/' + project.category}>← {t('Interaction', '交互设计')}</a>
    <ProjectOpening id="overview" project={project.id} title={project.title}>
      <p>{copy(project.overview, language)}</p>
      <p>{t('In these Unity prototype stills, the board keeps its silhouette from the original viewpoint. Turn to the side to see its new depth.', '在 Unity 原型截图中，冻结后的板在原视点保持轮廓，侧面则显示出新的深度。')}</p>
      <p className="project-meta">{copy(project.discipline, language)} · {language === 'zh' ? project.period.replace('Present', '至今') : project.period}</p>
    </ProjectOpening>
    <div className="report-transcript coursework-prose">
      <section id="mechanics" data-thread-chapter className="study-spread">
        <div>
          <h2>{t('Interaction design', '交互设计')}</h2>
          <p>{copy(project.contributions[0], language)}</p>
        </div>
        <ProjectProcess layout="strip" label={t('Viewpoint interaction', '视角交互步骤')} steps={[
          { sketch: 'move-viewpoint', title: t('Move your viewpoint', '移动观察位置') },
          { sketch: 'align-shape', title: t('Align the shape', '对齐目标形状') },
          { sketch: 'freeze-mesh', title: t('Freeze the mesh', '冻结网格') },
        ]} />
      </section>
      <section id="production" data-thread-chapter className="study-section">
        <h2>{t('Planned evaluation', '评估计划')}</h2>
        <ul className="project-icon-notes" role="list">
          <li data-project-icon="clone-mesh"><strong>{t('Comparison', '对照方式')}</strong> · {t('Viewpoint interaction and direct 3D manipulation.', '视角交互与直接三维操控。')}</li>
          <li data-project-icon="set-scale"><strong>{t('Measures', '评估指标')}</strong> · {t('Efficiency, accuracy, shape predictability and physical effort.', '效率、精度、形状可预测性与身体负担。')}</li>
          <li data-project-icon="move-viewpoint"><strong>{t('Design exploration', '设计探索')}</strong> · {t('A full VR game built around the viewpoint mechanic.', '围绕视角机制探索完整的 VR 游戏概念。')}</li>
        </ul>
        {project.note && <p>{copy(project.note, language)}</p>}
      </section>
      <FreezeResults />
    </div>
  </article>
}
