import { Link } from 'react-router-dom'
import { contact, mailtoHref } from '../data/content'
import { useLanguage } from '../i18n/useLanguage'
import CvDownloadButton from './CvDownloadButton'

const year = new Date().getFullYear()

function scrollToTop() {
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  window.scrollTo({ top: 0, behavior: reduceMotion ? 'auto' : 'smooth' })
}

export default function Footer() {
  const { t } = useLanguage()

  return (
    <footer className="site-footer">
      <div className="wrap footer-inner">
        <div className="footer-brand-block">
          <p className="footer-brand">Rafael Barberi</p>
          <p>{t.footerLead}</p>
        </div>

        <nav className="footer-nav" aria-label={t.footerNavLabel}>
          <a href={mailtoHref(t.mailSubject)}>{t.emailLabel}</a>
          <a href={contact.linkedin} target="_blank" rel="noopener noreferrer">
            {t.linkedinLabel}
            <span className="visually-hidden"> ({t.opensNewTab})</span>
          </a>
          <a href={contact.github} target="_blank" rel="noopener noreferrer">
            {t.githubLabel}
            <span className="visually-hidden"> ({t.opensNewTab})</span>
          </a>
          <CvDownloadButton className="text-button" />
        </nav>

        <div className="footer-meta">
          <Link to="/#proyectos">{t.navProjects}</Link>
          <button type="button" className="text-button" onClick={scrollToTop}>
            {t.backToTop}
          </button>
          <p>
            © {year} Rafael Barberi
          </p>
        </div>
      </div>
    </footer>
  )
}
