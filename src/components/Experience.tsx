import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { EXPERIENCE } from '../data/portfolio'
import { prefersReducedMotion } from '../lib/motion'

gsap.registerPlugin(ScrollTrigger)

export function Experience() {
  const sectionRef = useRef<HTMLElement>(null)

  useEffect(() => {
    const section = sectionRef.current
    if (!section || prefersReducedMotion()) return

    const ctx = gsap.context(() => {
      gsap.from('[data-exp-line]', {
        scaleX: 0,
        transformOrigin: 'left center',
        duration: 1.0,
        ease: 'expo.out',
        scrollTrigger: {
          trigger: section,
          start: 'top 78%',
          once: true,
        },
      })

      gsap.from('[data-exp-item]', {
        y: 26,
        opacity: 0,
        duration: 0.9,
        stagger: 0.12,
        ease: 'expo.out',
        scrollTrigger: {
          trigger: section,
          start: 'top 76%',
          once: true,
        },
      })
    }, section)

    return () => ctx.revert()
  }, [])

  return (
    <section
      id="experience"
      ref={sectionRef}
      className="relative w-full border-t border-[#F2EFE9]/8 bg-[#0B0B0E] py-28 md:py-36 lg:py-44"
    >
      <div className="mx-auto max-w-[1400px] px-6 md:px-10 lg:px-14">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-4">
            <div className="lg:sticky lg:top-32">
              <p className="font-mono-label text-[10.5px] text-[#C8B89E]">04 — Experience</p>
              <h2 className="mt-4 font-editorial text-4xl italic leading-[1.06] text-[#F2EFE9] sm:text-5xl">
                Hands-on development.
              </h2>
              <p className="mt-5 max-w-xs text-sm leading-relaxed text-[#A19E97]">
                Real-world internship exposure focused on building responsive websites and
                refining frontend implementation.
              </p>
            </div>
          </div>

          <div className="lg:col-span-8">
            <div data-exp-line className="h-px w-full bg-[#F2EFE9]/15" />

            {EXPERIENCE.map((item) => (
              <article
                key={item.id}
                data-exp-item
                className="border-b border-[#F2EFE9]/10 py-10 md:py-12"
              >
                <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-baseline">
                  <div>
                    <h3 className="text-2xl font-medium tracking-[-0.02em] text-[#F2EFE9] sm:text-3xl">
                      {item.role}
                    </h3>
                    <p className="mt-1.5 font-editorial text-xl italic text-[#C8B89E] sm:text-2xl">
                      {item.company}
                    </p>
                  </div>

                  <div className="sm:text-right">
                    <p className="font-mono text-xs text-[#F2EFE9]/85">{item.period}</p>
                    {item.periodEditableNote ? (
                      <span className="font-mono-label mt-1 inline-block text-[9px] text-[#6B6862]">
                        {item.periodEditableNote} · {item.location}
                      </span>
                    ) : null}
                  </div>
                </div>

                <p className="mt-6 max-w-2xl text-sm leading-relaxed text-[#A19E97] sm:text-[15px]">
                  {item.summary}
                </p>

                <ul className="mt-7 grid grid-cols-1 gap-3.5 sm:grid-cols-2">
                  {item.responsibilities.map((resp) => (
                    <li
                      key={resp}
                      className="flex items-start gap-3 text-sm leading-relaxed text-[#F2EFE9]/82"
                    >
                      <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full border border-[#C8B89E]/70" />
                      <span>{resp}</span>
                    </li>
                  ))}
                </ul>

                {/* <div className="mt-8 flex flex-wrap gap-2">
                  {item.stack.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-full border border-[#F2EFE9]/12 bg-[#141418] px-3 py-1 font-mono text-[10.5px] text-[#A19E97]"
                    >
                      {tech}
                    </span>
                  ))}
                </div> */}
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
