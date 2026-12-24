import type { CSSProperties } from 'react'
import Reveal from '@/components/home/reveal'
import { TextLink, prose } from '@/components/manifesto/sections/letter'
import { GUIDE_AUTHOR, guides, type Block, type Guide } from './guides-data'
import { GuideFigureVisual } from './guide-figures'
import { Inline } from './inline'

const rise = (i: number) => ({ '--i': i }) as CSSProperties

const eyebrow = 'font-brand-mono text-[11px] uppercase tracking-[0.22em] text-[#666666]'
const h2 =
  'scroll-mt-28 text-balance font-brand text-[clamp(1.5rem,2.6vw,1.9rem)] font-medium leading-[1.2] tracking-[-0.025em] text-[#0A0A0A]'

function BlockView({ block }: { block: Block }) {
  switch (block.type) {
    case 'p':
      return (
        <p className="break-words">
          <Inline text={block.text} />
        </p>
      )
    case 'list':
      return (
        <ul className="space-y-3">
          {block.items.map((item) => (
            <li key={item.slice(0, 32)} className="relative break-words pl-6">
              <span aria-hidden className="absolute left-0 top-[0.8em] h-px w-3 bg-[#A3A3A3]" />
              <Inline text={item} />
            </li>
          ))}
        </ul>
      )
    case 'quote':
      return (
        <figure className="border-l border-[#D4D4D4] pl-5">
          <blockquote className="font-brand-serif text-[1.12em] italic leading-[1.55] text-[#262626]">
            “{block.text}”
          </blockquote>
          <figcaption className={`mt-3 ${eyebrow} tracking-[0.14em]`}>{block.cite}</figcaption>
        </figure>
      )
    case 'table':
      return (
        // Scrolls inside its own box on narrow screens, never the page.
        <div className="-mx-5 overflow-x-auto px-5 sm:mx-0 sm:px-0">
          <table className="w-full min-w-[560px] border-collapse text-left text-[14.5px] leading-[1.5]">
            <caption className="sr-only">{block.caption}</caption>
            <thead>
              <tr className="border-y border-[#0A0A0A]">
                {block.head.map((h) => (
                  <th
                    key={h}
                    scope="col"
                    className="py-3 pr-4 align-bottom font-brand-mono text-[11px] font-normal uppercase tracking-[0.12em] text-[#525252]"
                  >
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {block.rows.map((row) => (
                <tr key={row[0]} className="border-b border-[#E5E5E5]">
                  {row.map((cell, i) =>
                    i === 0 ? (
                      <th key={i} scope="row" className="w-[28%] py-3.5 pr-4 align-top font-medium text-[#0A0A0A]">
                        {cell}
                      </th>
                    ) : (
                      <td key={i} className="py-3.5 pr-4 align-top text-[#404040]">
                        {cell}
                      </td>
                    ),
                  )}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )
    case 'figure':
      return (
        <figure className="border border-[#E5E5E5] bg-white p-3 sm:p-4">
          <div aria-label={block.alt}>
            <GuideFigureVisual id={block.id} />
          </div>
          <figcaption className="mt-3 text-[13px] leading-[1.55] text-[#525252]">
            <Inline text={block.caption} />
            <span className={`mt-2 block ${eyebrow} tracking-[0.14em]`}>{block.source}</span>
          </figcaption>
        </figure>
      )
  }
}

/**
 * One guide, laid out like the manifesto letter: a ~680px reading column on the 1240 grid, a
 * byline with the update date, a short answer, question-shaped sections that each open with their
 * one-sentence answer, the FAQ and sources. On lg+ a sticky "On this page" list sits in the margin.
 */
export default function GuideArticle({ guide }: { guide: Guide }) {
  const others = guides.filter((g) => g.slug !== guide.slug)

  return (
    <article className="relative mx-auto max-w-[1240px] px-5 pb-28 pt-[132px] sm:px-10 sm:pb-36 sm:pt-[156px]">
      <header className="max-w-[820px]">
        <nav aria-label="Breadcrumb" className={`home-rise ${eyebrow}`} style={rise(0)}>
          <ol className="inline-flex items-center gap-2.5">
            <li className="inline-flex items-center gap-2.5">
              <span aria-hidden className="h-[6px] w-[6px] bg-signal" />
              <TextLink href="/guides">Guides</TextLink>
            </li>
            <li aria-hidden className="text-[#A3A3A3]">
              /
            </li>
            <li aria-current="page">Guide</li>
          </ol>
        </nav>

        <h1 className="mt-6 text-balance font-brand text-[clamp(2.2rem,4.6vw,3.9rem)] font-semibold leading-[1.02] tracking-[-0.04em] text-[#0A0A0A]">
          <span className="signal-line">
            <span style={rise(0)}>{guide.title}</span>
          </span>
        </h1>

        <p className="home-rise mt-7 text-[15px] text-[#525252]" style={rise(2)}>
          By <span className="font-medium text-[#0A0A0A]">{GUIDE_AUTHOR.name}</span>, {GUIDE_AUTHOR.role}
          <span aria-hidden className="mx-2 text-[#A3A3A3]">
            ·
          </span>
          Last updated <time dateTime={guide.isoDate}>{guide.date}</time>
        </p>
      </header>

      <div className="lg:grid lg:grid-cols-[minmax(0,680px)_1fr] lg:gap-x-16">
        <div className="max-w-[680px]">
          <section aria-labelledby="short-answer" className="home-rise mt-12 border-t border-[#0A0A0A] pt-6" style={rise(3)}>
            <h2 id="short-answer" className={`flex items-center gap-2.5 ${eyebrow}`}>
              <span aria-hidden className="h-[6px] w-[6px] bg-signal" />
              Short answer
            </h2>
            <p className={`mt-4 ${prose} text-[#0A0A0A]`}>{guide.shortAnswer}</p>
          </section>

          {guide.sections.map((s) => (
            <section key={s.id} aria-labelledby={s.id} className="mt-20 sm:mt-24">
              <Reveal>
                <h2 id={s.id} className={h2}>
                  {s.heading}
                </h2>
                <div className={`mt-6 space-y-6 ${prose}`}>
                  <p className="font-medium text-[#0A0A0A]">{s.answer}</p>
                  {s.blocks.map((b, i) => (
                    <BlockView key={i} block={b} />
                  ))}
                </div>
              </Reveal>
            </section>
          ))}

          <section aria-labelledby="faq" className="mt-20 sm:mt-24">
            <Reveal>
              <h2 id="faq" className={h2}>
                Frequently asked questions
              </h2>
              <dl className="mt-8 border-t border-[#E5E5E5]">
                {guide.faq.map((f) => (
                  <div key={f.q} className="border-b border-[#E5E5E5] py-6">
                    <dt className="text-[17px] font-medium leading-[1.4] tracking-[-0.01em] text-[#0A0A0A] sm:text-[18px]">
                      {f.q}
                    </dt>
                    <dd className="mt-2.5 text-[16px] leading-[1.7] text-[#404040] sm:text-[17px]">{f.a}</dd>
                  </div>
                ))}
              </dl>
            </Reveal>
          </section>

          <section aria-labelledby="sources" className="mt-16">
            <Reveal>
              <h2 id="sources" className={eyebrow}>
                Sources
              </h2>
              <ol className="mt-5 space-y-3 text-[14.5px] leading-[1.6] text-[#525252]">
                {guide.sources.map((src, i) => (
                  <li key={src.href} className="grid grid-cols-[24px_1fr]">
                    <span className="font-brand-mono text-[12px] leading-[1.9] text-[#737373]">{i + 1}</span>
                    <span>
                      {src.publisher}.{' '}
                      <TextLink href={src.href} external inline>
                        {src.label}
                      </TextLink>
                    </span>
                  </li>
                ))}
              </ol>
            </Reveal>
          </section>

          <Reveal className="mt-16">
            <div className="border-t border-[#E5E5E5] pt-8">
              <p className={eyebrow}>More guides</p>
              <ul className="mt-4 space-y-2.5 text-[16px]">
                {others.map((g) => (
                  <li key={g.slug}>
                    <TextLink href={`/guides/${g.slug}`}>{g.title} →</TextLink>
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        </div>

        {/* Plain anchor list, no scroll tracking: the column is short enough to read in order. */}
        <aside aria-label="On this page" className="hidden lg:block">
          <div className="sticky top-32 mt-12">
            <p className={eyebrow}>On this page</p>
            <ol className="mt-5 space-y-2.5 border-l border-[#E5E5E5] text-[13.5px] leading-[1.45]">
              {[...guide.sections.map((s) => ({ id: s.id, label: s.heading })), { id: 'faq', label: 'FAQ' }].map(
                (item) => (
                  <li key={item.id}>
                    <a
                      href={`#${item.id}`}
                      className="-ml-px block border-l border-transparent pl-4 text-[#737373] transition-colors duration-200 ease-out [@media(hover:hover)]:hover:border-[#0A0A0A] [@media(hover:hover)]:hover:text-[#0A0A0A]"
                    >
                      {item.label}
                    </a>
                  </li>
                ),
              )}
            </ol>
          </div>
        </aside>
      </div>
    </article>
  )
}
