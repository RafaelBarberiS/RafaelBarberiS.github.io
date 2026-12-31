import { useEffect, useMemo, useState } from 'react'
import { ui } from '../data/content'
import { LanguageContext } from './language-context'

function getInitialLanguage() {
  const stored = window.localStorage.getItem('portfolio-lang')
  if (stored === 'en' || stored === 'es') return stored
  return 'es'
}

function setMeta(selector, value) {
  document.querySelector(selector)?.setAttribute('content', value)
}

export function LanguageProvider({ children }) {
  const [language, setLanguageState] = useState(getInitialLanguage)
  const [announcement, setAnnouncement] = useState('')

  useEffect(() => {
    const t = ui[language]
    window.localStorage.setItem('portfolio-lang', language)
    document.documentElement.lang = language
    setMeta('meta[name="description"]', t.metaDescription)
    setMeta('meta[property="og:description"]', t.metaDescription)
    setMeta('meta[property="og:title"]', t.homeTitle)
    setMeta('meta[property="og:locale"]', language === 'en' ? 'en_US' : 'es_AR')
    setMeta('meta[name="twitter:description"]', t.metaDescription)
    setMeta('meta[name="twitter:title"]', t.homeTitle)
  }, [language])

  const value = useMemo(
    () => ({
      language,
      setLanguage: (next) => {
        setLanguageState((current) => {
          if (current !== next) {
            setAnnouncement(ui[next].langChanged)
          }
          return next
        })
      },
      t: ui[language],
    }),
    [language],
  )

  return (
    <LanguageContext.Provider value={value}>
      <p className="visually-hidden" aria-live="polite">
        {announcement}
      </p>
      {children}
    </LanguageContext.Provider>
  )
}
