import { Link } from 'react-router'

import { Container } from '../components/layout/container'
import { useTheme } from '../hooks/use-theme'

export function HomePage() {
  const { theme, toggleTheme } = useTheme()

  return (
    <div className="flex flex-1 items-center py-12 sm:py-16">
      <Container>
        <section className="mx-auto w-full max-w-md space-y-6 rounded-2xl border border-border bg-surface p-6 sm:p-8">
          <div className="space-y-2">
            <h1 className="font-heading text-3xl font-semibold tracking-tight sm:text-4xl">
              Portfolio
            </h1>

            <p className="text-sm leading-relaxed text-muted">
              Irfan Jesia Abyakta — Fullstack Developer
            </p>

            <p className="font-mono text-xs text-muted">Theme: {theme}</p>
          </div>

          <button
            type="button"
            onClick={toggleTheme}
            className="cursor-pointer rounded-lg border border-border px-4 py-2 text-accent transition-colors hover:bg-background"
          >
            Switch to {theme === 'midnight' ? 'Daylight' : 'Midnight'}
          </button>

          <nav aria-label="Portfolio pages" className="flex flex-wrap gap-4 text-sm">
            <Link to="/projects" className="text-accent hover:underline">
              Projects
            </Link>

            <Link to="/about" className="text-accent hover:underline">
              About
            </Link>
          </nav>
        </section>
      </Container>
    </div>
  )
}
