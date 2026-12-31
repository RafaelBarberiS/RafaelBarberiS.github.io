import { CvDownloadIcon, DownloadIcon } from './NavIcons'
import { useCvDownload } from '../cv/useCvDownload'
import { useLanguage } from '../i18n/useLanguage'

export default function CvDownloadButton({
  className = 'btn',
  showIcon = false,
  iconOnly = false,
}) {
  const { requestCvDownload } = useCvDownload()
  const { t } = useLanguage()

  return (
    <button type="button" className={className} onClick={requestCvDownload} aria-label={t.downloadCv}>
      {iconOnly ? <CvDownloadIcon /> : showIcon ? <DownloadIcon /> : null}
      {iconOnly ? null : (
        <>
          <span className="cv-label-full">{t.downloadCv}</span>
          {showIcon ? (
            <span className="cv-label-short" aria-hidden="true">
              CV
            </span>
          ) : null}
        </>
      )}
    </button>
  )
}
