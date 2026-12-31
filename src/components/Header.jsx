import { Link, NavLink, useLocation, useNavigate } from 'react-router-dom'
import { useLanguage } from '../i18n/useLanguage'
import CvDownloadButton from './CvDownloadButton'
import { AboutIcon, ContactIcon, ProjectsIcon, SkillsIcon } from './NavIcons'

function scrollToPageStart() {
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  window.scrollTo({ top: 0, left: 0, behavior: reduceMotion ? 'auto' : 'smooth' })
}

const navItems = [
  { to: '/#sobre-mi', labelKey: 'navAbout', Icon: AboutIcon },
  { to: '/#tecnologias', labelKey: 'navSkills', Icon: SkillsIcon },
  { to: '/#proyectos', labelKey: 'navProjects', Icon: ProjectsIcon },
  { to: '/#contacto', labelKey: 'navContact', Icon: ContactIcon },
]

export default function Header() {
  const { language, setLanguage, t } = useLanguage()
  const location = useLocation()
  const navigate = useNavigate()

  function goToStart(event) {
    event.preventDefault()
    if (location.pathname !== '/' || location.hash) {
      navigate('/')
    }
    scrollToPageStart()
  }

  return (
    <header className="site-header">
      <a className="skip-link" href="#contenido">
        {t.skip}
      </a>
      <div className="wrap header-inner">
        <NavLink className="brand" to="/" onClick={goToStart}>
          Rafael Barberi
        </NavLink>
        <nav className="nav" aria-label={t.navLabel}>
          {navItems.slice(0, 2).map(({ to, labelKey, Icon }) => (
            <Link key={to} to={to} aria-label={t[labelKey]}>
              <Icon />
              <span className="nav-text">{t[labelKey]}</span>
            </Link>
          ))}
          <CvDownloadButton className="nav-cv" iconOnly />
          {navItems.slice(2).map(({ to, labelKey, Icon }) => (
            <Link key={to} to={to} aria-label={t[labelKey]}>
              <Icon />
              <span className="nav-text">{t[labelKey]}</span>
            </Link>
          ))}
        </nav>
        <div className="header-actions">
          <div className="lang-toggle" role="group" aria-label={t.langLabel}>
            <button
              type="button"
              className={language === 'es' ? 'is-active' : ''}
              aria-pressed={language === 'es'}
              onClick={() => setLanguage('es')}
            >
              ES
            </button>
            <button
              type="button"
              className={language === 'en' ? 'is-active' : ''}
              aria-pressed={language === 'en'}
              onClick={() => setLanguage('en')}
            >
              EN
            </button>
          </div>
          <CvDownloadButton className="btn btn-small btn-cv" showIcon />
        </div>
      </div>
    </header>
  )
}
