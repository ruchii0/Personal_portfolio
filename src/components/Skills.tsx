import { useEffect, useRef, useState, type KeyboardEvent } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { AnimatePresence, motion, MotionConfig } from 'motion/react'
import {
  ArrowUpRight,
  Braces,
  CloudUpload,
  Code2,
  Cpu,
  Database,
  FileCode2,
  GitBranch,
  Globe,
  Layers,
  Palette,
  Server,
  Terminal,
  Wrench,
  type LucideIcon,
} from 'lucide-react'
import { SKILL_CATEGORIES } from '../data/portfolio'
import { GithubIcon } from './Icons'
import { SplitText } from './SplitText'
import { prefersReducedMotion } from '../lib/motion'

gsap.registerPlugin(ScrollTrigger)

const SPRING_PANEL = { type: 'spring' as const, stiffness: 280, damping: 28, mass: 0.9 }
const SPRING_TAG = { type: 'spring' as const, stiffness: 360, damping: 24 }

function getTechIcon(skill: string): LucideIcon | null {
  const key = skill.toLowerCase()
  if (key === 'html') return FileCode2
  if (key === 'css') return Palette
  if (key === 'javascript') return Braces
  if (key === 'react') return Layers
  if (key === 'php' || key === 'laravel') return Code2
  if (key === 'node.js' || key === 'express.js') return Server
  if (key === 'mysql' || key === 'mongodb' || key === 'postgresql') return Database
  if (key === 'java' || key === 'python' || key === 'c++') return Cpu
  if (key === 'git') return GitBranch
  if (key === 'vs code') return Terminal
  if (key === 'api integration') return Globe
  if (key === 'vercel') return CloudUpload
  return Wrench
}

/**
 * Upgraded Technical Expertise section.
 *
 * Transform separation contract:
 * - GSAP + ScrollTrigger owns scroll-triggered heading reveal, nav entrance, and section progress bar.
 * - Motion for React owns active tab indicator (layoutId), panel transitions (AnimatePresence),
 *   staggered technology tag reveals, and hover micro-interactions.
 */
export function Skills() {
  const sectionRef = useRef<HTMLElement>(null)
  const progressRef = useRef<HTMLDivElement>(null)
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([])
  const [activeId, setActiveId] = useState(SKILL_CATEGORIES[0].id)

  const activeIndex = SKILL_CATEGORIES.findIndex((cat) => cat.id === activeId)
  const activeCategory = SKILL_CATEGORIES[activeIndex] ?? SKILL_CATEGORIES[0]

  useEffect(() => {
    const section = sectionRef.current
    if (!section || prefersReducedMotion()) return

    const ctx = gsap.context(() => {
      gsap.from('[data-split="skills-title"]', {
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

      gsap.from('[data-skill-nav-item]', {
        y: 18,
        opacity: 0,
        duration: 0.75,
        stagger: 0.06,
        ease: 'expo.out',
        scrollTrigger: {
          trigger: '[data-skill-nav]',
          start: 'top 85%',
          once: true,
        },
      })

      // Subtle section scroll-progress bar
      if (progressRef.current) {
        gsap.fromTo(
          progressRef.current,
          { scaleX: 0 },
          {
            scaleX: 1,
            ease: 'none',
            scrollTrigger: {
              trigger: section,
              start: 'top 75%',
              end: 'bottom 45%',
              scrub: 0.4,
            },
          }
        )
      }
    }, section)

    return () => ctx.revert()
  }, [])

  const handleKeyDown = (e: KeyboardEvent<HTMLButtonElement>, idx: number) => {
    const total = SKILL_CATEGORIES.length
    let nextIdx = -1

    if (e.key === 'ArrowDown' || e.key === 'ArrowRight') {
      nextIdx = (idx + 1) % total
    } else if (e.key === 'ArrowUp' || e.key === 'ArrowLeft') {
      nextIdx = (idx - 1 + total) % total
    } else if (e.key === 'Home') {
      nextIdx = 0
    } else if (e.key === 'End') {
      nextIdx = total - 1
    }

    if (nextIdx !== -1) {
      e.preventDefault()
      const next = SKILL_CATEGORIES[nextIdx]
      setActiveId(next.id)
      tabRefs.current[nextIdx]?.focus()
    }
  }

  return (
    <MotionConfig reducedMotion="user">
      <section
        id="skills"
        ref={sectionRef}
        aria-label="Technical Expertise"
        className="relative w-full border-t border-[#F2EFE9]/8 bg-[#0B0B0E] py-24 md:py-32 lg:py-40"
      >
        <div className="mx-auto max-w-[1400px] px-6 md:px-10 lg:px-14">
          {/* Subtle section scroll-progress hairline */}
          <div
            aria-hidden="true"
            className="mb-12 h-px w-full overflow-hidden bg-[#F2EFE9]/8 md:mb-14"
          >
            <div
              ref={progressRef}
              className="h-full origin-left bg-[#C8B89E]/75"
              style={{ transform: 'scaleX(0)' }}
            />
          </div>

          <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-12 lg:gap-14 xl:gap-16">
            {/* LEFT COLUMN: Editorial heading, intro & interactive discipline navigation */}
            <div className="lg:col-span-5">
              <p className="font-mono-label text-[10.5px] text-[#C8B89E]">
                02 — Technical Expertise
              </p>

              <h2 className="mt-4 text-[clamp(2.2rem,4.2vw,3.65rem)] leading-[1.03] font-medium tracking-[-0.03em] text-[#F2EFE9]">
                <SplitText text="Capabilities &" as="span" dataSplitAttr="skills-title" />{' '}
                <span className="block sm:inline">
                  <SplitText
                    text="core stack"
                    as="span"
                    className="font-editorial font-normal italic text-[#C8B89E]"
                    dataSplitAttr="skills-title"
                  />
                </span>
              </h2>

              <p className="mt-5 max-w-md text-sm leading-relaxed text-[#A19E97]">
                Organized by engineering discipline rather than arbitrary percentages. Select a
                category to inspect technologies, focus areas, and related project work.
              </p>

              {/* Desktop / Tablet Vertical Discipline Tabs (compact horizontal scroll on mobile) */}
              <div
                data-skill-nav
                role="tablist"
                aria-label="Technical expertise disciplines"
                className="mt-9 flex gap-2 overflow-x-auto pb-2 sm:flex-col sm:gap-0 sm:overflow-visible sm:divide-y sm:divide-[#F2EFE9]/10 sm:border-y sm:border-[#F2EFE9]/10 sm:pb-0"
              >
                {SKILL_CATEGORIES.map((category, idx) => {
                  const isActive = category.id === activeId
                  return (
                    <button
                      key={category.id}
                      ref={(el) => {
                        tabRefs.current[idx] = el
                      }}
                      id={`skill-tab-${category.id}`}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      aria-controls={`skill-panel-${category.id}`}
                      tabIndex={isActive ? 0 : -1}
                      data-skill-nav-item
                      onClick={() => setActiveId(category.id)}
                      onKeyDown={(e) => handleKeyDown(e, idx)}
                      className={`group relative shrink-0 rounded-full border px-4 py-2.5 text-left transition-colors duration-300 sm:flex sm:w-full sm:items-center sm:justify-between sm:rounded-none sm:border-0 sm:px-3 sm:py-5 ${
                        isActive
                          ? 'border-[#C8B89E]/50 bg-[#C8B89E]/10 text-[#F2EFE9] sm:bg-transparent'
                          : 'border-[#F2EFE9]/12 bg-transparent text-[#A19E97] hover:text-[#F2EFE9]'
                      }`}
                    >
                      {/* Animated active background & left champagne bar (desktop/tablet) */}
                      {isActive ? (
                        <motion.span
                          layoutId="active-skill-bg"
                          transition={SPRING_PANEL}
                          aria-hidden="true"
                          className="pointer-events-none absolute inset-0 hidden bg-[#F2EFE9]/[0.035] sm:block"
                        />
                      ) : null}
                      {isActive ? (
                        <motion.span
                          layoutId="active-skill-bar"
                          transition={SPRING_PANEL}
                          aria-hidden="true"
                          className="pointer-events-none absolute top-0 bottom-0 left-0 hidden w-[2px] bg-[#C8B89E] sm:block"
                        />
                      ) : null}

                      <div className="relative z-10 flex items-baseline gap-3 sm:gap-5">
                        <span
                          className={`font-mono-label text-[10px] transition-colors ${
                            isActive ? 'text-[#C8B89E]' : 'text-[#6B6862] group-hover:text-[#A19E97]'
                          }`}
                        >
                          {category.index}
                        </span>
                        <div>
                          <span className="block text-sm font-medium tracking-[-0.01em] whitespace-nowrap sm:text-lg">
                            {category.title}
                          </span>
                          <span className="mt-0.5 hidden font-mono-label text-[9px] text-[#6B6862] sm:block">
                            {category.subtitle}
                          </span>
                        </div>
                      </div>

                      <div className="relative z-10 hidden items-center gap-3 sm:flex">
                        <span className="font-mono text-[10px] text-[#6B6862]">
                          {category.skills.length}
                        </span>
                        <ArrowUpRight
                          className={`h-4 w-4 transition-all duration-300 ${
                            isActive
                              ? 'translate-x-0.5 -translate-y-0.5 text-[#C8B89E] opacity-100'
                              : 'text-[#6B6862] opacity-35 group-hover:opacity-80'
                          }`}
                        />
                      </div>
                    </button>
                  )
                })}
              </div>
            </div>

            {/* RIGHT COLUMN: Large Sticky Interactive Information Panel */}
            <div className="lg:col-span-7">
              <div className="surface-card overflow-hidden rounded-2xl border border-[#F2EFE9]/12 bg-[#0F0F13] p-6 sm:p-9 md:p-11 lg:sticky lg:top-28">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={activeCategory.id}
                    id={`skill-panel-${activeCategory.id}`}
                    role="tabpanel"
                    aria-labelledby={`skill-tab-${activeCategory.id}`}
                    initial={{ opacity: 0, y: 14 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    transition={SPRING_PANEL}
                    className="flex min-h-[380px] flex-col justify-between"
                  >
                    <div>
                      {/* Panel top metadata */}
                      <div className="flex items-center justify-between border-b border-[#F2EFE9]/10 pb-5">
                        <div className="flex items-center gap-3">
                          <span className="font-mono-label text-[10.5px] text-[#C8B89E]">
                            Discipline {activeCategory.index} / 0{SKILL_CATEGORIES.length}
                          </span>
                          <span className="hidden h-px w-6 bg-[#F2EFE9]/15 sm:block" />
                          <span className="font-mono-label hidden text-[9.5px] text-[#6B6862] sm:block">
                            {activeCategory.subtitle}
                          </span>
                        </div>
                        <span className="font-mono-label text-[10px] text-[#6B6862]">
                          {activeCategory.skills.length}{' '}
                          {activeCategory.skills.length === 1 ? 'tech' : 'tools'}
                        </span>
                      </div>

                      {/* Discipline title & description */}
                      <h3 className="mt-7 font-editorial text-4xl italic leading-[1.05] text-[#F2EFE9] sm:text-5xl">
                        {activeCategory.title}
                      </h3>

                      <p className="mt-4 max-w-2xl text-sm leading-relaxed text-[#A19E97] sm:text-[15.5px]">
                        {activeCategory.description}
                      </p>

                      {/* Staggered technology tags with monochrome icons */}
                      <div className="mt-8">
                        <p className="font-mono-label mb-3.5 text-[9.5px] text-[#6B6862]">
                          Core Technologies
                        </p>
                        <div className="flex flex-wrap gap-2.5">
                          {activeCategory.skills.map((skill, idx) => {
                            const isGithub = skill.toLowerCase() === 'github'
                            const Icon = isGithub ? null : getTechIcon(skill)
                            return (
                              <motion.span
                                key={skill}
                                initial={{ opacity: 0, y: 10 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ ...SPRING_TAG, delay: idx * 0.045 }}
                                whileHover={{ y: -2, borderColor: 'rgba(200, 184, 158, 0.55)' }}
                                className="inline-flex items-center gap-2.5 rounded-lg border border-[#F2EFE9]/14 bg-[#15151A] px-4 py-2.5 font-mono text-xs text-[#F2EFE9] transition-colors"
                              >
                                {isGithub ? (
                                  <GithubIcon className="h-3.5 w-3.5 text-[#C8B89E]" />
                                ) : Icon ? (
                                  <Icon className="h-3.5 w-3.5 text-[#C8B89E]" aria-hidden="true" />
                                ) : null}
                                {skill}
                              </motion.span>
                            )
                          })}
                        </div>
                      </div>
                    </div>

                    {/* Practical focus & related projects */}
                    <div className="mt-10 space-y-6 border-t border-[#F2EFE9]/10 pt-6">
                      <div>
                        <p className="font-mono-label text-[9.5px] text-[#6B6862]">
                          Practical Focus
                        </p>
                        <ul className="mt-3.5 grid grid-cols-1 gap-x-6 gap-y-2.5 sm:grid-cols-2">
                          {activeCategory.focusAreas.map((area) => (
                            <li
                              key={area}
                              className="flex items-center gap-2.5 text-sm text-[#F2EFE9]/82"
                            >
                              <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#C8B89E]/85" />
                              <span>{area}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      {activeCategory.relatedProjects &&
                      activeCategory.relatedProjects.length > 0 ? (
                        <div className="flex flex-wrap items-center gap-2.5 border-t border-[#F2EFE9]/8 pt-5">
                          <span className="font-mono-label mr-1 text-[9px] text-[#6B6862]">
                            Applied in
                          </span>
                          {activeCategory.relatedProjects.map((projectName) => (
                            <a
                              key={projectName}
                              href="#work"
                              className="group inline-flex items-center gap-1 rounded-full border border-[#F2EFE9]/12 px-3 py-1 text-[11px] text-[#A19E97] transition-colors hover:border-[#C8B89E]/55 hover:text-[#F2EFE9]"
                            >
                              {projectName}
                              <ArrowUpRight className="h-3 w-3 text-[#C8B89E]/70 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                            </a>
                          ))}
                        </div>
                      ) : null}
                    </div>
                  </motion.div>
                </AnimatePresence>
              </div>
            </div>
          </div>
        </div>
      </section>
    </MotionConfig>
  )
}
