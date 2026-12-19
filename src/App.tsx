import { useTheme } from './hooks/use-theme'

function App() {
  const { theme, toggleTheme } = useTheme()

  return (
    <main className="flex min-h-screen items-center justify-center p-6">
      <section className="w-full max-w-md space-y-6 rounded-2xl border border-border bg-surface p-8">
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
      </section>
    </main>
  )
}

export default App
