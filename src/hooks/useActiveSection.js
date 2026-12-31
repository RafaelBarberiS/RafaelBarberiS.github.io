import { useEffect, useState } from 'react'

const sectionIds = ['sobre-mi', 'tecnologias', 'proyectos', 'contacto']

function getActiveSectionId() {
  const header = document.querySelector('.site-header')
  const offset = (header?.getBoundingClientRect().height || 72) + 12
  let activeId = ''

  for (const id of sectionIds) {
    const section = document.getElementById(id)
    if (section && section.getBoundingClientRect().top <= offset) {
      activeId = id
    }
  }

  return activeId
}

export function useActiveSection(enabled, hash = '') {
  const [activeId, setActiveId] = useState('')

  useEffect(() => {
    if (!enabled) return undefined

    let frame = 0

    function update() {
      frame = 0
      setActiveId(getActiveSectionId())
    }

    function scheduleUpdate() {
      if (frame) return
      frame = window.requestAnimationFrame(update)
    }

    scheduleUpdate()
    const timers = [80, 200, 450, 900].map((delay) => window.setTimeout(scheduleUpdate, delay))
    window.addEventListener('scroll', scheduleUpdate, { passive: true })
    window.addEventListener('scrollend', scheduleUpdate)
    window.addEventListener('resize', scheduleUpdate)

    return () => {
      window.removeEventListener('scroll', scheduleUpdate)
      window.removeEventListener('scrollend', scheduleUpdate)
      window.removeEventListener('resize', scheduleUpdate)
      timers.forEach((timer) => window.clearTimeout(timer))
      if (frame) window.cancelAnimationFrame(frame)
    }
  }, [enabled, hash])

  return enabled ? activeId : ''
}
