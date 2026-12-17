'use client'

import { useEffect, useState } from 'react'
import { FileText, GitMerge, History, Plus } from 'lucide-react'
import Reveal, { SectionHeading } from '@/components/home/reveal'
import { useInView } from '@/components/home/use-in-view'
import type { EntityType } from './entity'

type Span = string | { t: string; type: EntityType }

type Source = { id: string; title: string; kind: string; excerpt: Span[] }

// Excerpts adapted from a synthetic set of SEC filings.
const sources: Source[] = [
  {
    id: 'mbg-10k-fy2024',
    title: 'Meridian Bank Group',
    kind: '10-K · FY2024',
    excerpt: [
      { t: 'Diane Xu', type: 'Person' },
      ' — Chief Financial Officer (since 2021). ',
      { t: 'Terrence Blake', type: 'Person' },
      ' — Chief Risk Officer. Directors include ',
      { t: 'Priya Krishnan', type: 'Person' },
      ' (',
      { t: 'Audit Committee', type: 'Committee' },
      '). Independent auditor: ',
      { t: 'Blackpine LLP', type: 'Company' },
      '. Our tier-1 model, ',
      { t: 'Wholesale-Credit-PD-v3', type: 'Model' },
      ', is subject to SR 11-7 oversight by the ',
      { t: 'Federal Reserve', type: 'Regulator' },
      '.',
    ],
  },
  {
    id: 'hih-10k-fy2024',
    title: 'Halcyon Insurance Holdings',
    kind: '10-K · FY2024',
    excerpt: [
      { t: 'Halcyon Insurance Holdings', type: 'Company' },
      ' is a Bermuda-domiciled insurance and reinsurance group. Independent Registered Public Accounting Firm: ',
      { t: 'Blackpine LLP', type: 'Company' },
      ' (engaged since 2016). Our banking subsidiary is supervised by the ',
      { t: 'Federal Reserve', type: 'Regulator' },
      '.',
    ],
  },
  {
    id: 'mbg-8k-2025q1',
    title: 'Meridian Bank Group',
    kind: '8-K · Q1 2025',
    excerpt: [
      { t: 'Diane Xu', type: 'Person' },
      ', Chief Financial Officer, will depart effective February 15, 2025. The Board has appointed ',
      { t: 'Priya Krishnan', type: 'Person' },
      ' as Interim Chief Financial Officer. Ms. Krishnan will step back from the ',
      { t: 'Audit Committee', type: 'Committee' },
      ' for the duration of her service.',
    ],
  },
]

type Rel = {
  s: string
  p: string
  o: string
  added: number // source index that created it
  linked?: number // source index that connected it to an existing entity
  closed?: number // source index that ended its validity
  note?: string
}

const rels: Rel[] = [
  { s: 'Diane Xu', p: 'CFO_OF', o: 'Meridian', added: 0, closed: 2, note: 'valid until 2025-02-15' },
  { s: 'Terrence Blake', p: 'CRO_OF', o: 'Meridian', added: 0 },
  { s: 'Priya Krishnan', p: 'MEMBER_OF', o: 'Audit Committee', added: 0, closed: 2, note: 'valid until 2025-02-16' },
  { s: 'Blackpine LLP', p: 'AUDITS', o: 'Meridian', added: 0 },
  { s: 'Meridian', p: 'OPERATES', o: 'Wholesale-Credit-PD-v3', added: 0 },
  { s: 'Federal Reserve', p: 'SUPERVISES', o: 'Meridian', added: 0 },
  { s: 'Blackpine LLP', p: 'AUDITS', o: 'Halcyon', added: 1, linked: 1, note: 'same Blackpine LLP as in the Meridian 10-K' },
  { s: 'Federal Reserve', p: 'SUPERVISES', o: 'Halcyon', added: 1, linked: 1 },
  { s: 'Priya Krishnan', p: 'CFO_OF', o: 'Meridian', added: 2, linked: 2, note: 'valid from 2025-02-16' },
]

const STEP_MS = 5200

export default function Connections() {
  const [step, setStep] = useState(0)
  const [auto, setAuto] = useState(true)
  const [ref, inView] = useInView<HTMLDivElement>({ once: false })

  useEffect(() => {
    if (!auto || !inView) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const t = window.setTimeout(() => setStep((s) => (s + 1) % sources.length), STEP_MS)
    return () => window.clearTimeout(t)
  }, [step, auto, inView])

  const visible = rels.filter((r) => r.added <= step)
  const choose = (i: number) => {
    setAuto(false)
    setStep(i)
  }

  return (
    <section id="connections" className="scroll-mt-20 bg-white py-28 text-[#0A0A0A] sm:py-36">
      <div className="mx-auto max-w-[1240px] px-5 sm:px-10">
        <SectionHeading
          eyebrow="Ingestion"
          title="Every new document"
          muted="joins the same graph."
          body="Names resolve across sources, so relationships form on their own. When a newer document changes a fact, the old one is closed, not lost."
        />

        <Reveal delay={120} className="mt-16">
          <div ref={ref} className="grid gap-8 lg:grid-cols-[1fr_1.1fr] lg:gap-10">
            {/* Sources */}
            <div className="flex min-w-0 flex-col gap-3">
              <div className="flex gap-2 lg:hidden" role="group" aria-label="Choose a document">
                {sources.map((src, i) => (
                  <button
                    key={src.id}
                    type="button"
                    aria-pressed={i === step}
                    onClick={() => choose(i)}
                    className={`h-9 min-w-0 flex-1 truncate rounded-full border px-2 font-brand-mono text-[11px] uppercase tracking-[0.1em] transition-[transform,background-color,border-color,color] duration-150 ease-out active:scale-[0.97] ${
                      i === step ? 'border-[#0A0A0A] bg-[#0A0A0A] text-white' : 'border-[#E5E5E5] bg-white text-[#525252]'
                    }`}
                  >
                    {src.kind.split(' · ')[0]} · {src.title.split(' ')[0]}
                  </button>
                ))}
              </div>
              {sources.map((src, i) => {
                const active = i === step
                const read = i <= step
                return (
                  <button
                    key={src.id}
                    type="button"
                    onClick={() => choose(i)}
                    aria-pressed={active}
                    className={`relative overflow-hidden rounded-[16px] border p-5 text-left transition-[transform,border-color,background-color,box-shadow] duration-200 ease-out active:scale-[0.97] sm:p-6 ${
                      active ? '' : 'hidden lg:block'
                    } ${
                      active
                        ? 'border-[#D4D4D4] bg-white shadow-[0_1px_2px_rgb(0_0_0/0.04),0_24px_60px_-30px_rgb(10_20_30/0.25)]'
                        : 'border-[#E5E5E5] bg-[#FAFAFA] [@media(hover:hover)]:hover:border-[#D4D4D4]'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-4">
                      <div className="flex min-w-0 items-center gap-3">
                        <span className="flex h-8 shrink-0 w-8 items-center justify-center rounded-[8px] border border-[#E5E5E5] bg-white">
                          <FileText className={`h-4 w-4 ${read ? 'text-[#0A0A0A]' : 'text-[#A1A1A1]'}`} strokeWidth={1.75} />
                        </span>
                        <div className="min-w-0">
                          <p className="text-[14px] font-semibold tracking-[-0.01em]">{src.title}</p>
                          <p className="font-brand-mono text-[11px] uppercase tracking-[0.14em] text-[#737373]">{src.kind}</p>
                        </div>
                      </div>
                      <span className="inline-flex shrink-0 items-center gap-2 font-brand-mono text-[11px] uppercase tracking-[0.18em] text-[#737373]">
                        {active && <span aria-hidden className="signal-dot" />}
                        {active ? 'Reading' : read ? 'Read' : 'Queued'}
                      </span>
                    </div>

                    {active && (
                      <p key={step} className="ontos-swap mt-4 text-[14px] leading-[1.8] text-[#525252]">
                        {src.excerpt.map((part, j) =>
                          typeof part === 'string' ? (
                            <span key={j}>{part}</span>
                          ) : (
                            <mark
                              key={j}
                              className="ontos-mark rounded-[4px] bg-[#F0F0F0] px-1 py-px text-[#0A0A0A] shadow-[inset_0_-1.5px_0_#0A0A0A]"
                              style={{ animationDelay: `${200 + j * 60}ms` }}
                              title={part.type}
                            >
                              {part.t}
                            </mark>
                          ),
                        )}
                      </p>
                    )}

                    {active && auto && (
                      <span
                        key={`bar-${step}`}
                        aria-hidden
                        className="ontos-progress absolute inset-x-0 bottom-0 h-[2px] origin-left bg-[#0A0A0A]"
                        style={{ animationDuration: `${STEP_MS}ms` }}
                      />
                    )}
                  </button>
                )
              })}
            </div>

            {/* The graph so far */}
            <div className="min-w-0 rounded-[16px] border border-[#E5E5E5] bg-[#FAFAFA] p-5 sm:p-7">
              <div className="flex items-center justify-between gap-4">
                <p className="font-brand-mono text-[11px] uppercase tracking-[0.22em] text-[#737373]">The graph so far</p>
                <p className="font-brand-mono text-[11px] text-[#737373]">{visible.length} facts</p>
              </div>

              <ul className="mt-4 divide-y divide-[#E5E5E5]">
                {visible.map((r) => {
                  const isNew = r.added === step
                  const closed = r.closed !== undefined && r.closed <= step
                  const justClosed = r.closed === step
                  return (
                    <li
                      key={`${r.s}-${r.p}-${r.o}`}
                      className={`${isNew ? 'ontos-swap' : ''} flex flex-wrap items-center justify-between gap-x-4 gap-y-1 py-3 transition-opacity duration-300 ${
                        closed ? 'opacity-55' : ''
                      }`}
                    >
                      <span className={`min-w-0 text-[13.5px] [overflow-wrap:anywhere] ${closed ? 'text-[#737373] line-through decoration-[#A1A1A1]' : ''}`}>
                        {r.s} <span className="font-brand-mono text-[11px] text-[#737373]">{r.p}</span> {r.o}
                      </span>
                      <span className="flex items-center gap-2">
                        {r.note && (justClosed || (isNew && r.closed === undefined)) && (
                          <span className="text-[12px] text-[#737373]">{r.note}</span>
                        )}
                        {justClosed ? (
                          <Badge icon={<History className="h-3 w-3" />} label="Superseded" tone="muted" />
                        ) : isNew && r.linked !== undefined ? (
                          <Badge icon={<GitMerge className="h-3 w-3" />} label="Linked" tone="signal" />
                        ) : isNew && step > 0 ? (
                          <Badge icon={<Plus className="h-3 w-3" />} label="New" tone="outline" />
                        ) : null}
                      </span>
                    </li>
                  )
                })}
              </ul>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}

// A link across documents is the thing this section is about, so it alone carries the signal tint.
const BADGE = {
  signal: 'bg-signal-tint text-signal-ink',
  outline: 'border border-[#E5E5E5] bg-white text-[#525252]',
  muted: 'bg-[#F0F0F0] text-[#737373]',
}

function Badge({ icon, label, tone }: { icon: React.ReactNode; label: string; tone: keyof typeof BADGE }) {
  return (
    <span
      className={`inline-flex items-center gap-1 rounded-full px-2 py-0.5 font-brand-mono text-[11px] uppercase tracking-[0.12em] ${BADGE[tone]}`}
    >
      {icon}
      {label}
    </span>
  )
}
