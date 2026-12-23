import { useEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { AnimatePresence, motion, MotionConfig } from 'motion/react'
import { ArrowLeft, ArrowRight, ArrowUpRight, X } from 'lucide-react'
import { PROJECTS, type ProjectItem } from '../data/portfolio'
import { GithubIcon } from './Icons'
import { ProjectPreview } from './ProjectPreview'
import { SplitText } from './SplitText'
import { prefersReducedMotion } from '../lib/motion'

gsap.registerPlugin(ScrollTrigger)

interface FeaturedProjectsProps {
  projects?: ProjectItem[]
  viewAllHref?: string
  id?: string
}

const SPRING_SOFT = { type: 'spring' as const, stiffness: 260, damping: 26, mass: 0.9 }
const SPRING_SNAPPY = { type: 'spring' as const, stiffness: 360, damping: 28 }

/**
 * Reusable Stacked Project Showcase.
 *
 * Transform separation contract:
 * - GSAP + ScrollTrigger exclusively owns OUTER card wrapper transforms (yPercent, y, scale, rotation, opacity)
 *   and section pinning on desktop.
 * - Motion for React exclusively owns INNER element springs (hover image zoom, button/arrow interactions,
 *   modal entrance/exit, staggered content reveals).
 */
export function FeaturedProjects({
  projects = PROJECTS,
  viewAllHref = '/work',
  id = 'work',
}: FeaturedProjectsProps) {
  const sectionRef = useRef<HTMLElement>(null)
  const pinStageRef = useRef<HTMLDivElement>(null)
  const progressBarRef = useRef<HTMLDivElement>(null)
  const cardRefs = useRef<(HTMLDivElement | null)[]>([])

  const [activeIndex, setActiveIndex] = useState(0)
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null)
  const [galleryIndex, setGalleryIndex] = useState(0)
  const total = projects.length

  const openProjectModal = (project: ProjectItem) => {
    setGalleryIndex(0)
    setSelectedProject(project)
  }

  useEffect(() => {
    const section = sectionRef.current
    const stage = pinStageRef.current
    if (!section || !stage || total < 2 || prefersReducedMotion()) return

    const mm = gsap.matchMedia()

    mm.add('(min-width: 1024px)', () => {
      const cards = cardRefs.current.filter((el): el is HTMLDivElement => el !== null)
      if (cards.length < 2) return

      // Initial resting positions: card 0 centered, subsequent cards queued below
      cards.forEach((card, idx) => {
        gsap.set(card, {
          zIndex: idx + 1,
          yPercent: idx === 0 ? 0 : 112,
          y: 0,
          scale: 1,
          rotation: idx === 0 ? 0 : idx % 2 === 1 ? 2.4 : -2.2,
          opacity: idx === 0 ? 1 : 0.92,
          transformOrigin: 'center center',
          force3D: true,
        })
      })

      const stepDistance = () => Math.max(window.innerHeight * 0.88, 620)

      const tl = gsap.timeline({
        defaults: { ease: 'power3.inOut' },
        scrollTrigger: {
          trigger: stage,
          start: 'top top',
          end: () => `+=${(cards.length - 1) * stepDistance()}`,
          pin: true,
          scrub: 0.65,
          anticipatePin: 1,
          invalidateOnRefresh: true,
          onUpdate: (self) => {
            if (progressBarRef.current) {
              gsap.set(progressBarRef.current, { scaleX: self.progress })
            }
            const nextIdx = Math.min(
              cards.length - 1,
              Math.max(0, Math.round(self.progress * (cards.length - 1)))
            )
            setActiveIndex((prev) => (prev === nextIdx ? prev : nextIdx))
          },
        },
      })

      // Sequentially stack each incoming card over receding previous cards
      for (let i = 1; i < cards.length; i += 1) {
        const incoming = cards[i]
        const label = `stack-${i}`
        tl.addLabel(label)

        // Incoming card rises deliberately into center frame
        tl.to(
          incoming,
          {
            yPercent: 0,
            rotation: 0,
            opacity: 1,
            duration: 1,
          },
          label
        )

        // All previous cards recede into a stacked deck
        for (let j = 0; j < i; j += 1) {
          const depth = i - j
          const targetScale = Math.max(0.84, 1 - depth * 0.065)
          const targetY = -depth * 26
          const targetRotation = depth % 2 === 1 ? -1.4 : 1.2
          const targetOpacity = Math.max(0.32, 1 - depth * 0.34)

          tl.to(
            cards[j],
            {
              scale: targetScale,
              y: targetY,
              rotation: targetRotation,
              opacity: targetOpacity,
              duration: 1,
            },
            label
          )
        }
      }
    })

    // Subtle header split entrance on all viewports
    const ctx = gsap.context(() => {
      gsap.from('[data-split="featured-heading"]', {
        yPercent: 108,
        opacity: 0,
        duration: 1.0,
        stagger: 0.055,
        ease: 'expo.out',
        scrollTrigger: {
          trigger: section,
          start: 'top 80%',
          once: true,
        },
      })
    }, section)

    return () => {
      ctx.revert()
      mm.revert()
    }
  }, [total])

  // Track active card cleanly when stacked vertically on tablet/mobile
  useEffect(() => {
    if (window.innerWidth >= 1024) return
    const observers: IntersectionObserver[] = []

    cardRefs.current.forEach((el, idx) => {
      if (!el) return
      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) setActiveIndex(idx)
          })
        },
        { rootMargin: '-32% 0px -38% 0px', threshold: 0.1 }
      )
      observer.observe(el)
      observers.push(observer)
    })

    return () => observers.forEach((o) => o.disconnect())
  }, [total])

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

  const formattedActive = String(activeIndex + 1).padStart(2, '0')
  const formattedTotal = String(total).padStart(2, '0')

  return (
    <MotionConfig reducedMotion="user">
      <section
        id={id}
        ref={sectionRef}
        aria-label="Featured Projects Showcase"
        className="relative w-full border-t border-[#F2EFE9]/8 bg-[#09090B]"
      >
        {/* Pinned Desktop Stage (natural flow on mobile/tablet) */}
        <div
          ref={pinStageRef}
          className="relative mx-auto flex w-full max-w-[1400px] flex-col justify-center px-6 py-24 md:px-10 md:py-28 lg:min-h-screen lg:px-14 lg:py-16"
        >
          {/* Header & animated progress indicator */}
          <div className="mb-10 flex flex-col justify-between gap-6 border-b border-[#F2EFE9]/10 pb-6 md:mb-12 lg:mb-8 lg:flex-row lg:items-end">
            <div>
              <p className="font-mono-label text-[10.5px] text-[#C8B89E]">
                03 — Featured Showcase
              </p>
              <h2 className="mt-3 text-[clamp(2.2rem,4.6vw,4.1rem)] leading-[1.02] font-medium tracking-[-0.03em] text-[#F2EFE9]">
                <SplitText text="Selected" as="span" dataSplitAttr="featured-heading" />{' '}
                <SplitText
                  text="projects"
                  as="span"
                  className="font-editorial font-normal italic text-[#C8B89E]"
                  dataSplitAttr="featured-heading"
                />
              </h2>
            </div>

            {/* Live animated project number + progress rail */}
            <div className="flex items-center gap-5">
              <div className="flex items-baseline gap-1.5 font-mono" aria-live="polite">
                <AnimatePresence mode="wait">
                  <motion.span
                    key={formattedActive}
                    initial={{ y: 12, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    exit={{ y: -12, opacity: 0 }}
                    transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
                    className="inline-block text-2xl font-medium text-[#F2EFE9]"
                  >
                    {formattedActive}
                  </motion.span>
                </AnimatePresence>
                <span className="text-xs text-[#6B6862]">/ {formattedTotal}</span>
              </div>

              <div
                aria-hidden="true"
                className="relative h-[2px] w-28 overflow-hidden rounded-full bg-[#F2EFE9]/12 sm:w-36"
              >
                <div
                  ref={progressBarRef}
                  className="h-full origin-left bg-[#C8B89E]"
                  style={{ transform: 'scaleX(0.08)' }}
                />
              </div>
            </div>
          </div>

          {/* Stacked Card Deck */}
          <div className="relative flex flex-col gap-10 lg:block lg:h-[min(64vh,560px)]">
            {projects.map((project, idx) => (
              <div
                key={project.id}
                ref={(el) => {
                  cardRefs.current[idx] = el
                }}
                data-stack-card
                className="w-full will-change-transform lg:absolute lg:inset-0"
              >
                {/* Inner card layer owned by Motion for React (spring hover/tap only) */}
                <motion.article
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ ...SPRING_SOFT, delay: 0.05 }}
                  className="grid h-full w-full grid-cols-1 overflow-hidden rounded-3xl border border-[#F2EFE9]/14 bg-[#111114] shadow-[0_32px_90px_rgba(0,0,0,0.65)] lg:grid-cols-12"
                >
                  {/* Large Screenshot / Visual Preview */}
                  <div
                    role="button"
                    tabIndex={0}
                    data-cursor="INSPECT"
                    onClick={() => openProjectModal(project)}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault()
                        openProjectModal(project)
                      }
                    }}
                    aria-label={`Open ${project.title} overview`}
                    className="group relative aspect-[16/11] w-full overflow-hidden border-b border-[#F2EFE9]/10 bg-[#0D0D10] lg:col-span-7 lg:aspect-auto lg:h-full lg:border-r lg:border-b-0"
                  >
                    <motion.div
                      whileHover={{ scale: 1.035 }}
                      transition={SPRING_SOFT}
                      className="h-full w-full"
                    >
                      {project.screenshot ? (
                        <img
                          src={project.screenshot}
                          alt={project.screenshotAlt ?? `${project.title} project screenshot`}
                          loading={idx === 0 ? 'eager' : 'lazy'}
                          decoding="async"
                          className="h-full w-full object-cover object-top"
                        />
                      ) : (
                        <ProjectPreview type={project.previewType} />
                      )}
                    </motion.div>

                    {/* Subtle corner index badge */}
                    <span className="pointer-events-none absolute top-4 left-4 rounded-full border border-[#F2EFE9]/15 bg-[#09090B]/75 px-3 py-1 font-mono-label text-[9.5px] text-[#C8B89E] backdrop-blur-sm">
                      {project.index} / {project.category}
                    </span>

                    {project.gallery && project.gallery.length > 1 ? (
                      <span className="pointer-events-none absolute right-4 bottom-4 rounded-full border border-[#F2EFE9]/15 bg-[#09090B]/78 px-3 py-1 font-mono-label text-[9px] text-[#F2EFE9] backdrop-blur-sm">
                        {project.gallery.length} screens
                      </span>
                    ) : null}
                  </div>

                  {/* Editorial Project Details */}
                  <div className="flex flex-col justify-between p-6 sm:p-8 lg:col-span-5 lg:p-10">
                    <div>
                      <div className="flex items-center justify-between">
                        <span className="font-mono-label text-[10px] text-[#C8B89E]">
                          Project {project.index}
                        </span>
                        <span className="font-mono-label text-[9.5px] text-[#6B6862]">
                          {project.year}
                        </span>
                      </div>

                      <h3 className="mt-4 text-2xl font-medium tracking-[-0.025em] text-[#F2EFE9] sm:text-3xl xl:text-4xl">
                        {project.title}
                      </h3>

                      <p className="mt-4 text-sm leading-relaxed text-[#A19E97] sm:text-[15px]">
                        {project.description}
                      </p>

                      <div className="mt-6 border-t border-[#F2EFE9]/8 pt-4">
                        <p className="font-mono-label text-[9px] text-[#6B6862]">
                          My Contribution
                        </p>
                        <p className="mt-2 text-xs leading-relaxed text-[#F2EFE9]/82 sm:text-[13px]">
                          {project.contribution}
                        </p>
                      </div>

                      <div className="mt-5 flex flex-wrap gap-1.5">
                        {project.technologies.map((tech) => (
                          <span
                            key={tech}
                            className="rounded-full border border-[#F2EFE9]/12 bg-[#16161A] px-2.5 py-1 font-mono text-[10px] text-[#F2EFE9]/85"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                    </div>

                    <div className="mt-7 flex flex-wrap items-center gap-3 border-t border-[#F2EFE9]/8 pt-5">
                      {project.liveUrl ? (
                        <motion.a
                          href={project.liveUrl}
                          target="_blank"
                          rel="noreferrer"
                          whileHover={{ y: -2 }}
                          whileTap={{ scale: 0.97 }}
                          transition={SPRING_SNAPPY}
                          className="group inline-flex items-center gap-1.5 rounded-full bg-[#F2EFE9] px-5 py-2.5 text-xs font-medium text-[#09090B] transition-colors hover:bg-[#C8B89E]"
                        >
                          View Live
                          <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                        </motion.a>
                      ) : null}

                      <motion.button
                        type="button"
                        onClick={() => openProjectModal(project)}
                        whileHover={{ y: -2 }}
                        whileTap={{ scale: 0.97 }}
                        transition={SPRING_SNAPPY}
                        className="rounded-full border border-[#F2EFE9]/18 px-5 py-2.5 text-xs font-medium text-[#F2EFE9] transition-colors hover:border-[#C8B89E] hover:text-[#C8B89E]"
                      >
                        Details
                      </motion.button>

                      {project.githubUrl ? (
                        <a
                          href={project.githubUrl}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex items-center gap-1.5 rounded-full border border-[#F2EFE9]/14 px-3.5 py-2.5 text-xs text-[#A19E97] transition-colors hover:border-[#F2EFE9]/35 hover:text-[#F2EFE9]"
                        >
                          <GithubIcon className="h-3.5 w-3.5" />
                          Code
                        </a>
                      ) : null}
                    </div>
                  </div>
                </motion.article>
              </div>
            ))}
          </div>

          {/* Subtle desktop step dot navigation */}
          <div className="mt-8 hidden items-center justify-between lg:flex">
            <p className="font-mono-label text-[9.5px] text-[#6B6862]">
              Scroll to cycle through the deck
            </p>
            <div className="flex items-center gap-2">
              {projects.map((p, idx) => (
                <span
                  key={p.id}
                  aria-hidden="true"
                  className={`h-1 rounded-full transition-all duration-500 ${
                    idx === activeIndex ? 'w-9 bg-[#C8B89E]' : 'w-3 bg-[#F2EFE9]/18'
                  }`}
                />
              ))}
            </div>
          </div>
        </div>

        {/* Animated View All Projects CTA linking to /work */}
        <div className="mx-auto flex max-w-[1400px] flex-col items-start justify-between gap-6 border-t border-[#F2EFE9]/8 px-6 py-14 sm:flex-row sm:items-center md:px-10 lg:px-14">
          <div>
            <p className="font-mono-label text-[10px] text-[#6B6862]">Complete Archive</p>
            <p className="mt-1.5 font-editorial text-2xl italic text-[#F2EFE9] sm:text-3xl">
              Explore every build and case overview.
            </p>
          </div>

          <motion.a
            href={viewAllHref}
            data-cursor="ALL"
            whileHover={{ scale: 1.03, y: -2 }}
            whileTap={{ scale: 0.97 }}
            transition={SPRING_SNAPPY}
            className="group inline-flex items-center gap-2.5 rounded-full border border-[#C8B89E]/45 bg-[#C8B89E]/10 px-7 py-3.5 text-sm font-medium text-[#F2EFE9] transition-colors duration-300 hover:bg-[#C8B89E] hover:text-[#09090B]"
          >
            View All Projects
            <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
          </motion.a>
        </div>

        {/* Accessible Case Overview Modal */}
        <AnimatePresence>
          {selectedProject ? (
            <motion.div
              key="project-modal-backdrop"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.25 }}
              role="dialog"
              aria-modal="true"
              aria-labelledby="featured-modal-title"
              onClick={() => setSelectedProject(null)}
              className="fixed inset-0 z-[80] flex items-center justify-center bg-[#09090B]/85 p-4 backdrop-blur-md sm:p-6"
            >
              <motion.div
                key="project-modal-panel"
                initial={{ opacity: 0, scale: 0.95, y: 20 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.96, y: 12 }}
                transition={SPRING_SOFT}
                onClick={(e) => e.stopPropagation()}
                className="relative max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-2xl border border-[#F2EFE9]/15 bg-[#101013] shadow-2xl"
              >
                <button
                  type="button"
                  onClick={() => setSelectedProject(null)}
                  aria-label="Close project details"
                  className="absolute top-4 right-4 z-20 flex h-9 w-9 items-center justify-center rounded-full border border-[#F2EFE9]/18 bg-[#09090B]/80 text-[#F2EFE9] transition-colors hover:border-[#C8B89E] hover:text-[#C8B89E]"
                >
                  <X className="h-4 w-4" />
                </button>

                <div className="relative h-64 w-full overflow-hidden bg-[#0D0D10] sm:h-80">
                  {selectedProject.gallery && selectedProject.gallery.length > 0 ? (
                    <>
                      <AnimatePresence mode="wait">
                        <motion.img
                          key={selectedProject.gallery[galleryIndex]?.src ?? galleryIndex}
                          src={selectedProject.gallery[galleryIndex]?.src}
                          alt={selectedProject.gallery[galleryIndex]?.alt}
                          initial={{ opacity: 0, scale: 1.02 }}
                          animate={{ opacity: 1, scale: 1 }}
                          exit={{ opacity: 0 }}
                          transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
                          className="h-full w-full object-cover object-top"
                        />
                      </AnimatePresence>

                      {selectedProject.gallery.length > 1 ? (
                        <div className="absolute right-4 bottom-4 left-4 flex items-center justify-between">
                          <div className="flex items-center gap-1.5 rounded-full border border-[#F2EFE9]/15 bg-[#09090B]/80 px-2.5 py-1.5 backdrop-blur-sm">
                            {selectedProject.gallery.map((shot, sIdx) => (
                              <button
                                key={shot.src}
                                type="button"
                                aria-label={`Show screenshot ${sIdx + 1}`}
                                onClick={() => setGalleryIndex(sIdx)}
                                className={`h-1.5 rounded-full transition-all duration-300 ${
                                  sIdx === galleryIndex
                                    ? 'w-5 bg-[#C8B89E]'
                                    : 'w-1.5 bg-[#F2EFE9]/35 hover:bg-[#F2EFE9]/65'
                                }`}
                              />
                            ))}
                          </div>

                          <div className="flex items-center gap-2">
                            <button
                              type="button"
                              aria-label="Previous screenshot"
                              onClick={() =>
                                setGalleryIndex(
                                  (prev) =>
                                    (prev - 1 + (selectedProject.gallery?.length ?? 1)) %
                                    (selectedProject.gallery?.length ?? 1)
                                )
                              }
                              className="flex h-8 w-8 items-center justify-center rounded-full border border-[#F2EFE9]/20 bg-[#09090B]/80 text-[#F2EFE9] backdrop-blur-sm transition-colors hover:border-[#C8B89E] hover:text-[#C8B89E]"
                            >
                              <ArrowLeft className="h-3.5 w-3.5" />
                            </button>
                            <button
                              type="button"
                              aria-label="Next screenshot"
                              onClick={() =>
                                setGalleryIndex(
                                  (prev) => (prev + 1) % (selectedProject.gallery?.length ?? 1)
                                )
                              }
                              className="flex h-8 w-8 items-center justify-center rounded-full border border-[#F2EFE9]/20 bg-[#09090B]/80 text-[#F2EFE9] backdrop-blur-sm transition-colors hover:border-[#C8B89E] hover:text-[#C8B89E]"
                            >
                              <ArrowRight className="h-3.5 w-3.5" />
                            </button>
                          </div>
                        </div>
                      ) : null}
                    </>
                  ) : selectedProject.screenshot ? (
                    <img
                      src={selectedProject.screenshot}
                      alt={
                        selectedProject.screenshotAlt ??
                        `${selectedProject.title} project screenshot`
                      }
                      className="h-full w-full object-cover object-top"
                    />
                  ) : (
                    <ProjectPreview type={selectedProject.previewType} compact />
                  )}
                </div>

                <div className="p-6 sm:p-9">
                  <span className="font-mono-label text-[10px] text-[#C8B89E]">
                    {selectedProject.index} / {selectedProject.category}
                  </span>

                  <h3
                    id="featured-modal-title"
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
                      <p className="font-mono-label text-[9.5px] text-[#6B6862]">
                        Implemented Features
                      </p>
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
              </motion.div>
            </motion.div>
          ) : null}
        </AnimatePresence>
      </section>
    </MotionConfig>
  )
}
