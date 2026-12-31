import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'

export default function RevealManager() {
  const { pathname } = useLocation()

  useEffect(() => {
    const nodes = [...document.querySelectorAll('.reveal')]
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches

    if (reduceMotion || nodes.length === 0) {
      nodes.forEach((node) => node.classList.add('is-visible'))
      return undefined
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible')
            observer.unobserve(entry.target)
          }
        })
      },
      { threshold: 0.12, rootMargin: '0px 0px -8% 0px' },
    )

    nodes.forEach((node) => {
      node.classList.remove('is-visible')
      observer.observe(node)
    })

    return () => observer.disconnect()
  }, [pathname])

  return null
}
