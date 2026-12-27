import { useEffect, useState, type ReactNode } from 'react'
import { useSheetRow } from '../hooks/useSheetRow'

const letters = ['A', 'B', 'C', 'D', 'E', 'F']
const rows = ['1', '2', '3', '4', '5', '6']

type BlueprintFrameProps = {
  children: ReactNode
}

export function BlueprintFrame({ children }: BlueprintFrameProps) {
  const activeRow = useSheetRow()
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
  }, [])

  return (
    <div className="blueprint-page">
      <div className="blueprint-mask blueprint-mask-top" aria-hidden="true" />
      <div className="blueprint-mask blueprint-mask-bottom" aria-hidden="true" />
      <div className="blueprint-chrome" aria-hidden="true">
        <div className="blueprint-zones blueprint-zones-top">
          {letters.map((letter) => (
            <span key={`top-${letter}`}>{letter}</span>
          ))}
        </div>
        <div className="blueprint-zones blueprint-zones-side">
          {rows.map((row) => (
            <span key={row} className={mounted && Number(row) === ((activeRow - 1) % 6) + 1 ? 'is-active' : ''}>
              {row}
            </span>
          ))}
        </div>
        <div className="blueprint-zones blueprint-zones-bottom">
          {letters.map((letter) => (
            <span key={`bottom-${letter}`}>{letter}</span>
          ))}
        </div>
      </div>
      <div className="blueprint-sheet">{children}</div>
    </div>
  )
}
