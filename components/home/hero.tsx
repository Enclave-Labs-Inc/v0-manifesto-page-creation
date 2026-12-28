'use client'

import Link from 'next/link'
import {
  AnimatePresence,
  motion,
  useMotionTemplate,
  useMotionValue,
  useReducedMotion,
  useSpring,
} from 'motion/react'
import { useId, useState, type PointerEvent } from 'react'
import { ArrowRight, ArrowUpRight, Lock, ShieldCheck } from 'lucide-react'

const BOOK_DEMO = 'https://cal.com/shashank-bhardwaj-fwmii1/30min'
const EASE: [number, number, number, number] = [0.16, 1, 0.3, 1]

const TELEMETRY = [
  { value: '~13 KB', label: 'read / query at 1M chunks' },
  { value: '0.96 ms', label: 'warm p50 on AWS S3' },
  { value: 'Apache-2.0', label: 'Ontos core' },
  { value: '0 outbound', label: 'data egress' },
] as const

type Source = { n: number; name: string; state: 'cleared' | 'blocked' }

type Scenario = {
  id: string
  tab: string
  rules: string
  question: string
  answer: string
  cites: [number, number]
  sources: Source[]
  blocked: string
}

const SCENARIOS: Scenario[] = [
  {
    id: 'finance',
    tab: 'Finance',
    rules: 'Refund policy',
    question: 'What changed in our EU refund policy this quarter, and who signed off?',
    answer:
      'The EU refund window moved from 14 to 30 days on 2 March. The Risk Committee approved it on 26 February.',
    cites: [1, 2],
    sources: [
      { n: 1, name: 'Refund Policy v7.pdf', state: 'cleared' },
      { n: 2, name: '#risk-committee', state: 'cleared' },
      { n: 3, name: 'Board minutes', state: 'blocked' },
    ],
    blocked: 'Board minutes skipped: denied before search.',
  },
  {
    id: 'defense',
    tab: 'Defense',
    rules: 'ITAR · CMMC',
    question: 'Which program documents still reference revision C of the export-controlled spec?',
    answer:
      'Revision C is still cited in the PLM export pack. The engineering wiki note for the program still references it.',
    cites: [1, 2],
    sources: [
      { n: 1, name: 'PLM exports', state: 'cleared' },
      { n: 2, name: 'Engineering wiki', state: 'cleared' },
      { n: 3, name: 'Contract library', state: 'blocked' },
    ],
    blocked: 'Contract library skipped: denied before search.',
  },
  {
    id: 'healthcare',
    tab: 'Healthcare',
    rules: 'HIPAA',
    question: 'What is our current prior-authorization policy for outpatient MRI on the Midwest plan?',
    answer:
      'The Midwest plan requires prior authorization for outpatient MRI under the current policy. The clinical guideline lists the same requirement.',
    cites: [1, 2],
    sources: [
      { n: 1, name: 'Policy PDFs', state: 'cleared' },
      { n: 2, name: 'Clinical guidelines', state: 'cleared' },
      { n: 3, name: 'Payer contracts', state: 'blocked' },
    ],
    blocked: 'Payer contracts skipped: denied before search.',
  },
]

function Crosshair({ className }: { className: string }) {
  return (
    <span aria-hidden className={`pointer-events-none absolute h-[11px] w-[11px] ${className}`}>
      <span className="absolute left-1/2 top-0 h-full w-px -translate-x-1/2 bg-white/35" />
      <span className="absolute left-0 top-1/2 h-px w-full -translate-y-1/2 bg-white/35" />
    </span>
  )
}

function Cite({ n }: { n: number }) {
  return (
    <span className="relative ml-[3px] inline-flex h-[15px] min-w-[15px] items-center justify-center rounded-[3px] bg-[#E0312B]/15 px-[3px] align-[0.28em] font-brand-mono text-[10.5px] font-medium leading-none text-[#F0A8A4]">
      <span className="sr-only">source </span>
      {n}
    </span>
  )
}

function BoundaryConsole() {
  const reduce = useReducedMotion()
  const tabId = useId()
  const [active, setActive] = useState(0)
  const [spot, setSpot] = useState({ x: 50, y: 20 })
  const scenario = SCENARIOS[active]

  const onMove = (e: PointerEvent<HTMLDivElement>) => {
    if (e.pointerType !== 'mouse' || reduce) return
    const r = e.currentTarget.getBoundingClientRect()
    setSpot({
      x: ((e.clientX - r.left) / r.width) * 100,
      y: ((e.clientY - r.top) / r.height) * 100,
    })
  }

  return (
    <div
      onPointerMove={onMove}
      className="on-dark relative overflow-hidden rounded-[14px] border border-white/[0.1] bg-[#101216] text-[#EDEDED] shadow-[0_0_0_1px_rgb(255_255_255/0.03)_inset,0_30px_80px_-36px_rgb(0_0_0/0.85)]"
      style={{
        backgroundImage: reduce
          ? undefined
          : `radial-gradient(280px circle at ${spot.x}% ${spot.y}%, rgb(255 255 255 / 0.07), transparent 58%)`,
      }}
    >
      <div className="flex items-center justify-between border-b border-white/[0.08] px-4 py-2.5">
        <span className="font-brand-mono text-[11px] uppercase tracking-[0.16em] text-[#A1A1A1]">Ask Enclave</span>
        <span className="inline-flex items-center gap-1.5 font-brand-mono text-[11px] text-[#A1A1A1]">
          <span aria-hidden className="signal-dot" />
          live boundary
        </span>
      </div>

      <div role="tablist" aria-label="Ask Enclave scenarios" className="flex gap-1 border-b border-white/[0.08] p-1.5">
        {SCENARIOS.map((item, i) => {
          const on = i === active
          return (
            <button
              key={item.id}
              type="button"
              role="tab"
              id={`${tabId}-tab-${item.id}`}
              aria-selected={on}
              aria-controls={`${tabId}-panel`}
              onClick={() => setActive(i)}
              className={`relative flex-1 rounded-[8px] px-2 py-2 font-brand-mono text-[11px] uppercase tracking-[0.12em] transition-colors duration-150 ${
                on ? 'text-white' : 'text-[#8F8F8F] [@media(hover:hover)]:hover:text-[#D4D4D4]'
              }`}
            >
              {on && (
                <motion.span
                  layoutId="hero-console-tab"
                  className="absolute inset-0 rounded-[8px] bg-white/[0.08] shadow-[inset_0_0_0_1px_rgb(255_255_255/0.08)]"
                  transition={reduce ? { duration: 0 } : { type: 'spring', stiffness: 420, damping: 34 }}
                />
              )}
              <span className="relative z-[1]">{item.tab}</span>
            </button>
          )
        })}
      </div>

      <div
        role="tabpanel"
        id={`${tabId}-panel`}
        aria-labelledby={`${tabId}-tab-${scenario.id}`}
        className="min-h-[292px] px-4 pb-4 pt-4"
      >
        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={scenario.id}
            initial={reduce ? false : { opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={reduce ? undefined : { opacity: 0, y: -6 }}
            transition={{ duration: reduce ? 0 : 0.28, ease: EASE }}
          >
            <p className="font-brand-mono text-[10.5px] uppercase tracking-[0.16em] text-[#8F8F8F]">{scenario.rules}</p>
            <p className="mt-2 text-[14.5px] font-medium leading-[1.45] tracking-[-0.015em] text-white">
              {scenario.question}
            </p>
            <p className="mt-3 text-[13.5px] leading-[1.6] text-[#C8C8C8]">
              {scenario.answer.split(/(?<=\.)\s+/).map((sentence, i) => (
                <span key={sentence}>
                  {i > 0 ? ' ' : null}
                  {sentence.replace(/\.$/, '')}
                  {scenario.cites[i] ? <Cite n={scenario.cites[i]} /> : null}.
                </span>
              ))}
            </p>

            <div className="mt-4 rounded-[10px] border border-white/[0.08] bg-black/25 p-3">
              <p className="font-brand-mono text-[10.5px] uppercase tracking-[0.16em] text-[#8F8F8F]">
                Pre-search ACL boundary
              </p>
              <ul className="mt-2.5 space-y-1.5">
                {scenario.sources.map((source) => (
                  <li
                    key={source.name}
                    className="flex items-center justify-between gap-3 rounded-[7px] border border-white/[0.06] bg-white/[0.03] px-2.5 py-1.5"
                  >
                    <span className="flex min-w-0 items-center gap-2 text-[12.5px] text-[#E4E4E4]">
                      <span className="font-brand-mono text-[11px] text-[#8F8F8F]">{source.n}</span>
                      <span className="truncate">{source.name}</span>
                    </span>
                    {source.state === 'cleared' ? (
                      <span className="shrink-0 font-brand-mono text-[10.5px] uppercase tracking-[0.12em] text-[#D4D4D4]">
                        Cleared
                      </span>
                    ) : (
                      <span className="inline-flex shrink-0 items-center gap-1 font-brand-mono text-[10.5px] uppercase tracking-[0.12em] text-[#F0A8A4]">
                        <Lock className="h-3 w-3" strokeWidth={2} />
                        Denied
                      </span>
                    )}
                  </li>
                ))}
              </ul>
            </div>

            <p className="mt-3 flex items-start gap-1.5 text-[12px] leading-[1.45] text-[#A1A1A1]">
              <ShieldCheck className="mt-px h-3.5 w-3.5 shrink-0 text-[#EDEDED]" strokeWidth={2} />
              <span>{scenario.blocked}</span>
            </p>
          </motion.div>
        </AnimatePresence>
      </div>

      <div className="border-t border-white/[0.08] px-4 py-2.5 font-brand-mono text-[11px] uppercase tracking-[0.14em] text-[#8F8F8F]">
        ontos audit verify · chain intact
      </div>
    </div>
  )
}

export default function HomeHero() {
  const reduce = useReducedMotion()
  const rawX = useMotionValue(720)
  const rawY = useMotionValue(280)
  const x = useSpring(rawX, { stiffness: 90, damping: 22, mass: 0.4 })
  const y = useSpring(rawY, { stiffness: 90, damping: 22, mass: 0.4 })
  const specular = useMotionTemplate`radial-gradient(560px circle at ${x}px ${y}px, rgb(255 255 255 / 0.10), transparent 58%)`

  const onMove = (e: PointerEvent<HTMLElement>) => {
    if (reduce || e.pointerType !== 'mouse') return
    const r = e.currentTarget.getBoundingClientRect()
    rawX.set(e.clientX - r.left)
    rawY.set(e.clientY - r.top)
  }

  const rise = (delay: number) =>
    reduce
      ? { initial: false as const, animate: { opacity: 1, y: 0 } }
      : {
          initial: { opacity: 0, y: 18 },
          animate: { opacity: 1, y: 0 },
          transition: { duration: 0.7, delay, ease: EASE },
        }

  return (
    <section
      id="hero"
      onPointerMove={onMove}
      className="on-dark relative isolate flex min-h-[100svh] flex-col overflow-hidden bg-[#08090B] text-[#EDEDED]"
    >
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 opacity-80"
        style={{
          backgroundImage:
            'linear-gradient(to right, rgb(255 255 255 / 0.045) 1px, transparent 1px), linear-gradient(to bottom, rgb(255 255 255 / 0.045) 1px, transparent 1px)',
          backgroundSize: '72px 72px',
        }}
      />
      {reduce ? (
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(560px_circle_at_70%_30%,rgb(255_255_255/0.06),transparent_58%)]"
        />
      ) : (
        <motion.div aria-hidden className="pointer-events-none absolute inset-0" style={{ background: specular }} />
      )}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(80%_70%_at_50%_0%,transparent_40%,rgb(8_9_11/0.55)_100%)]"
      />

      <div className="relative mx-auto flex w-full max-w-[1240px] flex-1 flex-col px-5 pb-8 pt-[92px] sm:px-10 sm:pb-10 sm:pt-[108px]">
        <Crosshair className="left-5 top-[76px] sm:left-10 sm:top-[88px]" />
        <Crosshair className="right-5 top-[76px] sm:right-10 sm:top-[88px]" />
        <Crosshair className="bottom-6 left-5 sm:left-10" />
        <Crosshair className="bottom-6 right-5 sm:right-10" />

        <div className="grid flex-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="min-w-0 lg:col-span-7">
            <motion.p
              {...rise(0.04)}
              className="inline-flex items-center gap-2.5 font-brand-mono text-[11px] uppercase tracking-[0.2em] text-[#A1A1A1]"
            >
              <span aria-hidden className="h-[6px] w-[6px] bg-signal" />
              Sovereign AI · Your cloud · Your keys
            </motion.p>

            <h1 className="mt-5 text-balance text-[clamp(2.5rem,5vw,4.5rem)] leading-[0.94] tracking-[-0.03em] text-white">
              <motion.span {...rise(0.12)} className="block font-brand-serif font-normal">
                Frontier AI,
              </motion.span>
              <motion.span {...rise(0.22)} className="mt-1 block font-brand font-medium tracking-[-0.04em]">
                behind your walls.
              </motion.span>
            </h1>

            <motion.p
              {...rise(0.32)}
              className="mt-6 max-w-[46ch] text-[16.5px] leading-[1.55] text-[#B5B5B5] sm:text-[18px]"
            >
              The most valuable data never reaches the cloud. Enclave brings frontier&#8209;grade AI to defense, finance
              and healthcare on infrastructure you own, all the way to fully&nbsp;air&#8209;gapped.
            </motion.p>

            <motion.div
              {...rise(0.42)}
              className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3 max-sm:flex-col max-sm:items-start"
            >
              <a
                href={BOOK_DEMO}
                className="group inline-flex h-12 items-center gap-2 rounded-full bg-white px-6 text-[15px] font-medium text-[#0A0A0A] transition-[transform,background-color] duration-150 ease-out active:scale-[0.97] [@media(hover:hover)]:hover:bg-[#F0F0F0]"
              >
                Book a demo
                <ArrowUpRight
                  className="h-4 w-4 transition-transform duration-200 ease-out [@media(hover:hover)]:group-hover:-translate-y-0.5 [@media(hover:hover)]:group-hover:translate-x-0.5"
                  strokeWidth={2}
                />
              </a>
              <Link
                href="/demo"
                className="group inline-flex h-12 items-center gap-1.5 text-[15px] font-medium text-white/80 transition-[color,transform] duration-150 active:scale-[0.97] [@media(hover:hover)]:hover:text-white"
              >
                Watch the product demo
                <ArrowRight
                  className="h-4 w-4 transition-transform duration-200 ease-out [@media(hover:hover)]:group-hover:translate-x-0.5"
                  strokeWidth={2}
                />
              </Link>
            </motion.div>
          </div>

          <motion.div {...rise(0.28)} className="min-w-0 lg:col-span-5">
            <BoundaryConsole />
          </motion.div>
        </div>

        <motion.ul
          {...rise(0.5)}
          className="mt-10 grid grid-cols-2 gap-px overflow-hidden rounded-[10px] border border-white/[0.08] bg-white/[0.08] sm:grid-cols-4"
        >
          {TELEMETRY.map((item) => (
            <li key={item.label} className="bg-[#08090B] px-4 py-3.5">
              <p className="font-brand text-[18px] font-medium tracking-[-0.03em] text-white">{item.value}</p>
              <p className="mt-1 font-brand-mono text-[10.5px] uppercase tracking-[0.12em] text-[#8F8F8F]">{item.label}</p>
            </li>
          ))}
        </motion.ul>
      </div>
    </section>
  )
}
