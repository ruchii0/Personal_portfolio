import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { CERTIFICATIONS, EDUCATION } from '../data/portfolio'
import { prefersReducedMotion } from '../lib/motion'

gsap.registerPlugin(ScrollTrigger)

export function Education() {
  const sectionRef = useRef<HTMLElement>(null)

  useEffect(() => {
    const section = sectionRef.current
    if (!section || prefersReducedMotion()) return

    const ctx = gsap.context(() => {
      gsap.from('[data-edu-card]', {
        y: 26,
        opacity: 0,
        duration: 0.85,
        stagger: 0.1,
        ease: 'expo.out',
        scrollTrigger: {
          trigger: section,
          start: 'top 78%',
          once: true,
        },
      })
    }, section)

    return () => ctx.revert()
  }, [])

  return (
    <section
      id="education"
      ref={sectionRef}
      className="relative w-full border-t border-[#F2EFE9]/8 py-28 md:py-36 lg:py-44"
    >
      <div className="mx-auto max-w-[1400px] px-6 md:px-10 lg:px-14">
        <div className="mb-14 flex flex-col justify-between gap-5 md:mb-18 md:flex-row md:items-end">
          <div>
            <p className="font-mono-label text-[10.5px] text-[#C8B89E]">
              05 — Education &amp; Learning
            </p>
            <h2 className="mt-4 text-[clamp(2.1rem,4.2vw,3.5rem)] leading-[1.06] font-medium tracking-[-0.03em] text-[#F2EFE9]">
              Foundations &amp;{' '}
              <span className="font-editorial font-normal italic text-[#C8B89E]">
                continuous growth
              </span>
            </h2>
          </div>
          <p className="max-w-sm text-xs leading-relaxed text-[#6B6862]">
            {' '}
            <code className="rounded bg-[#F2EFE9]/6 px-1.5 py-0.5 font-mono text-[10.5px] text-[#A19E97]">
              src/data/portfolio.ts
            </code>{' '}
            with your verified academic records.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-10 lg:grid-cols-2 lg:gap-14">
          <div>
            <p className="font-mono-label mb-5 border-b border-[#F2EFE9]/10 pb-3 text-[10px] text-[#A19E97]">
              Academic Background
            </p>
            <div className="space-y-4">
              {EDUCATION.map((item) => (
                <article
                  key={item.id}
                  data-edu-card
                  className="surface-card rounded-2xl p-6 sm:p-7"
                >
                  <div className="flex flex-wrap items-start justify-between gap-2">
                    <h3 className="text-lg font-medium text-[#F2EFE9]">{item.title}</h3>
                    <span className="font-mono text-[10.5px] text-[#C8B89E]">{item.period}</span>
                  </div>
                  <p className="mt-1.5 text-sm text-[#A19E97]">{item.institution}</p>
                  <p className="mt-4 text-xs leading-relaxed text-[#6B6862]">{item.detail}</p>
                </article>
              ))}
            </div>
          </div>

          <div>
            <p className="font-mono-label mb-5 border-b border-[#F2EFE9]/10 pb-3 text-[10px] text-[#A19E97]">
              Certifications &amp; Learning
            </p>
            <div className="space-y-4">
              {CERTIFICATIONS.map((item) => (
                <article
                  key={item.id}
                  data-edu-card
                  className="surface-card rounded-2xl p-6 sm:p-7"
                >
                  <div className="flex flex-wrap items-start justify-between gap-2">
                    <h3 className="text-lg font-medium text-[#F2EFE9]">{item.title}</h3>
                    <span className="font-mono text-[10.5px] text-[#C8B89E]">{item.period}</span>
                  </div>
                  <p className="mt-1.5 text-sm text-[#A19E97]">{item.institution}</p>
                  <p className="mt-4 text-xs leading-relaxed text-[#6B6862]">{item.detail}</p>
                  {item.isPlaceholder ? (
                    <span className="font-mono-label mt-4 inline-block rounded-full border border-[#F2EFE9]/10 px-2.5 py-1 text-[8.5px] text-[#A19E97]">
                      Editable placeholder
                    </span>
                  ) : null}
                </article>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
