import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { PROFILE } from '../data/portfolio'
import { prefersReducedMotion } from '../lib/motion'

gsap.registerPlugin(ScrollTrigger)

const PILLARS = [
  {
    index: '01',
    title: 'Full-Stack Thinking',
    body: 'Comfortable moving between responsive UI components, server-side business logic, and structured database schemas.',
  },
  {
    index: '02',
    title: 'Practical Craft',
    body: 'Focused on building digital products that solve real user needs with clarity, maintainable code, and thoughtful flow.',
  },
  {
    index: '03',
    title: 'Continuous Learning',
    body: 'Driven by curiosity across modern web technologies, software fundamentals, and evolving frontend architecture.',
  },
]

export function About() {
  const sectionRef = useRef<HTMLElement>(null)
  const statementWords = PROFILE.aboutStatement.split(' ')

  useEffect(() => {
    const section = sectionRef.current
    if (!section || prefersReducedMotion()) return

    const ctx = gsap.context(() => {
      gsap.fromTo(
        '[data-about-word]',
        { opacity: 0.16 },
        {
          opacity: 1,
          stagger: 0.08,
          ease: 'none',
          scrollTrigger: {
            trigger: '[data-about-statement]',
            start: 'top 80%',
            end: 'bottom 48%',
            scrub: 0.6,
          },
        }
      )

      gsap.from('[data-about-pillar]', {
        y: 28,
        opacity: 0,
        duration: 0.9,
        stagger: 0.12,
        ease: 'expo.out',
        scrollTrigger: {
          trigger: '[data-about-pillars]',
          start: 'top 82%',
          once: true,
        },
      })
    }, section)

    return () => ctx.revert()
  }, [])

  return (
    <section id="about" ref={sectionRef} className="relative w-full py-28 md:py-36 lg:py-44">
      <div className="mx-auto max-w-[1400px] px-6 md:px-10 lg:px-14">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-4">
            <div className="lg:sticky lg:top-32">
              <p className="font-mono-label text-[10.5px] text-[#C8B89E]">01 — About</p>
              <h2 className="mt-4 font-editorial text-4xl italic leading-[1.08] text-[#F2EFE9] sm:text-5xl">
                Engineering with intention.
              </h2>
              <p className="mt-5 max-w-xs text-sm leading-relaxed text-[#A19E97]">
                Grounded in core computer science and modern full-stack development, I care about
                how products work under the hood and how they feel on screen.
              </p>
            </div>
          </div>

          <div className="lg:col-span-8">
            <p
              data-about-statement
              className="text-[clamp(1.65rem,3.1vw,2.65rem)] leading-[1.32] font-normal tracking-[-0.02em] text-[#F2EFE9]"
              aria-label={PROFILE.aboutStatement}
            >
              {statementWords.map((word, idx) => (
                <span
                  key={`${word}-${idx}`}
                  data-about-word
                  aria-hidden="true"
                  className="inline-block"
                >
                  {word}
                  {idx < statementWords.length - 1 ? '\u00A0' : ''}
                </span>
              ))}
            </p>

            <div className="my-14 h-px w-full bg-[#F2EFE9]/10 md:my-18" />

            <div data-about-pillars className="grid grid-cols-1 gap-8 sm:grid-cols-3 md:gap-10">
              {PILLARS.map((pillar) => (
                <article
                  key={pillar.index}
                  data-about-pillar
                  className="group border-t border-[#F2EFE9]/10 pt-5 transition-colors duration-300 hover:border-[#C8B89E]/50"
                >
                  <span className="font-mono-label text-[10px] text-[#C8B89E]">
                    {pillar.index}
                  </span>
                  <h3 className="mt-3 text-base font-medium text-[#F2EFE9]">{pillar.title}</h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#A19E97]">{pillar.body}</p>
                </article>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
