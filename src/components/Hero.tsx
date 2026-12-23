import { useEffect, useRef, type MouseEvent } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { ArrowDown, ArrowUpRight } from 'lucide-react'
import ruchiPortrait from '../assets/ruchi-portrait.jpg'
import { PROFILE } from '../data/portfolio'
import { HeroCanvas } from './HeroCanvas'
import { MagneticButton } from './MagneticButton'
import { SplitText } from './SplitText'
import { EASE_EXPO, isFinePointer, prefersReducedMotion } from '../lib/motion'

gsap.registerPlugin(ScrollTrigger)

interface HeroProps {
  onNavigate: (href: string) => void
}

export function Hero({ onNavigate }: HeroProps) {
  const sectionRef = useRef<HTMLElement>(null)
  const contentRef = useRef<HTMLDivElement>(null)
  const canvasWrapRef = useRef<HTMLDivElement>(null)
  const portraitOuterRef = useRef<HTMLDivElement>(null)
  const portraitCardRef = useRef<HTMLDivElement>(null)
  const portraitFrameRef = useRef<HTMLDivElement>(null)
  const portraitImgRef = useRef<HTMLImageElement>(null)

  useEffect(() => {
    const section = sectionRef.current
    if (!section || prefersReducedMotion()) return

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: EASE_EXPO } })

      tl.from('[data-hero-fade]', {
        y: 18,
        opacity: 0,
        duration: 0.9,
        stagger: 0.08,
      })
        .from(
          '[data-split="hero-line"]',
          {
            yPercent: 112,
            opacity: 0,
            duration: 1.1,
            stagger: 0.045,
          },
          '-=0.65'
        )
        .fromTo(
          portraitCardRef.current,
          {
            clipPath: 'inset(14% 0% 0% 0% round 24px)',
            opacity: 0,
            y: 28,
          },
          {
            clipPath: 'inset(0% 0% 0% 0% round 24px)',
            opacity: 1,
            y: 0,
            duration: 1.25,
          },
          '-=0.95'
        )
        .fromTo(
          portraitImgRef.current,
          { scale: 1.12 },
          { scale: 1.0, duration: 1.4 },
          '<'
        )
        .from(
          portraitFrameRef.current,
          {
            opacity: 0,
            x: 16,
            y: 16,
            duration: 1.1,
          },
          '-=0.9'
        )
        .from(
          canvasWrapRef.current,
          {
            opacity: 0,
            scale: 0.94,
            duration: 1.4,
          },
          '-=1.2'
        )

      // Subtle continuous editorial float on portrait container
      gsap.to(portraitOuterRef.current, {
        y: -8,
        duration: 3.8,
        ease: 'sine.inOut',
        yoyo: true,
        repeat: -1,
      })

      // Scroll-linked subtle parallax on exit
      gsap.to(contentRef.current, {
        yPercent: -6,
        opacity: 0.3,
        ease: 'none',
        scrollTrigger: {
          trigger: section,
          start: 'top top',
          end: 'bottom top',
          scrub: true,
        },
      })

      gsap.to(portraitImgRef.current, {
        yPercent: 8,
        scale: 1.06,
        ease: 'none',
        scrollTrigger: {
          trigger: section,
          start: 'top top',
          end: 'bottom top',
          scrub: true,
        },
      })

      gsap.to(portraitFrameRef.current, {
        yPercent: -8,
        xPercent: 4,
        ease: 'none',
        scrollTrigger: {
          trigger: section,
          start: 'top top',
          end: 'bottom top',
          scrub: true,
        },
      })
    }, section)

    return () => ctx.revert()
  }, [])

  const handlePortraitMove = (e: MouseEvent<HTMLDivElement>) => {
    if (!portraitCardRef.current || !isFinePointer() || prefersReducedMotion()) return
    const rect = portraitCardRef.current.getBoundingClientRect()
    const x = (e.clientX - rect.left) / rect.width - 0.5
    const y = (e.clientY - rect.top) / rect.height - 0.5

    gsap.to(portraitCardRef.current, {
      rotateY: x * 8,
      rotateX: -y * 8,
      transformPerspective: 900,
      duration: 0.6,
      ease: 'power2.out',
      overwrite: 'auto',
    })

    if (portraitFrameRef.current) {
      gsap.to(portraitFrameRef.current, {
        x: -x * 14,
        y: -y * 14,
        duration: 0.7,
        ease: 'power2.out',
        overwrite: 'auto',
      })
    }
  }

  const handlePortraitLeave = () => {
    if (!portraitCardRef.current || prefersReducedMotion()) return
    gsap.to(portraitCardRef.current, {
      rotateY: 0,
      rotateX: 0,
      duration: 0.9,
      ease: EASE_EXPO,
      overwrite: 'auto',
    })
    if (portraitFrameRef.current) {
      gsap.to(portraitFrameRef.current, {
        x: 0,
        y: 0,
        duration: 0.9,
        ease: EASE_EXPO,
        overwrite: 'auto',
      })
    }
  }

  return (
    <section
      id="top"
      ref={sectionRef}
      className="relative flex min-h-screen w-full items-center overflow-x-clip overflow-y-hidden pt-24 pb-16"
    >
      {/* Subtle architectural grid */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_right,rgba(242,239,233,0.025)_1px,transparent_1px),linear-gradient(to_bottom,rgba(242,239,233,0.025)_1px,transparent_1px)] bg-[size:96px_96px] [mask-image:radial-gradient(ellipse_75%_65%_at_55%_45%,#000_25%,transparent_100%)]"
      />

      {/* Ambient warm champagne glow behind portrait */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/2 right-[-6%] h-[580px] w-[580px] -translate-y-1/2 rounded-full bg-[radial-gradient(circle,rgba(200,184,158,0.12)_0%,rgba(9,9,11,0)_68%)]"
      />

      {/* Subtle ambient 3D contour depth tucked behind portrait */}
      <div
        ref={canvasWrapRef}
        className="pointer-events-none absolute top-1/2 right-[-12%] h-[420px] w-[420px] -translate-y-1/2 opacity-22 sm:h-[520px] sm:w-[520px] lg:right-[-4%] lg:h-[640px] lg:w-[640px] lg:opacity-28"
      >
        <HeroCanvas />
      </div>

      {/* Main editorial content */}
      <div
        ref={contentRef}
        className="relative z-10 mx-auto flex w-full max-w-[1400px] flex-col justify-between px-6 md:px-10 lg:px-14"
      >
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-12 xl:gap-16">
          {/* Left: Typography & CTAs */}
          <div className="lg:col-span-7">
            <div data-hero-fade className="mb-7 flex flex-wrap items-center gap-x-6 gap-y-3">
              <span className="inline-flex items-center gap-2.5 rounded-full border border-[#F2EFE9]/12 bg-[#111114]/75 px-3.5 py-1.5 backdrop-blur-sm">
                <span className="status-pulse h-1.5 w-1.5 rounded-full bg-[#86B374]" />
                <span className="font-mono-label text-[10px] text-[#F2EFE9]">
                  {PROFILE.availability}
                </span>
              </span>

              <span className="font-mono-label text-[10px] text-[#A19E97]">
                {PROFILE.role} · {PROFILE.location}
              </span>
            </div>

            <p
              data-hero-fade
              className="mb-3 font-mono-label text-xs tracking-[0.22em] text-[#C8B89E]"
            >
              {PROFILE.name}
            </p>

            <h1 className="text-[clamp(2.7rem,5.4vw,5.25rem)] leading-[0.98] font-medium tracking-[-0.035em] text-[#F2EFE9]">
              <SplitText
                text={PROFILE.headlineTop}
                as="span"
                className="block"
                dataSplitAttr="hero-line"
              />
              <SplitText
                text={PROFILE.headlineAccent}
                as="span"
                className="font-editorial block text-[clamp(3.1rem,6.3vw,6rem)] font-normal italic tracking-[-0.02em] text-[#C8B89E]"
                dataSplitAttr="hero-line"
              />
              <SplitText
                text={PROFILE.headlineBottom}
                as="span"
                className="block"
                dataSplitAttr="hero-line"
              />
            </h1>

            <p
              data-hero-fade
              className="mt-7 max-w-lg text-base leading-relaxed text-[#A19E97] sm:text-[17px]"
            >
              {PROFILE.intro}
            </p>

            <div data-hero-fade className="mt-9 flex flex-wrap items-center gap-4">
              <MagneticButton
                href="#work"
                onClick={(e) => {
                  e.preventDefault()
                  onNavigate('#work')
                }}
                cursorLabel="EXPLORE"
                className="group inline-flex items-center gap-2.5 rounded-full bg-[#F2EFE9] px-7 py-3.5 text-sm font-medium text-[#09090B] transition-colors duration-300 hover:bg-[#C8B89E]"
              >
                Explore My Work
                <ArrowDown className="h-4 w-4 transition-transform duration-300 group-hover:translate-y-0.5" />
              </MagneticButton>

              <MagneticButton
                href="#contact"
                onClick={(e) => {
                  e.preventDefault()
                  onNavigate('#contact')
                }}
                cursorLabel="CONNECT"
                className="group inline-flex items-center gap-2 rounded-full border border-[#F2EFE9]/18 bg-[#09090B]/45 px-7 py-3.5 text-sm font-medium text-[#F2EFE9] backdrop-blur-sm transition-colors duration-300 hover:border-[#C8B89E]/70 hover:text-[#C8B89E]"
              >
                Let&apos;s Connect
                <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </MagneticButton>
            </div>
          </div>

          {/* Right: Editorial Portrait with Layered Motion */}
          <div className="flex justify-center lg:col-span-5 lg:justify-end">
            <div
              ref={portraitOuterRef}
              onMouseMove={handlePortraitMove}
              onMouseLeave={handlePortraitLeave}
              className="relative w-full max-w-[320px] sm:max-w-[360px] lg:max-w-[390px] xl:max-w-[420px]"
            >
              {/* Offset hairline champagne architectural frame */}
              <div
                ref={portraitFrameRef}
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 translate-x-3.5 translate-y-3.5 rounded-[24px] border border-[#C8B89E]/30 sm:translate-x-4 sm:translate-y-4"
              />

              {/* Portrait Card */}
              <div
                ref={portraitCardRef}
                data-cursor="RUCHI"
                className="group relative aspect-[4/5] w-full overflow-hidden rounded-[24px] border border-[#F2EFE9]/14 bg-[#141418] shadow-[0_30px_80px_rgba(0,0,0,0.55)] will-change-transform"
              >
                <img
                  ref={portraitImgRef}
                  src={ruchiPortrait}
                  alt="Portrait of Ruchi Kumari, Full Stack Developer"
                  loading="eager"
                  decoding="async"
                  className="h-full w-full object-cover object-top brightness-[0.94] contrast-[1.03] saturate-[0.86] transition-[filter] duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:brightness-100 group-hover:saturate-100"
                />

                {/* Soft vignette melting bottom edge into dark theme */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#09090B]/80 via-[#09090B]/10 to-transparent"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(200,184,158,0.08)_0%,transparent_60%)]"
                />

                {/* Minimal editorial caption tag */}
                <div className="pointer-events-none absolute right-5 bottom-5 left-5 flex items-end justify-between">
                  <div>
                    <p className="font-mono-label text-[9px] text-[#C8B89E]">{PROFILE.initials} — Portrait</p>
                    <p className="mt-0.5 font-editorial text-xl italic text-[#F2EFE9]">
                      {PROFILE.name}
                    </p>
                  </div>
                  <span className="h-1.5 w-1.5 rounded-full bg-[#C8B89E]" />
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom hero bar with scroll indicator */}
        <div
          data-hero-fade
          className="mt-14 flex items-end justify-between border-t border-[#F2EFE9]/8 pt-6 md:mt-18"
        >
          <div className="flex items-center gap-6">
            <div>
              <p className="font-mono-label text-[9.5px] text-[#6B6862]">Focus</p>
              <p className="mt-1 text-xs text-[#F2EFE9]/85">Full-Stack Web &amp; UI Engineering</p>
            </div>
            <div className="hidden h-7 w-px bg-[#F2EFE9]/10 sm:block" />
            <div className="hidden sm:block">
              <p className="font-mono-label text-[9.5px] text-[#6B6862]">Stack</p>
              <p className="mt-1 text-xs text-[#F2EFE9]/85">React · Node.js · Laravel · SQL</p>
            </div>
          </div>

          <a
            href="#about"
            onClick={(e) => {
              e.preventDefault()
              onNavigate('#about')
            }}
            className="group flex items-center gap-3 text-[#A19E97] transition-colors hover:text-[#F2EFE9]"
            aria-label="Scroll down to About section"
          >
            <span className="font-mono-label text-[9.5px]">Scroll</span>
            <span className="relative block h-10 w-px overflow-hidden bg-[#F2EFE9]/15">
              <span className="scroll-line-anim absolute top-0 left-0 h-5 w-full bg-[#C8B89E]" />
            </span>
          </a>
        </div>
      </div>
    </section>
  )
}
