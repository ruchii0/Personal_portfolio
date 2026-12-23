import type { ProjectItem } from '../data/portfolio'

interface ProjectPreviewProps {
  type: ProjectItem['previewType']
  compact?: boolean
}

/**
 * Bespoke architectural UI previews crafted in pure HTML/CSS/SVG.
 * Clearly stylized representations of each project's domain rather than fabricated screenshots.
 */
export function ProjectPreview({ type, compact = false }: ProjectPreviewProps) {
  if (type === 'elegant-moments') {
    return (
      <div className="relative flex h-full w-full flex-col justify-between overflow-hidden bg-gradient-to-br from-[#1C1814] via-[#151210] to-[#0D0C0B] p-6 sm:p-9">
        {/* Ambient champagne arc */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-24 -right-24 h-80 w-80 rounded-full border border-[#D8C4A0]/15 bg-[radial-gradient(circle,rgba(216,196,160,0.14)_0%,transparent_70%)]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute bottom-12 left-10 h-44 w-44 rounded-full border border-[#D8C4A0]/10"
        />

        {/* Mock minimal editorial browser header */}
        <div className="relative z-10 flex items-center justify-between border-b border-[#F2EFE9]/10 pb-4">
          <span className="font-editorial text-lg italic text-[#E7D8BE]">Elegant Moments</span>
          <div className="hidden items-center gap-4 sm:flex">
            <span className="h-1.5 w-8 rounded-full bg-[#F2EFE9]/20" />
            <span className="h-1.5 w-10 rounded-full bg-[#F2EFE9]/12" />
            <span className="rounded-full border border-[#D8C4A0]/40 px-2.5 py-0.5 font-mono-label text-[8px] text-[#E7D8BE]">
              Book
            </span>
          </div>
        </div>

        {/* Center editorial frame */}
        <div className={`relative z-10 grid flex-1 items-center gap-6 ${compact ? 'grid-cols-1 py-4' : 'grid-cols-12 py-8'}`}>
          <div className={compact ? 'space-y-3' : 'col-span-7 space-y-4'}>
            <span className="font-mono-label inline-block text-[9px] text-[#C8B89E]">
              Curated Celebrations · Role-Based Platform
            </span>
            <p className={`font-editorial leading-[1.02] text-[#F4EFE6] ${compact ? 'text-3xl' : 'text-4xl sm:text-5xl'}`}>
              Timeless weddings, <span className="italic text-[#D8C4A0]">orchestrated</span> seamlessly.
            </p>
            <div className="flex flex-wrap gap-2 pt-2">
              {['Client Portal', 'Planner View', 'Bookings'].map((tag) => (
                <span
                  key={tag}
                  className="rounded-full border border-[#D8C4A0]/22 bg-[#D8C4A0]/8 px-3 py-1 font-mono text-[9.5px] text-[#E7D8BE]/90"
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>

          {!compact ? (
            <div className="col-span-5 hidden flex-col gap-3 sm:flex">
              <div className="rounded-xl border border-[#D8C4A0]/18 bg-[#1E1A16]/85 p-4 backdrop-blur-sm">
                <div className="flex items-center justify-between">
                  <span className="font-mono-label text-[8px] text-[#C8B89E]">Workflow</span>
                  <span className="h-1.5 w-1.5 rounded-full bg-[#D8C4A0]" />
                </div>
                <div className="mt-3 space-y-2.5">
                  <div className="flex items-center justify-between border-b border-[#F2EFE9]/6 pb-2 text-[11px] text-[#F2EFE9]/85">
                    <span>Venue Consultation</span>
                    <span className="font-mono text-[9px] text-[#C8B89E]">Step 01</span>
                  </div>
                  <div className="flex items-center justify-between border-b border-[#F2EFE9]/6 pb-2 text-[11px] text-[#F2EFE9]/75">
                    <span>Role Assignment</span>
                    <span className="font-mono text-[9px] text-[#A19E97]">Step 02</span>
                  </div>
                  <div className="flex items-center justify-between text-[11px] text-[#F2EFE9]/65">
                    <span>Booking Confirmation</span>
                    <span className="font-mono text-[9px] text-[#A19E97]">Step 03</span>
                  </div>
                </div>
              </div>
              <div className="ml-6 rounded-xl border border-[#F2EFE9]/10 bg-[#141210]/90 p-3.5">
                <div className="font-mono-label text-[8px] text-[#8E877E]">Architecture</div>
                <p className="mt-1 font-mono text-[10px] text-[#E7D8BE]/85">
                  React · Express · PostgreSQL
                </p>
              </div>
            </div>
          ) : null}
        </div>

        <div className="relative z-10 flex items-center justify-between border-t border-[#F2EFE9]/8 pt-3.5 font-mono-label text-[9px] text-[#A19E97]">
          <span>Stylized Preview</span>
          <span className="text-[#C8B89E]">elegantmoments.vercel.app</span>
        </div>
      </div>
    )
  }

  if (type === 'digiro') {
    return (
      <div className="relative flex h-full w-full flex-col justify-between overflow-hidden bg-gradient-to-br from-[#121518] via-[#0E1013] to-[#090A0C] p-6 sm:p-9">
        {/* Crisp geometric grid */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_right,rgba(242,239,233,0.035)_1px,transparent_1px),linear-gradient(to_bottom,rgba(242,239,233,0.035)_1px,transparent_1px)] bg-[size:44px_44px]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute right-[-12%] bottom-[-18%] h-72 w-72 rounded-full bg-[radial-gradient(circle,rgba(155,176,196,0.16)_0%,transparent_68%)]"
        />

        <div className="relative z-10 flex items-center justify-between border-b border-[#F2EFE9]/10 pb-4">
          <div className="flex items-center gap-2">
            <span className="h-2.5 w-2.5 rounded-sm bg-[#F2EFE9]" />
            <span className="text-sm font-semibold tracking-wide text-[#F2EFE9]">DIGIRO</span>
          </div>
          <span className="font-mono-label text-[8.5px] text-[#9FB0C2]">Digital Marketing</span>
        </div>

        <div className={`relative z-10 flex flex-1 flex-col justify-center ${compact ? 'py-4' : 'py-8'}`}>
          <p className="font-mono-label text-[9px] text-[#9FB0C2]">Brand Presence &amp; Campaigns</p>
          <p className={`mt-3 max-w-md font-medium leading-[1.06] tracking-[-0.03em] text-[#F2EFE9] ${compact ? 'text-2xl' : 'text-3xl sm:text-4xl'}`}>
            Structured digital storytelling engineered for <span className="font-editorial font-normal italic text-[#C8B89E]">clarity &amp; reach.</span>
          </p>

          <div className="mt-7 grid grid-cols-3 gap-3">
            {[
              { label: 'Strategy', sub: 'Positioning' },
              { label: 'Interface', sub: 'Responsive UI' },
              { label: 'Growth', sub: 'Conversion Flow' },
            ].map((block, i) => (
              <div
                key={block.label}
                className="rounded-lg border border-[#F2EFE9]/10 bg-[#15191E]/80 p-3.5 transition-colors group-hover:border-[#9FB0C2]/30"
              >
                <span className="font-mono text-[9px] text-[#9FB0C2]">0{i + 1}</span>
                <p className="mt-2 text-xs font-medium text-[#F2EFE9]">{block.label}</p>
                <p className="mt-0.5 text-[10px] text-[#8E939A]">{block.sub}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="relative z-10 flex items-center justify-between border-t border-[#F2EFE9]/8 pt-3.5 font-mono-label text-[9px] text-[#A19E97]">
          <span>Stylized Preview</span>
          <span className="text-[#C8B89E]">digiro.in</span>
        </div>
      </div>
    )
  }

  // LearnSphere
  return (
    <div className="relative flex h-full w-full flex-col justify-between overflow-hidden bg-gradient-to-br from-[#131419] via-[#101114] to-[#0B0B0D] p-6 sm:p-9">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-[-18%] left-[40%] h-64 w-64 rounded-full bg-[radial-gradient(circle,rgba(200,184,158,0.1)_0%,transparent_70%)]"
      />

      <div className="relative z-10 flex items-center justify-between border-b border-[#F2EFE9]/10 pb-4">
        <span className="text-sm font-medium tracking-[-0.01em] text-[#F2EFE9]">
          Learn<span className="text-[#C8B89E]">Sphere</span>
        </span>
        <span className="rounded-full border border-[#F2EFE9]/12 px-2.5 py-0.5 font-mono-label text-[8px] text-[#A19E97]">
          Student Portal
        </span>
      </div>

      <div className={`relative z-10 grid flex-1 items-center gap-4 ${compact ? 'grid-cols-1 py-4' : 'grid-cols-12 py-8'}`}>
        <div className={compact ? 'space-y-3' : 'col-span-5 space-y-3'}>
          <div className="rounded-xl border border-[#F2EFE9]/10 bg-[#17181E]/90 p-4">
            <span className="font-mono-label text-[8px] text-[#C8B89E]">Access</span>
            <p className="mt-2 text-sm font-medium text-[#F2EFE9]">Student Authentication</p>
            <div className="mt-3 space-y-2">
              <div className="h-6 rounded-md border border-[#F2EFE9]/10 bg-[#0E0F13]" />
              <div className="h-6 rounded-md border border-[#F2EFE9]/10 bg-[#0E0F13]" />
              <div className="h-6 w-20 rounded-md bg-[#C8B89E]/85" />
            </div>
          </div>
        </div>

        <div className={compact ? 'hidden' : 'col-span-7 space-y-3'}>
          <div className="rounded-xl border border-[#F2EFE9]/10 bg-[#15161B]/90 p-4">
            <div className="flex items-center justify-between">
              <span className="font-mono-label text-[8px] text-[#A19E97]">Progress Management</span>
              <span className="font-mono text-[9px] text-[#C8B89E]">Modules</span>
            </div>
            <div className="mt-4 space-y-3">
              {[
                { label: 'Core Concepts', width: 'w-4/5' },
                { label: 'Guided Practice', width: 'w-3/5' },
                { label: 'Topic Assessments', width: 'w-2/5' },
              ].map((row) => (
                <div key={row.label} className="space-y-1.5">
                  <div className="flex justify-between text-[10.5px] text-[#F2EFE9]/80">
                    <span>{row.label}</span>
                    <span className="font-mono text-[9px] text-[#6B6862]">Trackable</span>
                  </div>
                  <div className="h-1.5 w-full overflow-hidden rounded-full bg-[#F2EFE9]/8">
                    <div className={`h-full rounded-full bg-[#C8B89E]/75 ${row.width}`} />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      <div className="relative z-10 flex items-center justify-between border-t border-[#F2EFE9]/8 pt-3.5 font-mono-label text-[9px] text-[#A19E97]">
        <span>Stylized Preview</span>
        <span className="text-[#6B6862]">Internal Build</span>
      </div>
    </div>
  )
}
