/**
 * The page's structural frame, borrowed from technical drawings: two
 * hairline guides at the content edges running the full page, and seams
 * with registration marks wherever one section hands over to the next.
 */

function Mark({ side }: { side: 'left' | 'right' }) {
  return (
    <span
      aria-hidden
      className={`absolute top-1/2 h-[11px] w-[11px] -translate-y-1/2 ${
        side === 'left' ? 'left-0 -translate-x-1/2' : 'right-0 translate-x-1/2'
      }`}
    >
      <span className="absolute left-1/2 top-0 h-full w-px -translate-x-1/2 bg-[#0A0A0A]" />
      <span className="absolute left-0 top-1/2 h-px w-full -translate-y-1/2 bg-[#0A0A0A]" />
    </span>
  )
}

export function PageGuides() {
  return (
    <div
      aria-hidden
      className="pointer-events-none absolute inset-y-0 left-1/2 z-10 hidden w-[calc(100%-40px)] max-w-[1240px] -translate-x-1/2 border-x border-[#E5E5E5] md:block"
    />
  )
}

export function Seam() {
  return (
    <div aria-hidden className="relative z-10 h-px bg-[#E5E5E5]">
      <div className="relative mx-auto hidden h-px w-[calc(100%-40px)] max-w-[1240px] md:block">
        <Mark side="left" />
        <Mark side="right" />
      </div>
    </div>
  )
}
