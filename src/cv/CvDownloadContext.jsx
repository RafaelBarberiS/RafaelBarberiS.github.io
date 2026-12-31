import { useEffect, useMemo, useRef, useState } from 'react'
import { contact } from '../data/content'
import { useLanguage } from '../i18n/useLanguage'
import { CvDownloadContext } from './cv-download-context'

function downloadCvFile() {
  const link = document.createElement('a')
  link.href = contact.cv
  link.download = 'CV_Desarrollador_Rafael_Barberi.pdf'
  document.body.appendChild(link)
  link.click()
  link.remove()
}

export function CvDownloadProvider({ children }) {
  const { t } = useLanguage()
  const dialogRef = useRef(null)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const dialog = dialogRef.current
    if (!dialog) return

    if (open && !dialog.open) {
      dialog.showModal()
    }

    if (!open && dialog.open) {
      dialog.close()
    }
  }, [open])

  const value = useMemo(
    () => ({
      requestCvDownload: () => setOpen(true),
    }),
    [],
  )

  function closeDialog() {
    setOpen(false)
  }

  function confirmDownload() {
    downloadCvFile()
    closeDialog()
  }

  return (
    <CvDownloadContext.Provider value={value}>
      {children}
      <dialog
        ref={dialogRef}
        className="cv-dialog"
        aria-labelledby="cv-dialog-title"
        aria-describedby="cv-dialog-body"
        onClose={closeDialog}
        onCancel={closeDialog}
      >
        <h2 id="cv-dialog-title">{t.cvConfirmTitle}</h2>
        <p id="cv-dialog-body">{t.cvConfirmBody}</p>
        <div className="cv-dialog-actions">
          <button type="button" className="btn btn-ghost" onClick={closeDialog}>
            {t.cvConfirmCancel}
          </button>
          <button type="button" className="btn" onClick={confirmDownload}>
            {t.cvConfirmAccept}
          </button>
        </div>
      </dialog>
    </CvDownloadContext.Provider>
  )
}
