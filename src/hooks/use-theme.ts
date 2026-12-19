import { useEffect, useState } from 'react'

type Theme = 'daylight' | 'midnight'

const THEME_STORAGE_KEY = 'portfolio-theme'

function getInitialTheme(): Theme {
  return document.documentElement.dataset.theme === 'midnight' ? 'midnight' : 'daylight'
}

export function useTheme() {
  const [theme, setTheme] = useState<Theme>(getInitialTheme)

  useEffect(() => {
    document.documentElement.dataset.theme = theme
  }, [theme])

  function toggleTheme() {
    const nextTheme = theme === 'midnight' ? 'daylight' : 'midnight'

    setTheme(nextTheme)

    try {
      localStorage.setItem(THEME_STORAGE_KEY, nextTheme)
    } catch {
      // Theme switching remains available without persistence.
    }
  }

  return {
    theme,
    toggleTheme,
  }
}
