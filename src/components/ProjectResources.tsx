import { useId, type ComponentPropsWithoutRef, type ReactNode } from 'react'
import { useSite } from '../lib/SiteContext'

export default function ProjectResources({ children }: { children: ReactNode }) {
  const { t } = useSite()
  const heading = useId()
  return <nav className="project-resources" aria-labelledby={heading}>
    <h3 id={heading}>{t('Project resources', '项目资料')}</h3>
    <div className="project-resource-links">{children}</div>
  </nav>
}

type LinkProps = ComponentPropsWithoutRef<'a'> & { icon?: ReactNode; sketch?: string }

export function ResourceLink({ children, icon, sketch, ...props }: LinkProps) {
  return <a {...props} className="project-resource-link" data-project-icon={sketch}>
    {icon}<span>{children}</span>
  </a>
}
