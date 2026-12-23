import { MARQUEE_ITEMS } from '../data/portfolio'

export function MarqueeBand() {
  const repeated = [...MARQUEE_ITEMS, ...MARQUEE_ITEMS]

  return (
    <div
      aria-hidden="true"
      className="marquee-wrap relative w-full overflow-hidden border-y border-[#F2EFE9]/8 bg-[#0C0C0F] py-5"
    >
      <div className="marquee-track flex items-center gap-12 pr-12">
        {repeated.map((item, idx) => (
          <div key={`${item}-${idx}`} className="flex items-center gap-12">
            <span className="font-mono-label text-[11px] whitespace-nowrap text-[#A19E97]">
              {item}
            </span>
            <span className="h-1 w-1 rotate-45 bg-[#C8B89E]/60" />
          </div>
        ))}
      </div>
    </div>
  )
}
