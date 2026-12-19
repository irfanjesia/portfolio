import { useTranslation } from 'react-i18next'
import { Link } from 'react-router'

import { Container } from '../components/layout/container'

export function NotFoundPage() {
  const { t } = useTranslation()

  return (
    <div className="flex flex-1 items-center py-12 sm:py-16">
      <Container>
        <div className="space-y-4 text-center">
          <h1 className="font-heading text-3xl font-semibold tracking-tight">
            {t('notFound.title')}
          </h1>

          <p className="text-muted">{t('notFound.description')}</p>

          <Link to="/" className="inline-block text-accent hover:underline">
            {t('navigation.returnHome')}
          </Link>
        </div>
      </Container>
    </div>
  )
}
