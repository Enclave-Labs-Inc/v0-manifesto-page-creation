import Link from 'next/link'
import PageHeader from '@/components/home/page-header'
import Reveal from '@/components/home/reveal'
import { releases } from '@/components/releases/releases-data'
import { BENCHMARK_REPORT, shipping } from '@/components/manifesto/data'

// One evidence log: published releases (with a report) first, then the milestones the manifesto
// already lists. Milestones reuse data.ts verbatim; nothing here invents a date, number or version.
type LogRow = {
  key: string
  when: string
  version?: string
  title: string
  keyNumber?: string
  status: 'Shipped' | 'In progress'
  href?: string
}

const releaseRows: LogRow[] = releases.map((r) => ({
  key: r.slug,
  when: r.date,
  version: r.version,
  title: r.title,
  keyNumber: r.keyNumber,
  status: 'Shipped',
  href: `/releases/${r.slug}`,
}))

// The benchmark is already a release row above; "Next" items are plans, not milestones.
const milestoneRows: LogRow[] = shipping
  .filter((s) => s.link?.href !== BENCHMARK_REPORT && s.state !== 'Next')
  .map((s) => ({
    key: s.title,
    when: s.when,
    title: s.title,
    status: s.state === 'Shipped' ? 'Shipped' : 'In progress',
  }))

const rows = [...releaseRows, ...milestoneRows]

// Columns: date · version · title · key number · status or link. Two lines on mobile.
const GRID =
  'grid min-h-[72px] grid-cols-[1fr_auto] items-center gap-x-6 gap-y-1.5 py-4 md:grid-cols-[120px_80px_minmax(0,1fr)_150px_120px] md:py-0'

function RowCells({ row, latest }: { row: LogRow; latest: boolean }) {
  return (
    <>
      <p className="col-start-1 row-start-1 flex items-center gap-2.5 font-brand-mono text-[12px] text-[#737373] md:col-auto md:row-auto">
        {/* The only red on the page: the live dot on the newest release. */}
        {latest && <span aria-hidden className="signal-dot" />}
        {row.when}
        {latest && <span className="sr-only">(latest)</span>}
      </p>
      <span className="hidden md:block">
        {row.version && (
          <span className="inline-flex h-6 items-center rounded-full border border-[#E5E5E5] bg-white px-2.5 font-brand-mono text-[11px] text-[#0A0A0A]">
            {row.version}
          </span>
        )}
      </span>
      <p className="col-span-2 row-start-2 text-[15.5px] font-medium leading-[1.35] tracking-[-0.01em] text-[#0A0A0A] md:col-auto md:row-auto">
        {row.title}
      </p>
      <p className="hidden font-brand-mono text-[13px] tabular-nums text-[#0A0A0A] md:block">
        {row.keyNumber}
      </p>
      <p className="col-start-2 row-start-1 justify-self-end text-[13.5px] md:col-auto md:row-auto">
        {row.href ? (
          <span className="signal-link font-medium text-[#0A0A0A]">Read report →</span>
        ) : (
          <span className="font-brand-mono text-[11px] uppercase tracking-[0.14em] text-[#737373]">
            {row.status}
          </span>
        )}
      </p>
    </>
  )
}

export default function ReleasesIndex() {
  return (
    <section className="relative">
      <div className="mx-auto max-w-[1240px] px-5 pb-20 pt-[132px] sm:px-10 sm:pb-28 sm:pt-[156px]">
        <PageHeader
          eyebrow="Releases"
          title="Every milestone, with the numbers behind it."
          body="Each release ships with its methodology, its benchmarks and what we got wrong along the way. Open one to read the full report."
        />

        <Reveal>
          <ol className="mt-14 border-t border-[#E5E5E5] sm:mt-16">
            {rows.map((row, i) => (
              <li key={row.key} className="border-b border-[#E5E5E5]">
                {row.href ? (
                  // The whole row is the link: hover tint only on hover devices, a card-sized press.
                  <Link
                    href={row.href}
                    className={`${GRID} -mx-3 rounded-[8px] px-3 transition-[background-color,transform] duration-200 ease-[cubic-bezier(0.23,1,0.32,1)] active:scale-[0.995] [@media(hover:hover)]:hover:bg-[#F5F5F5]`}
                  >
                    <RowCells row={row} latest={i === 0} />
                  </Link>
                ) : (
                  // Milestones without a report are records, not links: no hover, no press.
                  <div className={GRID}>
                    <RowCells row={row} latest={false} />
                  </div>
                )}
              </li>
            ))}
          </ol>
        </Reveal>
      </div>
    </section>
  )
}
