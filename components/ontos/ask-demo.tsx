'use client'

import { useState } from 'react'
import { FileText } from 'lucide-react'
import Reveal, { SectionHeading } from '@/components/home/reveal'

type Cite = { doc: string; section: string; quote: string; extractor: string; confidence: number }
type Example = {
  q: string
  answer: (string | number)[] // numbers are citation markers
  cites: Cite[]
  audit: { query_id: string; hash: string; facts: number }
}

// Answers drawn from the synthetic SEC filings that ship with Ontos.
const examples: Example[] = [
  {
    q: 'Who is Meridian’s CFO?',
    answer: [
      'Priya Krishnan, as interim CFO since 16 February 2025.',
      1,
      ' She replaced Diane Xu, who held the role from 2021 and left on 15 February 2025.',
      2,
    ],
    cites: [
      {
        doc: 'mbg-8k-2025q1',
        section: 'Item 5.02',
        quote: 'the Board of Directors has appointed Priya Krishnan as Interim Chief Financial Officer',
        extractor: 'llm-extractor v0.5',
        confidence: 0.96,
      },
      {
        doc: 'mbg-10k-fy2024',
        section: 'Executive Officers',
        quote: 'Diane Xu — Chief Financial Officer (since 2021)',
        extractor: 'llm-extractor v0.5',
        confidence: 0.98,
      },
    ],
    audit: { query_id: 'q_7f3a21c0', hash: '9c1e…4b04', facts: 3 },
  },
  {
    q: 'Which issuers share an auditor?',
    answer: ['Meridian Bank Group and Halcyon Insurance Holdings are both audited by Blackpine LLP.', 1, 2],
    cites: [
      {
        doc: 'mbg-10k-fy2024',
        section: 'Cover page',
        quote: 'Independent Registered Public Accounting Firm: Blackpine LLP (engaged since 2019)',
        extractor: 'llm-extractor v0.5',
        confidence: 0.97,
      },
      {
        doc: 'hih-10k-fy2024',
        section: 'Cover page',
        quote: 'Independent Registered Public Accounting Firm: Blackpine LLP (engaged since 2016)',
        extractor: 'llm-extractor v0.5',
        confidence: 0.97,
      },
    ],
    audit: { query_id: 'q_1d84e9a2', hash: '3a70…c912', facts: 2 },
  },
  {
    q: 'Which Meridian models fall under SR 11-7?',
    answer: [
      'Two: Wholesale-Credit-PD-v3, a tier-1 probability-of-default model in production since 15 April 2023, and Consumer-Cross-Sell-Recommender-v1, a tier-2 model.',
      1,
      ' Model risk management reports to the CRO, Terrence Blake.',
      2,
    ],
    cites: [
      {
        doc: 'mbg-10k-fy2024',
        section: 'Item 1A · Model risk',
        quote: 'Our tier-1 model, Wholesale-Credit-PD-v3, was deployed in production on April 15, 2023',
        extractor: 'llm-extractor v0.5',
        confidence: 0.95,
      },
      {
        doc: 'mbg-10k-fy2024',
        section: 'Model Risk Management',
        quote: 'The Model Risk Management function reports to the Chief Risk Officer',
        extractor: 'llm-extractor v0.5',
        confidence: 0.93,
      },
    ],
    audit: { query_id: 'q_b2c6f015', hash: 'e45d…07af', facts: 4 },
  },
]

export default function AskDemo() {
  const [active, setActive] = useState(0)
  const [cite, setCite] = useState(0)
  const ex = examples[active]
  const c = ex.cites[cite]

  return (
    <section className="bg-[#FAFAFA] py-28 text-[#0A0A0A] sm:py-36">
      <div className="mx-auto max-w-[1240px] px-5 sm:px-10">
        <SectionHeading
          eyebrow="Provenance"
          title="Every answer"
          muted="shows its receipts."
          body="Select a citation to see the exact line it came from, the extractor that read it, and the audit record the query left behind."
        />

        <Reveal delay={120} className="mt-16">
          <div className="grid overflow-hidden rounded-[16px] border border-[#E5E5E5] bg-white shadow-[0_1px_2px_rgb(0_0_0/0.04)] lg:grid-cols-[1.4fr_1fr]">
            <div className="min-w-0 p-6 sm:p-10">
              <div className="flex flex-wrap gap-2" role="tablist" aria-label="Sample questions">
                {examples.map((e, i) => (
                  <button
                    key={e.q}
                    type="button"
                    role="tab"
                    aria-selected={i === active}
                    onClick={() => {
                      setActive(i)
                      setCite(0)
                    }}
                    className={`h-9 rounded-full border px-4 text-[13px] transition-[transform,background-color,border-color,color] duration-150 ease-out active:scale-[0.97] ${
                      i === active
                        ? 'border-[#0A0A0A] bg-[#0A0A0A] text-white'
                        : 'border-[#E5E5E5] bg-white text-[#525252] [@media(hover:hover)]:hover:border-[#D4D4D4] [@media(hover:hover)]:hover:text-[#0A0A0A]'
                    }`}
                  >
                    {e.q}
                  </button>
                ))}
              </div>

              <p className="mt-10 font-brand-mono text-[11px] uppercase tracking-[0.22em] text-[#737373]">Answer</p>
              <p key={active} className="ontos-swap mt-3 text-[20px] leading-[1.6] tracking-[-0.015em] sm:text-[22px]">
                {ex.answer.map((part, i) =>
                  typeof part === 'number' ? (
                    <button
                      key={i}
                      type="button"
                      onClick={() => setCite(part - 1)}
                      aria-label={`Show source ${part}`}
                      aria-pressed={cite === part - 1}
                      className={`mx-0.5 inline-flex h-5 min-w-5 -translate-y-1 items-center justify-center rounded-[4px] px-1 font-brand-mono text-[11px] transition-[transform,background-color,color] duration-150 ease-out active:scale-[0.97] ${
                        cite === part - 1
                          ? 'bg-signal-tint text-signal-ink shadow-[inset_0_0_0_1px_var(--color-signal)]'
                          : 'bg-[#F0F0F0] text-[#525252] [@media(hover:hover)]:hover:bg-[#E5E5E5]'
                      }`}
                    >
                      {part}
                    </button>
                  ) : (
                    <span key={i}>{part}</span>
                  ),
                )}
              </p>
            </div>

            <aside key={`${active}-${cite}`} className="ontos-swap min-w-0 border-t border-[#E5E5E5] bg-[#FAFAFA] p-6 sm:p-10 lg:border-l lg:border-t-0">
              <p className="flex flex-wrap items-center gap-x-2 gap-y-1 text-[14px] font-semibold">
                <FileText className="h-4 w-4 text-[#0A0A0A]" strokeWidth={1.75} />
                <span className="min-w-0 font-brand-mono text-[13px] [overflow-wrap:anywhere]">{c.doc}</span>
                <span className="font-normal text-[#737373]">· {c.section}</span>
              </p>
              <blockquote className="mt-5 border-l border-[#0A0A0A] pl-4 text-[16px] leading-[1.6] text-[#0A0A0A]">
                “{c.quote}”
              </blockquote>
              <dl className="mt-8 divide-y divide-[#E5E5E5] border-t border-[#E5E5E5] text-[13px] text-[#737373]">
                {[
                  ['Extractor', c.extractor],
                  ['Confidence', c.confidence.toFixed(2)],
                  ['Query ID', ex.audit.query_id],
                  ['Audit record', ex.audit.hash],
                ].map(([k, v]) => (
                  <div key={k} className="flex justify-between gap-4 py-2.5">
                    <dt className="shrink-0">{k}</dt>
                    <dd className="min-w-0 text-right font-brand-mono text-[#0A0A0A] [overflow-wrap:anywhere]">{v}</dd>
                  </div>
                ))}
              </dl>
            </aside>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
