import { useCallback, useEffect, useRef } from 'react'
import Lenis from 'lenis'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { About } from './components/About'
import { Contact } from './components/Contact'
import { CustomCursor } from './components/CustomCursor'
import { Education } from './components/Education'
import { Experience } from './components/Experience'
import { Footer } from './components/Footer'
import { Hero } from './components/Hero'
import { MarqueeBand } from './components/MarqueeBand'
import { Navbar } from './components/Navbar'
import { FeaturedProjects } from './components/FeaturedProjects'
import { ScrollProgress } from './components/ScrollProgress'
import { Skills } from './components/Skills'
import { prefersReducedMotion } from './lib/motion'

gsap.registerPlugin(ScrollTrigger)

export function App() {
  const lenisRef = useRef<Lenis | null>(null)

  useEffect(() => {
    if (prefersReducedMotion()) return

    const lenis = new Lenis({
      duration: 1.15,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      touchMultiplier: 1.4,
    })

    lenisRef.current = lenis
    lenis.on('scroll', ScrollTrigger.update)

    const raf = (time: number) => {
      lenis.raf(time * 1000)
    }

    gsap.ticker.add(raf)
    gsap.ticker.lagSmoothing(0)

    return () => {
      gsap.ticker.remove(raf)
      lenis.destroy()
      lenisRef.current = null
    }
  }, [])

  const handleNavigate = useCallback((href: string) => {
    if (href === '#top') {
      if (lenisRef.current) {
        lenisRef.current.scrollTo(0, { duration: 1.1 })
      } else {
        window.scrollTo({ top: 0, behavior: 'smooth' })
      }
      return
    }

    const id = href.replace('#', '')
    const target = document.getElementById(id)
    if (!target) return

    if (lenisRef.current) {
      lenisRef.current.scrollTo(target, { offset: -20, duration: 1.15 })
    } else {
      target.scrollIntoView({ behavior: 'smooth' })
    }
  }, [])

  return (
    <div className="relative min-h-screen w-full bg-[#09090B] text-[#F2EFE9]">
      <a
        href="#about"
        onClick={(e) => {
          e.preventDefault()
          handleNavigate('#about')
        }}
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[120] focus:rounded-full focus:bg-[#F2EFE9] focus:px-4 focus:py-2 focus:text-xs focus:font-medium focus:text-[#09090B]"
      >
        Skip to main content
      </a>

      <div className="grain-overlay" aria-hidden="true" />
      <CustomCursor />
      <ScrollProgress />
      <Navbar onNavigate={handleNavigate} />

      <main>
        <Hero onNavigate={handleNavigate} />
        <MarqueeBand />
        <About />
        <Skills />
        <FeaturedProjects />
        <Experience />
        <Education />
        <Contact />
      </main>

      <Footer onNavigate={handleNavigate} />
    </div>
  )
}

export default App
