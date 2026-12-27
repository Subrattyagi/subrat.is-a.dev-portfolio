import { useEffect, useRef, useState } from 'react'

const INTERACTIVE = 'a, button, input, textarea, select, label, [role="button"]'
const TEXT_FIELD = 'input, textarea, select'

export function CustomCursor() {
  const ringRef = useRef<HTMLDivElement>(null)
  const dotRef = useRef<HTMLDivElement>(null)
  const [enabled, setEnabled] = useState(false)
  const [visible, setVisible] = useState(false)
  const [hovering, setHovering] = useState(false)
  const [textField, setTextField] = useState(false)

  useEffect(() => {
    const finePointer = window.matchMedia('(pointer: fine)').matches
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (!finePointer || reduceMotion) return

    setEnabled(true)
    document.documentElement.classList.add('custom-cursor')

    const mouse = { x: window.innerWidth / 2, y: window.innerHeight / 2 }
    const ring = { x: mouse.x, y: mouse.y }
    let frame = 0

    const onMove = (event: MouseEvent) => {
      mouse.x = event.clientX
      mouse.y = event.clientY
      setVisible(true)
      const target = event.target
      const inTextField = target instanceof Element && Boolean(target.closest(TEXT_FIELD))
      setTextField(inTextField)
      setHovering(!inTextField && target instanceof Element && Boolean(target.closest(INTERACTIVE)))
    }

    const onLeave = () => setVisible(false)

    const tick = () => {
      ring.x += (mouse.x - ring.x) * 0.22
      ring.y += (mouse.y - ring.y) * 0.22

      if (ringRef.current) {
        ringRef.current.style.transform = `translate3d(${ring.x}px, ${ring.y}px, 0) translate(-50%, -50%)`
      }
      if (dotRef.current) {
        dotRef.current.style.transform = `translate3d(${mouse.x}px, ${mouse.y}px, 0) translate(-50%, -50%)`
      }
      frame = window.requestAnimationFrame(tick)
    }

    window.addEventListener('mousemove', onMove, { passive: true })
    document.addEventListener('mouseleave', onLeave)
    frame = window.requestAnimationFrame(tick)

    return () => {
      document.documentElement.classList.remove('custom-cursor')
      window.removeEventListener('mousemove', onMove)
      document.removeEventListener('mouseleave', onLeave)
      window.cancelAnimationFrame(frame)
    }
  }, [])

  if (!enabled) return null

  return (
    <div
      className={`pointer-events-none fixed inset-0 z-[99999] transition-opacity duration-300 ${
        visible && !textField ? 'opacity-100' : 'opacity-0'
      }`}
      aria-hidden="true"
    >
      <div
        ref={ringRef}
        className={`fixed top-0 left-0 rounded-full border-[1.5px] border-[#1b2430]/35 bg-[#1b2430]/5 backdrop-blur-[1px] transition-[width,height,background-color,border-color] duration-200 dark:border-[#eef2f5]/40 dark:bg-[#eef2f5]/10 ${
          hovering ? 'h-12 w-12' : 'h-9 w-9'
        }`}
      />
      <div
        ref={dotRef}
        className={`fixed top-0 left-0 rounded-full bg-[#1b2430] transition-[width,height,opacity] duration-150 dark:bg-[#eef2f5] ${
          hovering ? 'h-1 w-1 opacity-70' : 'h-1.5 w-1.5 opacity-100'
        }`}
      />
    </div>
  )
}
