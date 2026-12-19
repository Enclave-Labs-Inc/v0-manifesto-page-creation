import Link from 'next/link'
import PageHeader from '@/components/home/page-header'
import Reveal from '@/components/home/reveal'
import { guides } from './guides-data'

// Same dated-log grid as the releases index: date · title and summary · link. Two lines on mobile.
const GRID =
  'grid min-h-[72px] grid-cols-[1fr_auto] items-center gap-x-6 gap-y-1.5 py-4 md:grid-cols-[120px_minmax(0,1fr)_120px] md:py-5'

export default function GuidesIndex() {
  return (
    <section className="relative">
      <div className="mx-auto max-w-[1240px] px-5 pb-20 pt-[132px] sm:px-10 sm:pb-28 sm:pt-[156px]">
        <PageHeader
          eyebrow="Guides"
          title="Plain answers for teams"
          muted="that can’t send data out."
          body="Long-form guides on running AI where the data has to stay put: what air-gapped really takes, how deployment models compare, and when a knowledge graph earns its place."
        />

        <Reveal>
          <ol className="mt-14 border-t border-[#E5E5E5] sm:mt-16">
            {guides.map((g) => (
              <li key={g.slug} className="border-b border-[#E5E5E5]">
                <Link
                  href={`/guides/${g.slug}`}
                  className={`${GRID} -mx-3 rounded-[8px] px-3 transition-[background-color,transform] duration-200 ease-[cubic-bezier(0.23,1,0.32,1)] active:scale-[0.995] [@media(hover:hover)]:hover:bg-[#F5F5F5]`}
                >
                  <p className="col-start-1 row-start-1 font-brand-mono text-[12px] text-[#737373] md:col-auto md:row-auto">
                    <time dateTime={g.isoDate}>{g.date}</time>
                  </p>
                  <div className="col-span-2 row-start-2 md:col-auto md:row-auto">
                    <h2 className="text-[15.5px] font-medium leading-[1.35] tracking-[-0.01em] text-[#0A0A0A]">
                      {g.title}
                    </h2>
                    <p className="mt-1 max-w-[62ch] text-[13.5px] leading-[1.5] text-[#737373]">{g.summary}</p>
                  </div>
                  <p className="col-start-2 row-start-1 justify-self-end text-[13.5px] md:col-auto md:row-auto">
                    <span className="signal-link font-medium text-[#0A0A0A]">Read guide →</span>
                  </p>
                </Link>
              </li>
            ))}
          </ol>
        </Reveal>
      </div>
    </section>
  )
}
