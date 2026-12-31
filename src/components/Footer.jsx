import { useLanguage } from '../i18n/useLanguage'

export default function Footer() {
  const { t } = useLanguage()
  return (
    <footer className="site-footer">
      <div className="wrap">
        <p>{t.footer}</p>
      </div>
    </footer>
  )
}
