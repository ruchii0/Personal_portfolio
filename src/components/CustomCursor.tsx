import { useEffect, useRef, useState } from 'react'
import { isFinePointer, prefersReducedMotion } from '../lib/motion'

export function CustomCursor() {
  const dotRef = useRef<HTMLDivElement>(null)
  const ringRef = useRef<HTMLDivElement>(null)
  const [label, setLabel] = useState<string | null>(null)
  const [enabled] = useState(() => isFinePointer() && !prefersReducedMotion())
  const [visible, setVisible] = useState(false)
  const [hovering, setHovering] = useState(false)

  useEffect(() => {
    if (!enabled) return
    document.body.classList.add('has-custom-cursor')

    let mouseX = window.innerWidth / 2
    let mouseY = window.innerHeight / 2
    let ringX = mouseX
    let ringY = mouseY
    let rafId = 0

    const onMove = (e: MouseEvent) => {
      mouseX = e.clientX
      mouseY = e.clientY
      setVisible(true)

      if (dotRef.current) {
        dotRef.current.style.transform = `translate3d(${mouseX}px, ${mouseY}px, 0) translate(-50%, -50%)`
      }

      const target = e.target as HTMLElement | null
      const cursorNode = target?.closest('[data-cursor]') as HTMLElement | null
      const interactive = target?.closest('a, button, input, textarea, [role="button"]')

      if (cursorNode?.dataset.cursor) {
        setLabel(cursorNode.dataset.cursor)
        setHovering(true)
      } else if (interactive) {
        setLabel(null)
        setHovering(true)
      } else {
        setLabel(null)
        setHovering(false)
      }
    }

    const onLeave = () => setVisible(false)

    const render = () => {
      ringX += (mouseX - ringX) * 0.14
      ringY += (mouseY - ringY) * 0.14
      if (ringRef.current) {
        ringRef.current.style.transform = `translate3d(${ringX}px, ${ringY}px, 0) translate(-50%, -50%)`
      }
      rafId = requestAnimationFrame(render)
    }

    window.addEventListener('mousemove', onMove, { passive: true })
    document.addEventListener('mouseleave', onLeave)
    rafId = requestAnimationFrame(render)

    return () => {
      document.body.classList.remove('has-custom-cursor')
      window.removeEventListener('mousemove', onMove)
      document.removeEventListener('mouseleave', onLeave)
      cancelAnimationFrame(rafId)
    }
  }, [enabled])

  if (!enabled) return null

  return (
    <>
      <div
        ref={dotRef}
        aria-hidden="true"
        className={`pointer-events-none fixed top-0 left-0 z-[100] h-1.5 w-1.5 rounded-full bg-[#C8B89E] transition-opacity duration-200 ${
          visible && !label ? 'opacity-100' : 'opacity-0'
        }`}
      />
      <div
        ref={ringRef}
        aria-hidden="true"
        className={`pointer-events-none fixed top-0 left-0 z-[99] flex items-center justify-center rounded-full border transition-[width,height,background-color,border-color,opacity] duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] ${
          !visible ? 'opacity-0' : 'opacity-100'
        } ${
          label
            ? 'h-20 w-20 border-[#C8B89E]/70 bg-[#C8B89E]/95 text-[#09090B]'
            : hovering
              ? 'h-12 w-12 border-[#C8B89E]/60 bg-[#C8B89E]/8'
              : 'h-8 w-8 border-[#F2EFE9]/25 bg-transparent'
        }`}
      >
        {label ? (
          <span className="font-mono-label text-[9px] font-medium tracking-[0.16em]">{label}</span>
        ) : null}
      </div>
    </>
  )
}
