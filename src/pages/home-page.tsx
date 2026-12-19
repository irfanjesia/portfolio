import { useTranslation } from 'react-i18next'
import { Link } from 'react-router'

import { Container } from '../components/layout/container'
import { useTheme } from '../hooks/use-theme'

export function HomePage() {
  const { theme, toggleTheme } = useTheme()
  const { t, i18n } = useTranslation()

  return (
    <div className="flex flex-1 items-center py-12 sm:py-16">
      <Container>
        <section className="mx-auto w-full max-w-md space-y-6 rounded-2xl border border-border bg-surface p-6 sm:p-8">
          <div className="space-y-2">
            <h1 className="font-heading text-3xl font-semibold tracking-tight sm:text-4xl">
              {t('home.title')}
            </h1>

            <p className="text-sm leading-relaxed text-muted">
              Irfan Jesia Abyakta — {t('home.role')}
            </p>

            <p className="font-mono text-xs text-muted">
              {t('theme.label', { theme: t(`theme.${theme}`) })}
            </p>
          </div>

          <button
            type="button"
            onClick={toggleTheme}
            className="cursor-pointer rounded-lg border border-border px-4 py-2 text-accent transition-colors hover:bg-background"
          >
            {t('theme.switchTo', {
              theme: t(theme === 'midnight' ? 'theme.daylight' : 'theme.midnight'),
            })}
          </button>

          <label className="flex flex-wrap items-center gap-2 text-sm">
            {t('language.label')}

            <select
              value={i18n.resolvedLanguage ?? 'en'}
              onChange={(event) => void i18n.changeLanguage(event.target.value)}
              className="rounded-lg border border-border bg-surface px-3 py-2 text-foreground"
            >
              <option value="en">English</option>
              <option value="id">Bahasa Indonesia</option>
            </select>
          </label>

          <nav aria-label={t('navigation.label')} className="flex flex-wrap gap-4 text-sm">
            <Link to="/projects" className="text-accent hover:underline">
              {t('navigation.projects')}
            </Link>

            <Link to="/about" className="text-accent hover:underline">
              {t('navigation.about')}
            </Link>
          </nav>
        </section>
      </Container>
    </div>
  )
}
