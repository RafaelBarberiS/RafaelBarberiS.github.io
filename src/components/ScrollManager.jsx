import { useEffect, useRef } from 'react'
import { useLocation } from 'react-router-dom'

export default function ScrollManager() {
  const { pathname, hash } = useLocation()
  const isFirstRender = useRef(true)

  useEffect(() => {
    const frame = window.requestAnimationFrame(() => {
      if (hash) {
        const id = decodeURIComponent(hash.replace('#', ''))
        const target = document.getElementById(id)
        if (target) {
          target.scrollIntoView()
          return
        }
      }

      window.scrollTo({ top: 0, left: 0, behavior: 'auto' })

      if (!isFirstRender.current) {
        document.getElementById('contenido')?.focus({ preventScroll: true })
      }
    })

    isFirstRender.current = false
    return () => window.cancelAnimationFrame(frame)
  }, [pathname, hash])

  return null
}
