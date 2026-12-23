import { useRef, type ReactNode, type MouseEvent } from 'react'
import { isFinePointer, prefersReducedMotion } from '../lib/motion'

interface MagneticButtonProps {
  children: ReactNode
  className?: string
  strength?: number
  href?: string
  onClick?: (e: MouseEvent<HTMLElement>) => void
  type?: 'button' | 'submit' | 'reset'
  target?: string
  rel?: string
  ariaLabel?: string
  cursorLabel?: string
  disabled?: boolean
}

export function MagneticButton({
  children,
  className = '',
  strength = 0.28,
  href,
  onClick,
  type = 'button',
  target,
  rel,
  ariaLabel,
  cursorLabel,
  disabled,
}: MagneticButtonProps) {
  const ref = useRef<HTMLDivElement>(null)

  const handleMove = (e: MouseEvent<HTMLDivElement>) => {
    if (!ref.current || !isFinePointer() || prefersReducedMotion() || disabled) return
    const rect = ref.current.getBoundingClientRect()
    const x = e.clientX - (rect.left + rect.width / 2)
    const y = e.clientY - (rect.top + rect.height / 2)
    ref.current.style.transform = `translate3d(${x * strength}px, ${y * strength}px, 0)`
  }

  const handleLeave = () => {
    if (!ref.current) return
    ref.current.style.transform = 'translate3d(0, 0, 0)'
  }

  return (
    <div
      ref={ref}
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
      className="inline-block transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] will-change-transform"
    >
      {href ? (
        <a
          href={href}
          target={target}
          rel={rel}
          aria-label={ariaLabel}
          data-cursor={cursorLabel}
          onClick={onClick}
          className={className}
        >
          {children}
        </a>
      ) : (
        <button
          type={type}
          disabled={disabled}
          aria-label={ariaLabel}
          data-cursor={cursorLabel}
          onClick={onClick}
          className={className}
        >
          {children}
        </button>
      )}
    </div>
  )
}
