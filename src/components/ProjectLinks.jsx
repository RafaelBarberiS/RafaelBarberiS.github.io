import { useLanguage } from '../i18n/useLanguage'

const linkLabels = {
  demo: 'demoLabel',
  admin: 'adminLabel',
  repo: 'repoLabel',
  repoBackend: 'repoBackendLabel',
  swagger: 'swaggerLabel',
}

function displayHost(href) {
  return href.replace(/^https?:\/\//, '').replace(/\/$/, '')
}

export default function ProjectLinks({ links }) {
  const { t } = useLanguage()

  return (
    <ul className="link-grid">
      {links.map((link) => (
        <li key={link.href}>
          <a href={link.href} target="_blank" rel="noopener noreferrer">
            <span className="link-label">{t[linkLabels[link.key]]}</span>
            <span className="link-host">{displayHost(link.href)}</span>
            <span className="visually-hidden"> ({t.opensNewTab})</span>
          </a>
        </li>
      ))}
    </ul>
  )
}
