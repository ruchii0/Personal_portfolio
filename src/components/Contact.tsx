import { useEffect, useRef, useState, type FormEvent } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { ArrowUpRight, Check, Copy, Mail, Send } from 'lucide-react'
import { PROFILE } from '../data/portfolio'
import { GithubIcon, LinkedinIcon } from './Icons'
import { MagneticButton } from './MagneticButton'
import { SplitText } from './SplitText'
import { prefersReducedMotion } from '../lib/motion'

gsap.registerPlugin(ScrollTrigger)

interface FormValues {
  name: string
  email: string
  message: string
}

interface FormErrors {
  name?: string
  email?: string
  message?: string
}

export function Contact() {
  const sectionRef = useRef<HTMLElement>(null)
  const [values, setValues] = useState<FormValues>({ name: '', email: '', message: '' })
  const [errors, setErrors] = useState<FormErrors>({})
  const [status, setStatus] = useState<'idle' | 'submitting' | 'sent' | 'fallback' | 'error'>('idle')
  const [copied, setCopied] = useState(false)

  useEffect(() => {
    const section = sectionRef.current
    if (!section || prefersReducedMotion()) return

    const ctx = gsap.context(() => {
      gsap.from('[data-split="contact-title"]', {
        yPercent: 108,
        opacity: 0,
        duration: 1.05,
        stagger: 0.05,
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

  const validate = (): FormErrors => {
    const next: FormErrors = {}
    if (!values.name.trim() || values.name.trim().length < 2) {
      next.name = 'Please enter your name.'
    }
    if (!values.email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email.trim())) {
      next.email = 'Please enter a valid email address.'
    }
    if (!values.message.trim() || values.message.trim().length < 10) {
      next.message = 'Please share a brief message (at least 10 characters).'
    }
    return next
  }

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault()
    const nextErrors = validate()
    setErrors(nextErrors)
    if (Object.keys(nextErrors).length > 0) return

    if (PROFILE.contactEndpoint) {
      try {
        setStatus('submitting')
        const res = await fetch(PROFILE.contactEndpoint, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
          body: JSON.stringify(values),
        })
        if (!res.ok) throw new Error('Request failed')
        setStatus('sent')
        setValues({ name: '', email: '', message: '' })
      } catch {
        setStatus('error')
      }
      return
    }

    setStatus('fallback')
  }

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email)
      setCopied(true)
      setTimeout(() => setCopied(false), 2200)
    } catch {
      // Clipboard may be restricted in some browsers
    }
  }

  const mailtoHref = `mailto:${PROFILE.email}?subject=${encodeURIComponent(
    `Portfolio inquiry from ${values.name || 'a visitor'}`
  )}&body=${encodeURIComponent(values.message)}`

  return (
    <section
      id="contact"
      ref={sectionRef}
      className="relative w-full overflow-x-clip border-t border-[#F2EFE9]/10 bg-[#0B0B0E] py-28 md:py-36 lg:py-44"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-[-10%] bottom-[-20%] h-[520px] w-[520px] rounded-full bg-[radial-gradient(circle,rgba(200,184,158,0.08)_0%,transparent_70%)]"
      />

      <div className="relative z-10 mx-auto max-w-[1400px] px-6 md:px-10 lg:px-14">
        <p className="font-mono-label text-[10.5px] text-[#C8B89E]">06 — Contact</p>

        <h2 className="mt-5 max-w-4xl text-[clamp(2.5rem,5.8vw,5.25rem)] leading-[1.0] font-medium tracking-[-0.035em] text-[#F2EFE9]">
          <SplitText text="Let's build something" as="span" dataSplitAttr="contact-title" />{' '}
          <SplitText
            text="thoughtful"
            as="span"
            className="font-editorial font-normal italic text-[#C8B89E]"
            dataSplitAttr="contact-title"
          />{' '}
          <SplitText text="together." as="span" dataSplitAttr="contact-title" />
        </h2>

        <div className="mt-16 grid grid-cols-1 gap-14 lg:grid-cols-12 lg:gap-16">
          <div className="flex flex-col justify-between space-y-10 lg:col-span-5">
            <p className="max-w-md text-sm leading-relaxed text-[#A19E97] sm:text-[15px]">
              Whether you&apos;re hiring for a full-stack role, collaborating on a web product, or
              simply want to connect, feel free to reach out.
            </p>

            <div className="divide-y divide-[#F2EFE9]/10 border-y border-[#F2EFE9]/10">
              <div className="flex items-center justify-between gap-4 py-5">
                <div className="flex min-w-0 items-center gap-3.5">
                  <Mail className="h-4 w-4 shrink-0 text-[#C8B89E]" />
                  <div className="min-w-0">
                    <p className="font-mono-label text-[9px] text-[#6B6862]">
                      Email {PROFILE.emailIsPlaceholder ? '· Editable Placeholder' : ''}
                    </p>
                    <p className="mt-0.5 truncate text-sm text-[#F2EFE9]">{PROFILE.email}</p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={copyEmail}
                  aria-label="Copy email address"
                  className="inline-flex shrink-0 items-center gap-1.5 rounded-full border border-[#F2EFE9]/15 px-3.5 py-1.5 font-mono-label text-[9.5px] text-[#A19E97] transition-colors hover:border-[#C8B89E] hover:text-[#F2EFE9]"
                >
                  {copied ? (
                    <>
                      <Check className="h-3 w-3 text-[#86B374]" />
                      Copied
                    </>
                  ) : (
                    <>
                      <Copy className="h-3 w-3" />
                      Copy
                    </>
                  )}
                </button>
              </div>

              <a
                href={PROFILE.github}
                target="_blank"
                rel="noreferrer"
                className="group flex items-center justify-between py-5 transition-colors"
              >
                <div className="flex items-center gap-3.5">
                  <GithubIcon className="h-4 w-4 text-[#C8B89E]" />
                  <div>
                    <p className="font-mono-label text-[9px] text-[#6B6862]">GitHub</p>
                    <p className="mt-0.5 text-sm text-[#F2EFE9] transition-colors group-hover:text-[#C8B89E]">
                      github.com/ruchi0
                    </p>
                  </div>
                </div>
                <ArrowUpRight className="h-4 w-4 text-[#A19E97] transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#C8B89E]" />
              </a>

              {PROFILE.linkedinUrl ? (
                <a
                  href={PROFILE.linkedinUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="group flex items-center justify-between py-5"
                >
                  <div className="flex items-center gap-3.5">
                    <LinkedinIcon className="h-4 w-4 text-[#C8B89E]" />
                    <div>
                      <p className="font-mono-label text-[9px] text-[#6B6862]">LinkedIn</p>
                      <p className="mt-0.5 text-sm text-[#F2EFE9] group-hover:text-[#C8B89E]">
                        LinkedIn Profile
                      </p>
                    </div>
                  </div>
                  <ArrowUpRight className="h-4 w-4 text-[#A19E97] transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#C8B89E]" />
                </a>
              ) : (
                <div className="flex items-center justify-between py-5 opacity-75">
                  <div className="flex items-center gap-3.5">
                    <LinkedinIcon className="h-4 w-4 text-[#6B6862]" />
                    <div>
                      <p className="font-mono-label text-[9px] text-[#6B6862]">
                        LinkedIn · Placeholder
                      </p>
                      <p className="mt-0.5 text-sm text-[#A19E97]">{PROFILE.linkedinLabel}</p>
                    </div>
                  </div>
                  <span className="font-mono-label text-[9px] text-[#6B6862]">Editable</span>
                </div>
              )}
            </div>
          </div>

          <div className="lg:col-span-7">
            <form
              onSubmit={handleSubmit}
              noValidate
              className="surface-card rounded-2xl p-6 sm:p-9 md:p-10"
            >
              <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="font-mono-label block text-[9.5px] text-[#A19E97]"
                  >
                    Name
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    autoComplete="name"
                    value={values.name}
                    onChange={(e) => {
                      setValues((v) => ({ ...v, name: e.target.value }))
                      if (errors.name) setErrors((err) => ({ ...err, name: undefined }))
                    }}
                    placeholder="Your name"
                    className="mt-2.5 w-full border-b border-[#F2EFE9]/18 bg-transparent py-3 text-sm text-[#F2EFE9] placeholder:text-[#6B6862] transition-colors focus:border-[#C8B89E] focus:outline-none"
                  />
                  {errors.name ? (
                    <p role="alert" className="mt-2 text-xs text-[#E5989B]">
                      {errors.name}
                    </p>
                  ) : null}
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="font-mono-label block text-[9.5px] text-[#A19E97]"
                  >
                    Email
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    autoComplete="email"
                    value={values.email}
                    onChange={(e) => {
                      setValues((v) => ({ ...v, email: e.target.value }))
                      if (errors.email) setErrors((err) => ({ ...err, email: undefined }))
                    }}
                    placeholder="you@example.com"
                    className="mt-2.5 w-full border-b border-[#F2EFE9]/18 bg-transparent py-3 text-sm text-[#F2EFE9] placeholder:text-[#6B6862] transition-colors focus:border-[#C8B89E] focus:outline-none"
                  />
                  {errors.email ? (
                    <p role="alert" className="mt-2 text-xs text-[#E5989B]">
                      {errors.email}
                    </p>
                  ) : null}
                </div>
              </div>

              <div className="mt-7">
                <label
                  htmlFor="contact-message"
                  className="font-mono-label block text-[9.5px] text-[#A19E97]"
                >
                  Message
                </label>
                <textarea
                  id="contact-message"
                  rows={4}
                  value={values.message}
                  onChange={(e) => {
                    setValues((v) => ({ ...v, message: e.target.value }))
                    if (errors.message) setErrors((err) => ({ ...err, message: undefined }))
                  }}
                  placeholder="Tell me about your project or opportunity..."
                  className="mt-2.5 w-full resize-none border-b border-[#F2EFE9]/18 bg-transparent py-3 text-sm text-[#F2EFE9] placeholder:text-[#6B6862] transition-colors focus:border-[#C8B89E] focus:outline-none"
                />
                {errors.message ? (
                  <p role="alert" className="mt-2 text-xs text-[#E5989B]">
                    {errors.message}
                  </p>
                ) : null}
              </div>

              <div className="mt-9 flex flex-wrap items-center justify-between gap-4">
                <MagneticButton
                  type="submit"
                  disabled={status === 'submitting'}
                  cursorLabel="SEND"
                  className="group inline-flex items-center gap-2.5 rounded-full bg-[#F2EFE9] px-7 py-3.5 text-sm font-medium text-[#09090B] transition-colors duration-300 hover:bg-[#C8B89E] disabled:opacity-60"
                >
                  {status === 'submitting' ? 'Sending...' : 'Send Message'}
                  <Send className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-0.5" />
                </MagneticButton>

                <span className="font-mono-label text-[9.5px] text-[#6B6862]">
                  Replies via email
                </span>
              </div>

              {status === 'sent' ? (
                <p
                  role="status"
                  className="mt-6 rounded-xl border border-[#86B374]/35 bg-[#86B374]/10 p-4 text-sm text-[#D6E7CF]"
                >
                  Thank you — your message has been submitted successfully.
                </p>
              ) : null}

              {status === 'fallback' ? (
                <div
                  role="status"
                  className="mt-6 rounded-xl border border-[#C8B89E]/30 bg-[#C8B89E]/8 p-4 text-sm text-[#E9DFCE]"
                >
                  <p>
                    Message validated. Connect a form endpoint in{' '}
                    <code className="font-mono text-xs">src/data/portfolio.ts</code> for direct
                    delivery, or open this pre-filled email draft:
                  </p>
                  <a
                    href={mailtoHref}
                    className="mt-3 inline-flex items-center gap-1.5 font-mono-label text-[10px] text-[#C8B89E] underline underline-offset-4 hover:text-[#F2EFE9]"
                  >
                    Open Email Client
                    <ArrowUpRight className="h-3 w-3" />
                  </a>
                </div>
              ) : null}

              {status === 'error' ? (
                <p
                  role="alert"
                  className="mt-6 rounded-xl border border-[#E5989B]/35 bg-[#E5989B]/10 p-4 text-sm text-[#F4CDD0]"
                >
                  Something went wrong while sending. Please try again or reach out via GitHub.
                </p>
              ) : null}
            </form>
          </div>
        </div>
      </div>
    </section>
  )
}
