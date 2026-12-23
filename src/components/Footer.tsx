import { useEffect, useState } from 'react'
import { ArrowUp } from 'lucide-react'
import { NAV_LINKS, PROFILE } from '../data/portfolio'

interface FooterProps {
  onNavigate: (href: string) => void
}

const CURRENT_YEAR = new Date().getFullYear()

export function Footer({ onNavigate }: FooterProps) {
  const [time, setTime] = useState('')

  useEffect(() => {
    const updateClock = () => {
      try {
        setTime(
          new Intl.DateTimeFormat('en-IN', {
            hour: '2-digit',
            minute: '2-digit',
            hour12: true,
            timeZone: 'Asia/Kolkata',
          }).format(new Date())
        )
      } catch {
        setTime('')
      }
    }
    updateClock()
    const id = window.setInterval(updateClock, 30000)
    return () => window.clearInterval(id)
  }, [])

  return (
    <footer className="w-full border-t border-[#F2EFE9]/8 bg-[#09090B] py-10">
      <div className="mx-auto flex max-w-[1400px] flex-col items-start justify-between gap-6 px-6 sm:flex-row sm:items-center md:px-10 lg:px-14">
        <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
          <span className="font-editorial text-xl italic text-[#F2EFE9]">
            rk<span className="text-[#C8B89E]">.</span>
          </span>
          <span className="font-mono-label text-[9.5px] text-[#6B6862]">
            © {CURRENT_YEAR} {PROFILE.name}
          </span>
          {time ? (
            <span className="font-mono-label hidden text-[9.5px] text-[#6B6862] sm:inline">
              IST · {time}
            </span>
          ) : null}
        </div>

        <nav aria-label="Footer navigation" className="flex flex-wrap items-center gap-6">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={(e) => {
                e.preventDefault()
                onNavigate(link.href)
              }}
              className="font-mono-label text-[9.5px] text-[#A19E97] transition-colors hover:text-[#F2EFE9]"
            >
              {link.label}
            </a>
          ))}

          <button
            type="button"
            onClick={() => onNavigate('#top')}
            aria-label="Back to top"
            className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-[#F2EFE9]/15 text-[#A19E97] transition-colors hover:border-[#C8B89E] hover:text-[#C8B89E]"
          >
            <ArrowUp className="h-3.5 w-3.5" />
          </button>
        </nav>
      </div>
    </footer>
  )
}
