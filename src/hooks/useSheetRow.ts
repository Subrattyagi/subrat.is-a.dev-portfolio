import { useEffect, useState } from 'react'

export function useSheetRow() {
  const [row, setRow] = useState(1)

  useEffect(() => {
    const update = () => {
      const next = Math.max(1, Math.floor(window.scrollY / Math.max(window.innerHeight * 0.85, 1)) + 1)
      setRow(next)
    }

    update()
    window.addEventListener('scroll', update, { passive: true })
    window.addEventListener('resize', update)
    return () => {
      window.removeEventListener('scroll', update)
      window.removeEventListener('resize', update)
    }
  }, [])

  return row
}
