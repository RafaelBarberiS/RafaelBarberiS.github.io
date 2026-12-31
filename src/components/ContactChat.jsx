import { useEffect, useRef, useState } from 'react'
import { contact } from '../data/content'
import { useLanguage } from '../i18n/useLanguage'
import CopyEmailButton from './CopyEmailButton'
import { ChatIcon } from './NavIcons'

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
const ACCESS_KEY = import.meta.env.VITE_WEB3FORMS_ACCESS_KEY

function isValidEmail(value) {
  return EMAIL_PATTERN.test(value)
}

function unlockChatInput(event) {
  event.currentTarget.readOnly = false
}

function unlockChatInputOnKey(event) {
  const input = event.currentTarget
  if (!input.readOnly) return
  input.readOnly = false
}

export default function ContactChat() {
  const { t } = useLanguage()
  const [open, setOpen] = useState(false)
  const [step, setStep] = useState('name')
  const [draft, setDraft] = useState('')
  const [error, setError] = useState('')
  const [answers, setAnswers] = useState({ name: '', email: '', message: '' })
  const inputRef = useRef(null)
  const logRef = useRef(null)

  const prompt =
    step === 'name'
      ? t.chatHello
      : step === 'email'
        ? t.chatAskEmail
        : step === 'message'
          ? t.chatAskMessage
          : step === 'confirm'
            ? t.chatConfirm
            : step === 'sending'
              ? t.chatSending
              : step === 'success'
                ? t.chatSuccess
                : t.chatError

  useEffect(() => {
    if (!open) return undefined
    inputRef.current?.focus()
    return undefined
  }, [open, step])

  useEffect(() => {
    logRef.current?.scrollTo({ top: logRef.current.scrollHeight })
  }, [answers, step, error, open])

  useEffect(() => {
    if (!open) return undefined

    function onKey(event) {
      if (event.key === 'Escape') setOpen(false)
    }

    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open])

  function resetChat() {
    setStep('name')
    setDraft('')
    setError('')
    setAnswers({ name: '', email: '', message: '' })
  }

  function submitDraft(event) {
    event.preventDefault()
    const value = draft.trim()

    if (step === 'name') {
      if (!value) {
        setError(t.chatInvalidName)
        return
      }
      setAnswers((current) => ({ ...current, name: value }))
      setDraft('')
      setError('')
      setStep('email')
      return
    }

    if (step === 'email') {
      if (!isValidEmail(value)) {
        setError(t.chatInvalidEmail)
        return
      }
      setAnswers((current) => ({ ...current, email: value }))
      setDraft('')
      setError('')
      setStep('message')
      return
    }

    if (step === 'message') {
      if (!value) {
        setError(t.chatInvalidMessage)
        return
      }
      setAnswers((current) => ({ ...current, message: value }))
      setDraft('')
      setError('')
      setStep('confirm')
    }
  }

  async function sendMessage() {
    if (!ACCESS_KEY) {
      setStep('error')
      return
    }

    setStep('sending')

    try {
      const response = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          access_key: ACCESS_KEY,
          name: answers.name,
          email: answers.email,
          message: answers.message,
          subject: t.mailSubject,
          from_name: answers.name,
        }),
      })
      const result = await response.json()
      setStep(result.success ? 'success' : 'error')
    } catch {
      setStep('error')
    }
  }

  return (
    <div className="chat-root">
      {open ? (
        <section className="chat-panel" role="dialog" aria-labelledby="chat-title" aria-modal="false">
          <header className="chat-header">
            <h2 id="chat-title">{t.chatTitle}</h2>
            <button type="button" className="chat-close" onClick={() => setOpen(false)} aria-label={t.chatClose}>
              ×
            </button>
          </header>

          <div className="chat-log" ref={logRef}>
            <p className="chat-bubble chat-bubble-bot">{t.chatHello}</p>
            {answers.name ? <p className="chat-bubble chat-bubble-user">{answers.name}</p> : null}
            {answers.name ? <p className="chat-bubble chat-bubble-bot">{t.chatAskEmail}</p> : null}
            {answers.email ? <p className="chat-bubble chat-bubble-user">{answers.email}</p> : null}
            {answers.email ? <p className="chat-bubble chat-bubble-bot">{t.chatAskMessage}</p> : null}
            {answers.message ? <p className="chat-bubble chat-bubble-user">{answers.message}</p> : null}
            {step === 'confirm' || step === 'sending' || step === 'success' || step === 'error' ? (
              <p className="chat-bubble chat-bubble-bot">{prompt}</p>
            ) : null}
            {step === 'confirm' ? (
              <dl className="chat-summary">
                <div>
                  <dt>{t.chatSummaryName}</dt>
                  <dd>{answers.name}</dd>
                </div>
                <div>
                  <dt>{t.chatSummaryEmail}</dt>
                  <dd>{answers.email}</dd>
                </div>
                <div>
                  <dt>{t.chatSummaryMessage}</dt>
                  <dd>{answers.message}</dd>
                </div>
              </dl>
            ) : null}
            {step === 'error' ? (
              <div className="chat-fallback">
                <a href={`mailto:${contact.email}`}>{contact.email}</a>
                <CopyEmailButton />
              </div>
            ) : null}
            {error ? <p className="chat-error">{error}</p> : null}
          </div>

          {step === 'name' || step === 'email' || step === 'message' ? (
            <form className="chat-form" onSubmit={submitDraft} autoComplete="off">
              <label className="visually-hidden" htmlFor="chat-reply">
                {t.chatPlaceholder}
              </label>
              <input
                key={step}
                id="chat-reply"
                name="chat-reply"
                ref={inputRef}
                type="text"
                inputMode={step === 'email' ? 'email' : 'text'}
                value={draft}
                readOnly
                onPointerDown={unlockChatInput}
                onKeyDown={unlockChatInputOnKey}
                onPaste={unlockChatInput}
                onChange={(event) => setDraft(event.target.value)}
                placeholder={t.chatPlaceholder}
                autoComplete="off"
                autoCorrect="off"
                autoCapitalize={step === 'name' ? 'words' : 'none'}
                spellCheck={step === 'message'}
              />
              <button type="submit" className="btn btn-small">
                {t.chatSend}
              </button>
            </form>
          ) : null}

          {step === 'confirm' ? (
            <div className="chat-actions">
              <button
                type="button"
                className="btn btn-ghost btn-small"
                onClick={() => {
                  setStep('name')
                  setDraft('')
                  setError('')
                  setAnswers({ name: '', email: '', message: '' })
                }}
              >
                {t.chatEdit}
              </button>
              <button type="button" className="btn btn-small" onClick={sendMessage}>
                {t.chatConfirmSend}
              </button>
            </div>
          ) : null}

          {step === 'success' || step === 'error' ? (
            <div className="chat-actions">
              <button type="button" className="btn btn-small" onClick={resetChat}>
                {t.chatAgain}
              </button>
            </div>
          ) : null}
        </section>
      ) : null}

      <button
        type="button"
        className="chat-launcher"
        onClick={() => setOpen((current) => !current)}
        aria-expanded={open}
        aria-label={open ? t.chatClose : t.chatOpen}
      >
        <ChatIcon />
      </button>
    </div>
  )
}
