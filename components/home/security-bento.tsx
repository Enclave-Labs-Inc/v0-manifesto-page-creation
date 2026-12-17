'use client'

import Image from 'next/image'
import { useEffect, useState, type FocusEvent, type PointerEvent, type ReactNode } from 'react'
import { Lock } from 'lucide-react'
import Reveal, { SectionHeading } from './reveal'
import { useInView, usePrefersReducedMotion } from './use-in-view'

const EASE = 'ease-[cubic-bezier(0.23,1,0.32,1)]'

// Feeds the pointer position to .signal-spotlight. Mouse only: touch has no hover to light.
function trackSpotlight(e: PointerEvent<HTMLDivElement>) {
  if (e.pointerType !== 'mouse') return
  const el = e.currentTarget
  const r = el.getBoundingClientRect()
  el.style.setProperty('--mx', `${e.clientX - r.left}px`)
  el.style.setProperty('--my', `${e.clientY - r.top}px`)
}

function Card({
  title,
  body,
  children,
  className = '',
  delay = 0,
}: {
  title: string
  body: string
  children: ReactNode
  className?: string
  delay?: number
}) {
  return (
    <Reveal delay={delay} className={className}>
      <article className="flex h-full flex-col overflow-hidden rounded-[16px] border border-[#E5E5E5] bg-white">
        <div
          onPointerMove={trackSpotlight}
          className="signal-spotlight relative flex h-[300px] items-center justify-center overflow-hidden border-b border-[#EFEFEF] bg-[oklch(0.975_0_0)] p-6 sm:p-8"
        >
          {children}
        </div>
        <div className="flex-1 p-6 sm:p-7">
          <h3 className="font-brand text-[19px] font-medium tracking-[-0.02em] text-[#0A0A0A]">{title}</h3>
          <p className="mt-2 max-w-[52ch] text-[15px] leading-[1.6] text-[#525252]">{body}</p>
        </div>
      </article>
    </Reveal>
  )
}

/* ---------------------------------------------------------------- */
/* 1. Permissions travel with the data                               */
/* ---------------------------------------------------------------- */

const PEOPLE = [
  { id: 'dana', name: 'Dana', role: 'Compliance' },
  { id: 'sam', name: 'Sam', role: 'Support' },
] as const

const DOCS = [
  { name: 'Refund Policy v7.pdf', icon: '/brand/drive.svg', allowed: ['dana', 'sam'] },
  { name: 'Q2 Risk Review.pptx', icon: '/brand/drive.svg', allowed: ['dana'] },
  { name: '#support-escalations', icon: '/brand/slack.svg', allowed: ['dana', 'sam'] },
  { name: 'Board minutes, Q1', icon: '/brand/drive.svg', allowed: ['dana'] },
  { name: 'refund-rules.ts', icon: '/brand/github.svg', allowed: ['dana', 'sam'] },
]

function PermissionsDemo() {
  const [who, setWho] = useState<'dana' | 'sam'>('dana')
  const [touched, setTouched] = useState(false)
  const [ref, inView] = useInView<HTMLDivElement>({ once: false, margin: '0px' })
  const reduced = usePrefersReducedMotion()

  // Flip between the two people until someone picks one themselves.
  useEffect(() => {
    if (touched || !inView || reduced) return
    const id = setInterval(() => setWho((w) => (w === 'dana' ? 'sam' : 'dana')), 2800)
    return () => clearInterval(id)
  }, [touched, inView, reduced])

  return (
    <div ref={ref} className="w-full max-w-[420px]">
      <div className="relative grid grid-cols-2 rounded-full border border-[#E5E5E5] bg-white p-1 text-[13px]">
        <span
          aria-hidden
          className={`absolute inset-y-1 left-1 w-[calc(50%-4px)] rounded-full bg-[#0A0A0A] transition-transform duration-[260ms] ${EASE}`}
          style={{ transform: who === 'dana' ? 'translateX(0)' : 'translateX(100%)' }}
        />
        {PEOPLE.map((p) => (
          <button
            key={p.id}
            type="button"
            onClick={() => {
              setTouched(true)
              setWho(p.id)
            }}
            aria-pressed={who === p.id}
            className={`relative z-10 rounded-full py-1.5 font-medium transition-[color,transform] duration-200 ${EASE} active:scale-[0.97] ${
              who === p.id ? 'text-white' : 'text-[#525252]'
            }`}
          >
            Asking as {p.name} <span className="opacity-60">· {p.role}</span>
          </button>
        ))}
      </div>

      <ul className="mt-4 space-y-1.5">
        {DOCS.map((doc) => {
          const ok = doc.allowed.includes(who)
          return (
            <li
              key={doc.name}
              className="flex items-center gap-3 rounded-[8px] border border-[#EFEFEF] bg-white px-3 py-2"
            >
              <Image src={doc.icon} alt="" width={14} height={14} className="opacity-70 brightness-0" />
              <span
                className={`flex-1 truncate text-[13px] text-[#171717] transition-[filter,opacity] duration-300 ${EASE}`}
                style={{ filter: ok ? 'blur(0)' : 'blur(5px)', opacity: ok ? 1 : 0.5 }}
              >
                {doc.name}
              </span>
              <span
                className={`inline-flex items-center gap-1 font-brand-mono text-[11px] uppercase tracking-[0.1em] transition-colors duration-300 ${
                  ok ? 'text-[#0A0A0A]' : 'text-signal-ink'
                }`}
              >
                {ok ? 'Searchable' : (
                  <>
                    <Lock className="h-3 w-3" strokeWidth={2} /> Filtered
                  </>
                )}
              </span>
            </li>
          )
        })}
      </ul>
    </div>
  )
}

/* ---------------------------------------------------------------- */
/* 2. Every answer shows its receipts                                */
/* ---------------------------------------------------------------- */

const RECEIPTS = [
  { n: 1, source: 'Org chart · HR system', quote: 'Vendor Risk: P. Krishnan (owner), effective 3 Mar' },
  { n: 2, source: '#risk-committee · Slack', quote: 'Handing vendor risk to Priya from next week.' },
]

function Citation({ n, linked }: { n: number; linked: boolean }) {
  const { source, quote } = RECEIPTS[n - 1]
  return (
    <span className="group relative inline-block">
      <button
        type="button"
        className="relative mx-0.5 inline-flex h-[18px] min-w-[18px] -translate-y-[2px] items-center justify-center rounded-[4px] bg-signal-tint px-1 font-brand-mono text-[11px] font-medium text-signal-ink transition-transform duration-[140ms] active:scale-[0.97]"
        aria-label={`Source ${n}: ${source}`}
      >
        {n}
        {/* Drawn when the matching source chip below is hovered or focused: 180ms in, 120ms out. */}
        <span
          aria-hidden
          data-on={linked}
          className="pointer-events-none absolute inset-x-0 -bottom-[3px] h-px bg-signal [clip-path:inset(0_100%_0_0)] transition-[clip-path] duration-[120ms] data-[on=true]:[clip-path:inset(0)] data-[on=true]:duration-[180ms]"
        />
      </button>
      {/* Grows out of its chip, not out of the middle of the card. */}
      <span
        role="tooltip"
        className={`pointer-events-none absolute bottom-[calc(100%+8px)] left-1/2 z-20 -ml-[115px] w-[230px] origin-bottom scale-[0.96] rounded-[10px] border border-[#E5E5E5] bg-white p-3 text-left opacity-0 shadow-[0_18px_40px_-12px_oklch(0.2_0_0/0.25)] transition-[opacity,transform] duration-[180ms] ${EASE} group-focus-within:scale-100 group-focus-within:opacity-100 [@media(hover:hover)]:group-hover:scale-100 [@media(hover:hover)]:group-hover:opacity-100`}
      >
        <span className="block font-brand-mono text-[11px] uppercase tracking-[0.12em] text-[#737373]">{source}</span>
        <span className="mt-1.5 block text-[13px] leading-[1.5] text-[#171717]">“{quote}”</span>
      </span>
    </span>
  )
}

function CitationsDemo() {
  const [linked, setLinked] = useState<number | null>(null)

  // Hover is fine-pointer only (touch has no hover); keyboard focus links too, mouse-click focus does not.
  const chipProps = (n: number) => ({
    onPointerEnter: (e: PointerEvent<HTMLButtonElement>) => e.pointerType === 'mouse' && setLinked(n),
    onPointerLeave: () => setLinked((l) => (l === n ? null : l)),
    onFocus: (e: FocusEvent<HTMLButtonElement>) => e.currentTarget.matches(':focus-visible') && setLinked(n),
    onBlur: () => setLinked((l) => (l === n ? null : l)),
  })

  return (
    <div className="w-full max-w-[440px] rounded-[12px] border border-[#E5E5E5] bg-white p-5">
      <p className="text-[13px] text-[#737373]">Who owns the vendor risk review?</p>
      <p className="mt-3 text-[15.5px] leading-[1.75] text-[#0A0A0A]">
        Priya Krishnan owns it as of March
        <Citation n={1} linked={linked === 1} />
        , taking over from Diane Xu
        <Citation n={2} linked={linked === 2} />
        .
      </p>
      <ul className="mt-3 flex flex-wrap gap-1.5">
        {RECEIPTS.map((r) => (
          <li key={r.n}>
            <button
              type="button"
              {...chipProps(r.n)}
              className="inline-flex h-7 items-center gap-1.5 rounded-[8px] border border-[#EFEFEF] bg-white px-2 text-[12px] text-[#404040] transition-transform duration-[140ms] active:scale-[0.97]"
            >
              <span className="font-brand-mono text-[11px] text-[#737373]">{r.n}</span>
              {r.source}
            </button>
          </li>
        ))}
      </ul>
      <p className="mt-4 flex items-center gap-2 border-t border-[#EFEFEF] pt-3 font-brand-mono text-[11px] uppercase tracking-[0.12em] text-[#737373]">
        Hover a source to see the exact line
      </p>
    </div>
  )
}

/* ---------------------------------------------------------------- */
/* 3. The index lives in your bucket                                 */
/* ---------------------------------------------------------------- */

function PerimeterDiagram() {
  const nodes = [
    { x: 95, y: 80, label: 'Object storage', sub: 'Index shards' },
    { x: 255, y: 80, label: 'Enclave app', sub: 'One process' },
    { x: 95, y: 180, label: 'KMS', sub: 'Your keys' },
    { x: 255, y: 180, label: 'Postgres', sub: 'ACLs, audit log' },
  ]
  const paths = ['M155 82 H195', 'M195 182 H155', 'M255 106 V158', 'M95 158 V106']

  return (
    <svg viewBox="0 0 470 250" className="w-full max-w-[520px]" role="img" aria-label="Everything runs inside your cloud account; Enclave Labs has no path in">
      {/* The perimeter is the boundary the whole card is about, so it carries the accent. */}
      <rect x="10" y="14" width="330" height="222" rx="14" fill="white" className="stroke-signal" strokeWidth="1.25" strokeDasharray="5 5" />
      <text x="26" y="36" className="fill-[#666666] font-brand-mono text-[11px] uppercase tracking-[0.14em]">Your AWS account</text>

      {paths.map((d, i) => (
        <g key={d}>
          <path id={`perim-${i}`} d={d} stroke="#D4D4D4" strokeWidth="1.25" fill="none" />
          <circle r="2.6" className="home-packet fill-[#0A0A0A]">
            <animateMotion dur={`${1.8 + i * 0.35}s`} repeatCount="indefinite" begin={`${i * 0.4}s`}>
              <mpath href={`#perim-${i}`} />
            </animateMotion>
          </circle>
        </g>
      ))}

      {nodes.map((n) => (
        <g key={n.label} transform={`translate(${n.x - 60} ${n.y - 22})`}>
          <rect width="120" height="48" rx="8" fill="oklch(0.975 0 0)" stroke="#E5E5E5" />
          <text x="12" y="20" className="fill-[#0A0A0A] text-[11px] font-medium">{n.label}</text>
          <text x="12" y="35" className="fill-[#737373] font-brand-mono text-[11px]">{n.sub}</text>
        </g>
      ))}

      {/* Outside the perimeter: the vendor, with no way in. */}
      <g transform="translate(372 108)">
        <rect width="88" height="48" rx="8" fill="oklch(0.975 0 0)" stroke="#E5E5E5" strokeDasharray="3 3" />
        <text x="12" y="20" className="fill-[#8F8F8F] text-[11px] font-medium">Enclave Labs</text>
        <text x="12" y="35" className="fill-[#A1A1A1] font-brand-mono text-[11px]">No access</text>
      </g>
      <path d="M372 132 H352" stroke="#D4D4D4" strokeWidth="1.25" strokeDasharray="3 3" />
      <path d="M346 126 l8 12 M354 126 l-8 12" stroke="#0A0A0A" strokeWidth="1.5" />
    </svg>
  )
}

/* ---------------------------------------------------------------- */
/* 4. Every query is on the record                                   */
/* ---------------------------------------------------------------- */

const ASKERS = ['dana.okafor', 'sam.reyes', 'p.krishnan', 'ops-agent', 't.blake']
function hash(seed: number) {
  let x = (seed * 2654435761) >>> 0
  let out = ''
  for (let i = 0; i < 8; i++) {
    x = (x * 1103515245 + 12345) >>> 0
    out += (x >>> 24).toString(16).padStart(2, '0').slice(0, 1)
  }
  return out
}

function AuditDemo() {
  const [ref, inView] = useInView<HTMLDivElement>({ once: false, margin: '0px' })
  const reduced = usePrefersReducedMotion()
  const [head, setHead] = useState(4)

  useEffect(() => {
    if (!inView || reduced) return
    const id = setInterval(() => setHead((h) => h + 1), 2200)
    return () => clearInterval(id)
  }, [inView, reduced])

  const rows = [0, 1, 2, 3].map((k) => head - k)

  return (
    <div ref={ref} className="w-full max-w-[380px] space-y-2">
      {rows.map((n, i) => (
        <div
          key={n}
          className={`${i === 0 ? 'home-slot-in' : ''} flex items-center gap-3 rounded-[8px] border border-[#EFEFEF] bg-white px-3 py-2.5 font-brand-mono text-[11px]`}
          style={{ opacity: 1 - i * 0.18 }}
        >
          <span className="text-[#737373]">#{String(1040 + n).padStart(5, '0')}</span>
          <span className="flex-1 truncate text-[#171717]">{ASKERS[n % ASKERS.length]}</span>
          <span className="text-[#737373]">
            {hash(n)}…{hash(n + 97).slice(0, 4)}
          </span>
        </div>
      ))}
      <p className="pt-1 text-center font-brand-mono text-[11px] uppercase tracking-[0.12em] text-[#0A0A0A]">
        Chain verified
      </p>
    </div>
  )
}

/* ---------------------------------------------------------------- */
/* 5. Use the model you already trust                                */
/* ---------------------------------------------------------------- */

const MODELS = [
  { name: 'Amazon Bedrock', note: 'In your account' },
  { name: 'Azure OpenAI', note: 'In your tenant' },
  { name: 'Vertex AI', note: 'In your project' },
  { name: 'Local models', note: 'On your GPUs · next' },
]

function ModelsDemo() {
  return (
    <ul className="grid w-full max-w-[380px] grid-cols-2 gap-2">
      {MODELS.map((m, i) => (
        <li
          key={m.name}
          className={`rounded-[10px] border px-3.5 py-3 ${
            i === 0 ? 'border-[#0A0A0A] bg-white shadow-[0_8px_24px_-12px_oklch(0.2_0_0/0.3)]' : 'border-[#E5E5E5] bg-white'
          }`}
        >
          <p className="text-[13px] font-medium text-[#0A0A0A]">{m.name}</p>
          <p className="mt-0.5 font-brand-mono text-[11px] uppercase tracking-[0.08em] text-[#737373]">{m.note}</p>
        </li>
      ))}
    </ul>
  )
}

/* ---------------------------------------------------------------- */
/* 6. Reads the scans too                                            */
/* ---------------------------------------------------------------- */

function ScribeDemo() {
  const fields = [
    ['Handwriting', 'EU refunds → 30 days'],
    ['Signature', 'Risk Committee'],
    ['Table', '4 line items · €48,200'],
  ]
  return (
    <div className="flex w-full max-w-[420px] items-center gap-5">
      <div className="relative h-[180px] w-[136px] shrink-0 -rotate-2 overflow-hidden rounded-[4px] border border-[#E5E5E5] bg-[#F4F4F4] p-4 shadow-[0_14px_30px_-14px_oklch(0.2_0_0/0.35)]">
        {[70, 92, 60, 84, 48, 76, 66].map((w, i) => (
          <div key={i} className="mb-3 h-[5px] rounded-full bg-[#A1A1A1]/50" style={{ width: `${w}%` }} />
        ))}
        <div
          aria-hidden
          className="home-scan absolute inset-x-0 top-3 h-[2px] bg-[#0A0A0A] shadow-[0_0_14px_2px_rgba(10,10,10,0.25)]"
          style={{ ['--scan-distance' as string]: '150px' }}
        />
      </div>
      <ul className="min-w-0 flex-1 space-y-2">
        {fields.map(([k, v]) => (
          <li key={k} className="rounded-[8px] border border-[#EFEFEF] bg-white px-3 py-2">
            <p className="font-brand-mono text-[11px] uppercase tracking-[0.12em] text-[#0A0A0A]">{k}</p>
            <p className="truncate text-[12.5px] text-[#171717]">{v}</p>
          </li>
        ))}
      </ul>
    </div>
  )
}

export default function SecurityBento() {
  return (
    <section id="security" className="bg-[#FAFAFA] pb-28 sm:pb-36">
      <div className="mx-auto max-w-[1240px] px-5 sm:px-10">
        <SectionHeading
          eyebrow="Built for the security review"
          title="Designed for teams whose security team reads the code."
          muted="Because yours will."
          body="Enclave fits inside the controls you already have. Nothing new to trust, nothing copied into someone else’s cloud."
        />

        <div className="mt-14 grid gap-4 md:grid-cols-6">
          <Card
            className="md:col-span-3"
            title="Permissions travel with the data"
            body="Access rules sync from every source and filter results before search runs, not after. Nobody sees anything they couldn’t already open."
          >
            <PermissionsDemo />
          </Card>
          <Card
            className="md:col-span-3"
            delay={60}
            title="Every answer shows its receipts"
            body="Each claim links to the line it came from. When the evidence is thin, Enclave says so instead of guessing."
          >
            <CitationsDemo />
          </Card>
          <Card
            className="md:col-span-4"
            title="The index lives in your bucket"
            body="A Rust shard store keeps the index in your own object storage, with memory only as a cache. Your keys, your database, your logs. Enclave staff are kept out of your key policy."
          >
            <PerimeterDiagram />
          </Card>
          <Card
            className="md:col-span-2"
            delay={60}
            title="Every query is on the record"
            body="A tamper-evident audit record for every question, human or agent."
          >
            <AuditDemo />
          </Card>
          <Card
            className="md:col-span-2"
            title="Use the model you already trust"
            body="Point Enclave at the model your company has approved. Switch when the next one ships."
          >
            <ModelsDemo />
          </Card>
          <Card
            className="md:col-span-4"
            delay={60}
            title="Reads the scans, too"
            body="Enclave Scribe is our self-hosted document model for scans, stamps, handwriting and multilingual text, so paper records stop being a blind spot. Currently in training."
          >
            <ScribeDemo />
          </Card>
        </div>
      </div>
    </section>
  )
}
