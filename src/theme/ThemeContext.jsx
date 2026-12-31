import { useEffect, useMemo, useState } from 'react'
import { useLanguage } from '../i18n/useLanguage'
import { ThemeContext } from './theme-context'

const THEME_KEY = 'portfolio-theme'

function getPreferredTheme() {
  return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'
}

function getStoredTheme() {
  const stored = window.localStorage.getItem(THEME_KEY)
  return stored === 'dark' || stored === 'light' ? stored : null
}

function getInitialTheme() {
  return getStoredTheme() || getPreferredTheme()
}

function applyTheme(theme) {
  document.documentElement.setAttribute('data-theme', theme)
  document.documentElement.style.colorScheme = theme
  document.querySelector('meta[name="theme-color"]')?.setAttribute(
    'content',
    theme === 'dark' ? '#141810' : '#f3efe6',
  )
}

export function ThemeProvider({ children }) {
  const { t } = useLanguage()
  const [theme, setThemeState] = useState(getInitialTheme)
  const [announcement, setAnnouncement] = useState('')

  useEffect(() => {
    applyTheme(theme)
  }, [theme])

  useEffect(() => {
    const media = window.matchMedia('(prefers-color-scheme: dark)')

    function onChange() {
      if (getStoredTheme()) return
      setThemeState(media.matches ? 'dark' : 'light')
    }

    media.addEventListener('change', onChange)
    return () => media.removeEventListener('change', onChange)
  }, [])

  const value = useMemo(
    () => ({
      theme,
      toggleTheme: () => {
        setThemeState((current) => {
          const next = current === 'dark' ? 'light' : 'dark'
          window.localStorage.setItem(THEME_KEY, next)
          setAnnouncement(next === 'dark' ? t.themeChangedDark : t.themeChangedLight)
          return next
        })
      },
    }),
    [theme, t],
  )

  return (
    <ThemeContext.Provider value={value}>
      <p className="visually-hidden" aria-live="polite">
        {announcement}
      </p>
      {children}
    </ThemeContext.Provider>
  )
}
