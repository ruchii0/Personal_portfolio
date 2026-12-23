import { useEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { ArrowUpRight, X } from 'lucide-react'
import { PROJECTS, type ProjectItem } from '../data/portfolio'
import { GithubIcon } from './Icons'
import { ProjectPreview } from './ProjectPreview'
import { SplitText } from './SplitText'
import { prefersReducedMotion } from '../lib/motion'

gsap.registerPlugin(ScrollTrigger)

export function Projects() {
  const sectionRef = useRef<HTMLElement>(null)
  const cardRefs = useRef<(HTMLDivElement | null)[]>([])
  const [activeIndex, setActiveIndex] = useState(0)
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null)

  const activeProject = PROJECTS[activeIndex] ?? PROJECTS[0]

  useEffect(() => {
    const observers: IntersectionObserver[] = []

    cardRefs.current.forEach((el, idx) => {
      if (!el) return
      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              setActiveIndex(idx)
            }
          })
        },
        {
          rootMargin: '-38% 0px -42% 0px',
          threshold: 0.1,
        }
      )
      observer.observe(el)
      observers.push(observer)
    })

    return () => {
      observers.forEach((o) => o.disconnect())
    }
  }, [])

  useEffect(() => {
    const section = sectionRef.current
    if (!section || prefersReducedMotion()) return

    const ctx = gsap.context(() => {
      gsap.from('[data-split="work-title"]', {
        yPercent: 105,
        opacity: 0,
        duration: 1.0,
        stagger: 0.06,
        ease: 'expo.out',
        scrollTrigger: {
          trigger: section,
          start: 'top 80%',
          once: true,
        },
      })

      cardRefs.current.forEach((card) => {
        if (!card) return
        const inner = card.querySelector('[data-parallax-frame]')
        if (!inner) return
        gsap.fromTo(
          inner,
          { scale: 1.06, yPercent: -3 },
          {
            scale: 1,
            yPercent: 3,
            ease: 'none',
            scrollTrigger: {
              trigger: card,
              start: 'top bottom',
              end: 'bottom top',
              scrub: 0.5,
            },
          }
        )
      })
    }, section)

    return () => ctx.revert()
  }, [])

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelectedProject(null)
    }
    if (selectedProject) {
      document.body.style.overflow = 'hidden'
      window.addEventListener('keydown', onKeyDown)
    } else {
      document.body.style.overflow = ''
    }
    return () => {
      document.body.style.overflow = ''
      window.removeEventListener('keydown', onKeyDown)
    }
  }, [selectedProject])

  return (
    <section
      id="work"
      ref={sectionRef}
      className="relative w-full border-t border-[#F2EFE9]/8 py-28 md:py-36 lg:py-44"
    >
      <div className="mx-auto max-w-[1400px] px-6 md:px-10 lg:px-14">
        <div className="mb-16 flex flex-col justify-between gap-6 border-b border-[#F2EFE9]/10 pb-10 md:mb-20 md:flex-row md:items-end">
          <div>
            <p className="font-mono-label text-[10.5px] text-[#C8B89E]">03 — Selected Work</p>
            <h2 className="mt-4 text-[clamp(2.4rem,5vw,4.5rem)] leading-[1.02] font-medium tracking-[-0.03em] text-[#F2EFE9]">
              <SplitText text="Featured" as="span" dataSplitAttr="work-title" />{' '}
              <SplitText
                text="projects"
                as="span"
                className="font-editorial font-normal italic text-[#C8B89E]"
                dataSplitAttr="work-title"
              />
            </h2>
          </div>
          <p className="font-mono-label text-[10.5px] text-[#6B6862]">
            0{activeIndex + 1} / 0{PROJECTS.length} — Scroll to explore
          </p>
        </div>

        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="hidden lg:col-span-5 lg:block">
            <div className="sticky top-32 flex min-h-[470px] flex-col justify-between">
              <div key={activeProject.id} className="transition-opacity duration-500">
                <div className="flex items-center gap-4">
                  <span className="font-mono-label text-[11px] text-[#C8B89E]">
                    {activeProject.index} / 0{PROJECTS.length}
                  </span>
                  <span className="h-px w-8 bg-[#F2EFE9]/20" />
                  <span className="font-mono-label text-[10px] text-[#A19E97]">
                    {activeProject.category}
                  </span>
                </div>

                <h3 className="mt-6 text-4xl font-medium tracking-[-0.025em] text-[#F2EFE9] xl:text-5xl">
                  {activeProject.title}
                </h3>

                <p className="mt-5 text-[15px] leading-relaxed text-[#A19E97]">
                  {activeProject.description}
                </p>

                <div className="mt-7 border-t border-[#F2EFE9]/10 pt-5">
                  <p className="font-mono-label text-[9.5px] text-[#6B6862]">My Contribution</p>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#F2EFE9]/82">
                    {activeProject.contribution}
                  </p>
                </div>

                <div className="mt-6 flex flex-wrap gap-2">
                  {activeProject.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-full border border-[#F2EFE9]/12 bg-[#141418] px-3 py-1 font-mono text-[10.5px] text-[#F2EFE9]/85"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              <div className="mt-10 flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={() => setSelectedProject(activeProject)}
                  className="inline-flex items-center gap-2 rounded-full border border-[#F2EFE9]/20 px-5 py-2.5 text-xs font-medium text-[#F2EFE9] transition-colors duration-300 hover:border-[#C8B89E] hover:text-[#C8B89E]"
                >
                  Case Overview
                </button>

                {activeProject.liveUrl ? (
                  <a
                    href={activeProject.liveUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 rounded-full bg-[#F2EFE9] px-5 py-2.5 text-xs font-medium text-[#09090B] transition-colors duration-300 hover:bg-[#C8B89E]"
                  >
                    View Live
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                ) : null}

                {activeProject.githubUrl ? (
                  <a
                    href={activeProject.githubUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-full border border-[#F2EFE9]/15 px-4 py-2.5 text-xs text-[#A19E97] transition-colors hover:border-[#F2EFE9]/40 hover:text-[#F2EFE9]"
                  >
                    <GithubIcon className="h-3.5 w-3.5" />
                    Code
                  </a>
                ) : null}
              </div>

              <div className="mt-10 flex items-center gap-2">
                {PROJECTS.map((project, idx) => (
                  <button
                    key={project.id}
                    type="button"
                    aria-label={`Jump to project ${project.title}`}
                    onClick={() =>
                      cardRefs.current[idx]?.scrollIntoView({
                        behavior: 'smooth',
                        block: 'center',
                      })
                    }
                    className={`h-1 rounded-full transition-all duration-500 ${
                      idx === activeIndex
                        ? 'w-10 bg-[#C8B89E]'
                        : 'w-4 bg-[#F2EFE9]/15 hover:bg-[#F2EFE9]/35'
                    }`}
                  />
                ))}
              </div>
            </div>
          </div>

          <div className="space-y-16 lg:col-span-7 lg:space-y-24">
            {PROJECTS.map((project, idx) => (
              <div
                key={project.id}
                ref={(el) => {
                  cardRefs.current[idx] = el
                }}
                className="group"
              >
                <div
                  role="button"
                  tabIndex={0}
                  data-cursor="OPEN"
                  onClick={() => setSelectedProject(project)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault()
                      setSelectedProject(project)
                    }
                  }}
                  aria-label={`Inspect ${project.title} details`}
                  className="relative aspect-[4/3] w-full overflow-hidden rounded-2xl border border-[#F2EFE9]/12 transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:border-[#C8B89E]/45 sm:aspect-[16/11]"
                >
                  <div
                    data-parallax-frame
                    className="h-full w-full transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.025]"
                  >
                    <ProjectPreview type={project.previewType} />
                  </div>
                </div>

                <div className="mt-6 lg:hidden">
                  <div className="flex items-center justify-between">
                    <span className="font-mono-label text-[10px] text-[#C8B89E]">
                      {project.index} · {project.category}
                    </span>
                    <span className="font-mono-label text-[9.5px] text-[#6B6862]">
                      {project.year}
                    </span>
                  </div>
                  <h3 className="mt-2.5 text-2xl font-medium text-[#F2EFE9] sm:text-3xl">
                    {project.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#A19E97]">
                    {project.description}
                  </p>
                  <p className="mt-3 text-xs leading-relaxed text-[#F2EFE9]/75">
                    <span className="font-mono-label mr-2 text-[9px] text-[#C8B89E]">Role</span>
                    {project.contribution}
                  </p>
                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {project.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-full border border-[#F2EFE9]/12 px-2.5 py-1 font-mono text-[10px] text-[#A19E97]"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                  <div className="mt-5 flex flex-wrap gap-3">
                    <button
                      type="button"
                      onClick={() => setSelectedProject(project)}
                      className="rounded-full border border-[#F2EFE9]/20 px-4 py-2 text-xs text-[#F2EFE9]"
                    >
                      Details
                    </button>
                    {project.liveUrl ? (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-1.5 rounded-full bg-[#F2EFE9] px-4 py-2 text-xs font-medium text-[#09090B]"
                      >
                        View Live <ArrowUpRight className="h-3.5 w-3.5" />
                      </a>
                    ) : null}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {selectedProject ? (
        <div
          className="fixed inset-0 z-[80] flex items-center justify-center bg-[#09090B]/85 p-4 backdrop-blur-md sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
          onClick={() => setSelectedProject(null)}
        >
          <div
            className="relative max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-2xl border border-[#F2EFE9]/15 bg-[#101013] shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setSelectedProject(null)}
              aria-label="Close project details"
              className="absolute top-4 right-4 z-20 flex h-9 w-9 items-center justify-center rounded-full border border-[#F2EFE9]/18 bg-[#09090B]/80 text-[#F2EFE9] transition-colors hover:border-[#C8B89E] hover:text-[#C8B89E]"
            >
              <X className="h-4 w-4" />
            </button>

            <div className="h-56 w-full sm:h-64">
              <ProjectPreview type={selectedProject.previewType} compact />
            </div>

            <div className="p-6 sm:p-9">
              <div className="flex flex-wrap items-center gap-3">
                <span className="font-mono-label text-[10px] text-[#C8B89E]">
                  {selectedProject.index} / {selectedProject.category}
                </span>
              </div>

              <h3
                id="project-modal-title"
                className="mt-3 text-3xl font-medium tracking-[-0.02em] text-[#F2EFE9] sm:text-4xl"
              >
                {selectedProject.title}
              </h3>

              <p className="mt-4 text-sm leading-relaxed text-[#A19E97] sm:text-[15px]">
                {selectedProject.description}
              </p>

              <div className="mt-7 grid grid-cols-1 gap-6 border-t border-[#F2EFE9]/10 pt-6 sm:grid-cols-2">
                <div>
                  <p className="font-mono-label text-[9.5px] text-[#6B6862]">Contribution</p>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#F2EFE9]/85">
                    {selectedProject.contribution}
                  </p>
                </div>
                <div>
                  <p className="font-mono-label text-[9.5px] text-[#6B6862]">Implemented Features</p>
                  <ul className="mt-2.5 space-y-2">
                    {selectedProject.highlights.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-2.5 text-sm text-[#F2EFE9]/80"
                      >
                        <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-[#C8B89E]" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="mt-7 flex flex-wrap gap-2">
                {selectedProject.technologies.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-full border border-[#F2EFE9]/12 bg-[#16161B] px-3 py-1 font-mono text-[10.5px] text-[#F2EFE9]/85"
                  >
                    {tech}
                  </span>
                ))}
              </div>

              <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-[#F2EFE9]/10 pt-6">
                {selectedProject.liveUrl ? (
                  <a
                    href={selectedProject.liveUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 rounded-full bg-[#F2EFE9] px-6 py-2.5 text-xs font-medium text-[#09090B] transition-colors hover:bg-[#C8B89E]"
                  >
                    Visit Live Website
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                ) : (
                  <span className="font-mono-label text-[9.5px] text-[#6B6862]">
                    No public live URL listed yet
                  </span>
                )}

                <button
                  type="button"
                  onClick={() => setSelectedProject(null)}
                  className="font-mono-label text-[10px] text-[#A19E97] transition-colors hover:text-[#F2EFE9]"
                >
                  Close
                </button>
              </div>
            </div>
          </div>
        </div>
      ) : null}
    </section>
  )
}
