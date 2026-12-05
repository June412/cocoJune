import { useSite } from '../lib/SiteContext'

export default function ProjectBackLink() {
  const { t } = useSite()
  return <a className="eyebrow" href="#/projects">← {t('All works', '全部项目')}</a>
}
