import { useContext } from 'react'
import { CvDownloadContext } from './cv-download-context'

export function useCvDownload() {
  const context = useContext(CvDownloadContext)
  if (!context) {
    throw new Error('useCvDownload must be used within CvDownloadProvider')
  }
  return context
}
