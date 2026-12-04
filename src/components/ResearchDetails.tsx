import { formatProjectPeriod } from '../data/content'
import { useSite } from '../lib/SiteContext'

type ResearchDetailsProps = {
  supervisors?: string[]
  period: string
  approximatePeriod?: boolean
}

export default function ResearchDetails({ supervisors, period, approximatePeriod }: ResearchDetailsProps) {
  const { language, t } = useSite()
  return (
    <dl className="research-details">
      {supervisors && (
        <div>
          <dt>{t(supervisors.length > 1 ? 'Supervisors' : 'Supervisor', '指导老师')}</dt>
          <dd>{language === 'zh' ? supervisors.join('、') : new Intl.ListFormat(language).format(supervisors)}</dd>
        </div>
      )}
      <div>
        <dt>{t('Project period', '项目时间')}</dt>
        <dd>{approximatePeriod && t('Approx. ', '约 ')}{formatProjectPeriod(period, language)}</dd>
      </div>
    </dl>
  )
}
