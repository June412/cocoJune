import { formatProjectPeriod, projects, type ProjectId } from '../data/content'
import { isReportId, reportFacts } from '../data/graphicsReports'
import { useSite } from '../lib/SiteContext'

const formats: Record<ProjectId, [string, string]> = {
  tinyroomies: ['Mixed-reality crafting game · Quest 3', '混合现实手作游戏 · Quest 3'],
  alice: ['Toy repair game · Unity', '玩具修补游戏 · Unity'],
  'textile-toolkit': ['Textile authoring tool · Unity', '布艺制作工具 · Unity'],
  'between-sips': ['Single-player narrative platformer · Unity 2D', '单人叙事平台游戏 · Unity 2D'],
  'perspective-freeze': ['Final-year VR research project · Tabletop puzzle game', '毕业设计 · VR 交互研究与桌面解谜游戏'],
  'x-ray': ['Volumetric renderer · Unity / HLSL', '体渲染工具 · Unity / HLSL'],
  holdlight: ['Accessible climbing guidance · Mobile prototype', '无障碍攀岩引导 · 移动端原型'],
  'opengl-2d-greeting-card': ['Interactive 2D greeting card · OpenGL', '二维互动贺卡 · OpenGL'],
  'reality-link-cyber-travel': ['Interactive 3D city · OpenGL', '三维交互城市场景 · OpenGL'],
}

export default function ProjectFacts({ id }: { id: ProjectId }) {
  const { t, language } = useSite()
  const coursework = isReportId(id)
  const project = coursework ? reportFacts[id] : projects.find(item => item.id === id)
  if (!project) return null
  return <dl className="overview-facts">
    <div><dt>{t('Format', '形式')}</dt><dd>{t(...formats[id])}</dd></div>
    <div><dt>{t('Period', '时间')}</dt><dd>{formatProjectPeriod(project.period, language)}{coursework && t(' (course period)', '（课程时间）')}</dd></div>
    <div><dt>{t('My role', '我的职责')}</dt><dd>{project.role[language]}</dd></div>
    <div><dt>{t('Tools', '工具')}</dt><dd>{project.tools.join(' · ')}</dd></div>
  </dl>
}
