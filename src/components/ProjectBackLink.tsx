import { copy, projectIndex, workCategories, type WorkCategory } from '../data/content'
import { useSite } from '../lib/SiteContext'

export default function ProjectBackLink({ category }: { category: WorkCategory }) {
  const { entryHash, language, t } = useSite()
  const href = entryHash?.startsWith('#/') && !/^#\/portfolio(?:[\/#?]|$)/.test(entryHash)
    ? entryHash : '#/projects/category/' + category
  const path = href.slice(1).split('#', 1)[0]
  const group = workCategories.find(item => path === '/projects/category/' + item.id)
  const project = projectIndex.find(item => path === '/projects/' + item.id)
  const pages: Record<string, string> = {
    '/': t('Home', '首页'),
    '/projects': t('All works', '全部项目'),
    '/research': t('Research', '研究'),
    '/projects/old-house': t('Old House', '旧屋'),
  }
  const label = group ? copy(group.label, language) : project?.title ?? pages[path] ?? t('Back', '返回')
  return <a className="eyebrow" href={href}>← {label}</a>
}
