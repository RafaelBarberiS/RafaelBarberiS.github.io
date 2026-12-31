import { MoonIcon, SunIcon } from './NavIcons'
import { useLanguage } from '../i18n/useLanguage'
import { useTheme } from '../theme/useTheme'

export default function ThemeToggle() {
  const { theme, toggleTheme } = useTheme()
  const { t } = useLanguage()
  const nextIsDark = theme !== 'dark'

  return (
    <button
      type="button"
      className="theme-toggle"
      onClick={toggleTheme}
      aria-label={nextIsDark ? t.themeToDark : t.themeToLight}
    >
      {theme === 'dark' ? <SunIcon /> : <MoonIcon />}
    </button>
  )
}
