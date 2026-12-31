import { NavLink } from 'react-router-dom'
import { contact } from '../data/content'
import { useLanguage } from '../i18n/useLanguage'

export default function Header() {
  const { language, setLanguage, t } = useLanguage()

  return (
    <header className="site-header">
      <a className="skip-link" href="#contenido">
        {t.skip}
      </a>
      <div className="wrap header-inner">
        <NavLink className="brand" to="/">
          Rafael Barberi
        </NavLink>
        <nav className="nav" aria-label="Principal">
          <a href="/#sobre-mi">{t.navAbout}</a>
          <a href="/#tecnologias">{t.navSkills}</a>
          <a href="/#proyectos">{t.navProjects}</a>
          <a href="/#contacto">{t.navContact}</a>
        </nav>
        <div className="header-actions">
          <div className="lang-toggle" role="group" aria-label={t.langLabel}>
            <button
              type="button"
              className={language === 'es' ? 'is-active' : ''}
              onClick={() => setLanguage('es')}
            >
              ES
            </button>
            <button
              type="button"
              className={language === 'en' ? 'is-active' : ''}
              onClick={() => setLanguage('en')}
            >
              EN
            </button>
          </div>
          <a className="btn btn-small" href={contact.cv} download>
            {t.downloadCv}
          </a>
        </div>
      </div>
    </header>
  )
}
