import { useEffect, useState } from 'react'

export function useActiveSection(ids: string[]) {
  const [activeId, setActiveId] = useState(ids[0] ?? '')

  useEffect(() => {
    const update = () => {
      const offset = Math.max(240, window.innerHeight * 0.28)
      let current = ids[0] ?? ''

      for (const id of ids) {
        const element = document.getElementById(id)
        if (!element) continue
        if (element.getBoundingClientRect().top - offset <= 0) {
          current = id
        }
      }

      setActiveId(current)
    }

    update()
    const frame = window.requestAnimationFrame(update)
    const timer = window.setTimeout(update, 80)

    window.addEventListener('scroll', update, { passive: true })
    window.addEventListener('resize', update)
    window.addEventListener('hashchange', update)
    window.addEventListener('load', update)

    return () => {
      window.cancelAnimationFrame(frame)
      window.clearTimeout(timer)
      window.removeEventListener('scroll', update)
      window.removeEventListener('resize', update)
      window.removeEventListener('hashchange', update)
      window.removeEventListener('load', update)
    }
  }, [ids])

  return activeId
}
