import { useEffect, useState } from 'react'
import { ArrowUpRight, Menu, X } from 'lucide-react'
import { NAV_LINKS, PROFILE } from '../data/portfolio'

interface NavbarProps {
  onNavigate: (href: string) => void
}

export function Navbar({ onNavigate }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const [activeSection, setActiveSection] = useState('')

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 36)
      const offset = window.innerHeight * 0.35
      let current = ''
      for (const link of NAV_LINKS) {
        const id = link.href.replace('#', '')
        const el = document.getElementById(id)
        if (el && el.getBoundingClientRect().top <= offset) {
          current = link.href
        }
      }
      setActiveSection(current)
    }

    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [menuOpen])

  const handleLinkClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault()
    setMenuOpen(false)
    onNavigate(href)
  }

  return (
    <>
      <header
        className={`fixed top-0 right-0 left-0 z-50 transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] ${
          scrolled
            ? 'border-b border-[#F2EFE9]/8 bg-[#09090B]/82 backdrop-blur-md'
            : 'border-b border-transparent bg-transparent'
        }`}
      >
        <div className="mx-auto flex h-18 max-w-[1400px] items-center justify-between px-6 md:px-10 lg:px-14">
          <a
            href="#top"
            onClick={(e) => handleLinkClick(e, '#top')}
            className="group flex items-center gap-3 text-[#F2EFE9]"
            aria-label="Ruchi Kumari — Back to top"
          >
            <span className="font-editorial text-2xl italic tracking-tight text-[#F2EFE9] transition-colors group-hover:text-[#C8B89E]">
              rk<span className="text-[#C8B89E]">.</span>
            </span>
            <span className="hidden h-3 w-px bg-[#F2EFE9]/15 sm:block" />
            <span className="font-mono-label hidden text-[10px] text-[#A19E97] sm:block">
              {PROFILE.name}
            </span>
          </a>

          <nav aria-label="Primary navigation" className="hidden items-center gap-8 md:flex">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                data-active={activeSection === link.href}
                onClick={(e) => handleLinkClick(e, link.href)}
                className={`nav-link font-mono-label text-[10.5px] transition-colors duration-300 ${
                  activeSection === link.href
                    ? 'text-[#F2EFE9]'
                    : 'text-[#A19E97] hover:text-[#F2EFE9]'
                }`}
              >
                {link.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-4">
            <a
              href={PROFILE.github}
              target="_blank"
              rel="noreferrer"
              className="hidden items-center gap-1.5 rounded-full border border-[#F2EFE9]/12 px-4 py-1.5 font-mono-label text-[10px] text-[#F2EFE9] transition-colors duration-300 hover:border-[#C8B89E]/60 hover:text-[#C8B89E] lg:inline-flex"
            >
              GitHub
              <ArrowUpRight className="h-3 w-3" />
            </a>

            <button
              type="button"
              onClick={() => setMenuOpen((prev) => !prev)}
              aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={menuOpen}
              className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#F2EFE9]/15 text-[#F2EFE9] transition-colors hover:border-[#C8B89E]/60 md:hidden"
            >
              {menuOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
            </button>
          </div>
        </div>
      </header>

      <div
        className={`fixed inset-0 z-40 flex flex-col justify-between bg-[#09090B]/98 px-6 pt-28 pb-10 backdrop-blur-xl transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] md:hidden ${
          menuOpen ? 'pointer-events-auto opacity-100' : 'pointer-events-none opacity-0'
        }`}
        aria-hidden={!menuOpen}
      >
        <nav aria-label="Mobile navigation" className="flex flex-col gap-2">
          {NAV_LINKS.map((link, idx) => (
            <a
              key={link.href}
              href={link.href}
              onClick={(e) => handleLinkClick(e, link.href)}
              style={{ transitionDelay: `${idx * 45}ms` }}
              className={`group flex items-baseline justify-between border-b border-[#F2EFE9]/8 py-5 transition-all duration-500 ${
                menuOpen ? 'translate-y-0 opacity-100' : 'translate-y-4 opacity-0'
              }`}
            >
              <span className="font-editorial text-4xl italic text-[#F2EFE9] transition-colors group-hover:text-[#C8B89E]">
                {link.label}
              </span>
              <span className="font-mono-label text-[10px] text-[#6B6862]">0{idx + 1}</span>
            </a>
          ))}
        </nav>

        <div className="flex items-center justify-between pt-6">
          <div className="flex items-center gap-2.5">
            <span className="status-pulse h-2 w-2 rounded-full bg-[#86B374]" />
            <span className="font-mono-label text-[10px] text-[#A19E97]">
              {PROFILE.availability}
            </span>
          </div>
          <a
            href={PROFILE.github}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1.5 font-mono-label text-[10px] text-[#C8B89E]"
          >
            GitHub <ArrowUpRight className="h-3 w-3" />
          </a>
        </div>
      </div>
    </>
  )
}
