import { useEffect, useState } from 'react'
import { contact } from '../data/content'
import { useLanguage } from '../i18n/useLanguage'

function copyWithFallback(value) {
  const input = document.createElement('textarea')
  input.value = value
  input.setAttribute('readonly', '')
  input.style.position = 'fixed'
  input.style.left = '-9999px'
  document.body.appendChild(input)
  input.select()
  const copied = document.execCommand('copy')
  input.remove()
  return copied
}

export default function CopyEmailButton() {
  const { t } = useLanguage()
  const [copied, setCopied] = useState(false)

  useEffect(() => {
    if (!copied) return undefined
    const timer = window.setTimeout(() => setCopied(false), 2000)
    return () => window.clearTimeout(timer)
  }, [copied])

  async function copyEmail() {
    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(contact.email)
        setCopied(true)
        return
      }
    } catch {
      // Clipboard API can be blocked; try the fallback below.
    }

    setCopied(copyWithFallback(contact.email))
  }

  return (
    <button type="button" className="text-button copy-email" onClick={copyEmail}>
      {copied ? t.emailCopied : t.copyEmail}
    </button>
  )
}
