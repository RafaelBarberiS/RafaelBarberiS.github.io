import { Link } from 'react-router-dom'
import { useLanguage } from '../i18n/useLanguage'

export default function NotFound() {
  const { t } = useLanguage()

  return (
    <main id="contenido" className="wrap project-detail">
      <h1>{t.notFoundTitle}</h1>
      <p>{t.notFoundBody}</p>
      <Link className="text-link" to="/">
        {t.backHome}
      </Link>
    </main>
  )
}
