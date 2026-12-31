import { useEffect, useMemo, useState } from 'react'
import { ui } from '../data/content'
import { LanguageContext } from './language-context'

function getInitialLanguage() {
  const stored = window.localStorage.getItem('portfolio-lang')
  if (stored === 'en' || stored === 'es') return stored
  return 'es'
}

export function LanguageProvider({ children }) {
  const [language, setLanguage] = useState(getInitialLanguage)

  useEffect(() => {
    window.localStorage.setItem('portfolio-lang', language)
    document.documentElement.lang = language
  }, [language])

  const value = useMemo(
    () => ({
      language,
      setLanguage,
      t: ui[language],
    }),
    [language],
  )

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>
}
