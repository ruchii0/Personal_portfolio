import { useEffect, useState } from 'react'

const SECTIONS = [
  { id: 'top', label: '00' },
  { id: 'about', label: '01' },
  { id: 'skills', label: '02' },
  { id: 'work', label: '03' },
  { id: 'experience', label: '04' },
  { id: 'education', label: '05' },
  { id: 'contact', label: '06' },
]

export function ScrollProgress() {
  const [progress, setProgress] = useState(0)
  const [activeId, setActiveId] = useState('top')

  useEffect(() => {
    const update = () => {
      const scrollTop = window.scrollY
      const docHeight = document.documentElement.scrollHeight - window.innerHeight
      const ratio = docHeight > 0 ? Math.min(Math.max(scrollTop / docHeight, 0), 1) : 0
      setProgress(ratio)

      const offset = window.innerHeight * 0.38
      let current = 'top'
      for (const sec of SECTIONS) {
        const el = document.getElementById(sec.id)
        if (el && el.getBoundingClientRect().top <= offset) {
          current = sec.id
        }
      }
      setActiveId(current)
    }

    update()
    window.addEventListener('scroll', update, { passive: true })
    window.addEventListener('resize', update, { passive: true })
    return () => {
      window.removeEventListener('scroll', update)
      window.removeEventListener('resize', update)
    }
  }, [])

  const activeLabel = SECTIONS.find((s) => s.id === activeId)?.label ?? '00'

  return (
    <>
      <div
        aria-hidden="true"
        className="pointer-events-none fixed top-0 right-0 left-0 z-[70] h-[2px] bg-transparent"
      >
        <div
          className="h-full origin-left bg-gradient-to-r from-[#C8B89E]/70 via-[#F2EFE9] to-[#C8B89E]"
          style={{ transform: `scaleX(${progress})` }}
        />
      </div>

      <aside
        aria-hidden="true"
        className="pointer-events-none fixed top-1/2 right-5 z-40 hidden -translate-y-1/2 flex-col items-center gap-3 xl:flex"
      >
        <span className="font-mono-label text-[10px] text-[#C8B89E]">{activeLabel}</span>
        <div className="relative h-28 w-px bg-[#F2EFE9]/12">
          <div
            className="absolute top-0 left-0 w-full bg-[#C8B89E] transition-transform duration-150 ease-out"
            style={{
              height: '100%',
              transform: `scaleY(${progress})`,
              transformOrigin: 'top',
            }}
          />
        </div>
        <span className="font-mono-label text-[10px] text-[#6B6862]">06</span>
      </aside>
    </>
  )
}
