import { Link } from 'react-router-dom'
import { usePageTitle } from '../hooks/usePageTitle'
import { useLanguage } from '../i18n/useLanguage'

export default function NotFound() {
  const { t } = useLanguage()
  usePageTitle(`${t.notFoundTitle} · Rafael Barberi`)

  return (
    <main id="contenido" className="wrap project-detail reveal" tabIndex={-1}>
      <h1>{t.notFoundTitle}</h1>
      <p>{t.notFoundBody}</p>
      <Link className="text-link" to="/">
        {t.backHome}
      </Link>
    </main>
  )
}
