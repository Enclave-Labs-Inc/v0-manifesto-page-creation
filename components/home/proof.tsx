'use client'

import Link from 'next/link'
import { useEffect, useRef, useState } from 'react'
import { ArrowUpRight, Check, Copy } from 'lucide-react'
import Reveal, { SectionHeading } from './reveal'
import { useInView, usePrefersReducedMotion } from './use-in-view'

// Figures come straight from the v0.0.1 retrieval benchmark report.
const STATS: { value: number; prefix: string; suffix: string; label: string; count: boolean }[] = [
  { value: 13, prefix: '~', suffix: ' KB', label: 'read per query at scale', count: true },
  { value: 1, prefix: '<', suffix: ' ms', label: 'warm query latency', count: false },
  { value: 1_000_000, prefix: '', suffix: '', label: 'chunks, tested on real AWS S3', count: true },
]

// Counts the last 15% only: a full run from zero reads as a slot machine, the tail reads as "measured".
// Renders the true value first (SSR, no-JS, crawlers), then drops to 85% on the frame the stat reveals.
function CountUp({ to, run }: { to: number; run: boolean }) {
  const reduced = usePrefersReducedMotion()
  const [n, setN] = useState(to)
  const done = useRef(false)

  useEffect(() => {
    if (!run || reduced || done.current) return
    const from = Math.round(to * 0.85)
    let raf = 0
    const start = performance.now()
    const tick = (now: number) => {
      const t = Math.min(1, (now - start) / 900)
      setN(Math.round(from + (to - from) * (1 - Math.pow(1 - t, 3))))
      if (t < 1) raf = requestAnimationFrame(tick)
      else done.current = true
    }
    raf = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf)
  }, [run, to, reduced])

  return <span className="tabular-nums">{n.toLocaleString('en-US')}</span>
}

function InstallCard() {
  const [copied, setCopied] = useState(false)
  const copy = async () => {
    try {
      await navigator.clipboard.writeText('pip install enclave-ontos')
      setCopied(true)
      setTimeout(() => setCopied(false), 1600)
    } catch {
      /* Clipboard can be blocked; the command is still visible to select. */
    }
  }

  return (
    <div className="on-dark overflow-hidden rounded-[14px] border border-[#222222] bg-[#111111] font-brand-mono text-[13px] text-[#A1A1A1] shadow-[0_30px_80px_-30px_oklch(0.1_0_0/0.6)]">
      <div className="flex items-center justify-between border-b border-[#222222] px-4 py-3">
        <span className="text-[11px] uppercase tracking-[0.14em] text-[#8F8F8F]">Ontos · Apache-2.0</span>
        <button
          type="button"
          onClick={copy}
          className="inline-flex items-center gap-1.5 rounded-[6px] border border-[#2A2A2A] px-2 py-1 text-[11px] text-[#EDEDED] transition-[transform,background-color] duration-150 [@media(hover:hover)]:hover:bg-[#1A1A1A] active:scale-[0.97]"
          aria-label="Copy install command"
        >
          <span className="relative h-3.5 w-3.5">
            <Copy
              className="absolute inset-0 h-3.5 w-3.5 transition-[opacity,transform,filter] duration-200"
              style={{ opacity: copied ? 0 : 1, transform: copied ? 'scale(0.8)' : 'scale(1)', filter: copied ? 'blur(2px)' : 'blur(0)' }}
              strokeWidth={2}
            />
            <Check
              className="absolute inset-0 h-3.5 w-3.5 text-[#EDEDED] transition-[opacity,transform,filter] duration-200"
              style={{ opacity: copied ? 1 : 0, transform: copied ? 'scale(1)' : 'scale(0.8)', filter: copied ? 'blur(0)' : 'blur(2px)' }}
              strokeWidth={2.4}
            />
          </span>
          {copied ? 'Copied' : 'Copy'}
        </button>
      </div>
      <pre className="overflow-x-auto p-5 leading-[1.9]">
        <span className="text-[#666666]">$ </span>
        <span className="text-[#EDEDED]">pip install enclave-ontos</span>
        {'\n'}
        <span className="text-[#666666]">$ </span>
        <span className="text-[#EDEDED]">ontos ingest --source-dir ./corpus --pdf-backend pypdf</span>
        {'\n'}
        <span className="text-[#666666]"># local PDF parsing and a local model by default: no network calls</span>
        {'\n'}
        <span className="text-[#666666]">$ </span>
        <span className="text-[#EDEDED]">ontos serve</span>
        {'\n'}
        <span className="text-[#666666]">$ </span>
        <span className="text-[#EDEDED]">ontos audit verify</span>
        {'\n'}
        <span className="text-[#EDEDED]">✓ audit chain intact</span>
      </pre>
    </div>
  )
}

export default function Proof() {
  const [ref, inView] = useInView<HTMLDivElement>()

  return (
    <section className="bg-[#FAFAFA] py-28 sm:py-36">
      <div className="mx-auto max-w-[1240px] px-5 sm:px-10">
        <SectionHeading
          eyebrow="Measure in public"
          title="Trust is earned with numbers,"
          muted="not adjectives."
          body="We publish our benchmarks, including the bug we caught and the claim we had to retire. The engine underneath is open, so anyone can check the guarantees."
        />

        <div ref={ref} className="mt-14 grid border-y border-[#E5E5E5] sm:grid-cols-3">
          {STATS.map((s, i) => (
            <Reveal
              key={s.label}
              delay={i * 70}
              className={`py-9 sm:px-8 ${i > 0 ? 'border-t border-[#E5E5E5] sm:border-l sm:border-t-0' : 'sm:pl-0'}`}
            >
              <p className="relative font-brand text-[clamp(2.8rem,5.5vw,4.4rem)] font-medium leading-none tracking-[-0.045em] text-[#0A0A0A] tabular-nums">
                {s.prefix}
                {s.count ? <CountUp to={s.value} run={inView} /> : s.value}
                <span className="text-[#8F8F8F]">{s.suffix}</span>
                {/* The headline number gets the section's one red mark, drawn in as the count lands. */}
                {i === 0 && (
                  <span
                    aria-hidden
                    className="absolute -bottom-2.5 left-0 h-[2px] w-10 origin-left bg-signal transition-transform delay-300 duration-[900ms] ease-[cubic-bezier(0.23,1,0.32,1)] motion-reduce:transition-none"
                    style={{ transform: inView ? 'scaleX(1)' : 'scaleX(0)' }}
                  />
                )}
              </p>
              <p className="mt-4 text-[15px] text-[#525252]">{s.label}</p>
            </Reveal>
          ))}
        </div>

        <div className="mt-14 grid items-center gap-10 lg:grid-cols-[1fr_1.1fr]">
          <Reveal className="min-w-0">
            <h3 className="font-brand text-[clamp(1.5rem,2.4vw,2rem)] font-medium leading-[1.15] tracking-[-0.025em] text-[#0A0A0A]">
              Don’t take our word for it. Run the graph layer yourself.
            </h3>
            <p className="mt-4 max-w-[48ch] text-[15.5px] leading-[1.65] text-[#525252]">
              Ontos, the knowledge-graph layer behind Enclave, is open source. Every fact keeps its source,
              nothing is overwritten, and every query is written to a tamper-evident audit chain.
            </p>
            <div className="mt-7 flex flex-wrap gap-x-6 gap-y-3 text-[14.5px] font-medium">
              <Link href="/releases/sovereign-search-at-scale" className="signal-link group inline-flex items-center gap-1.5 text-[#0A0A0A]">
                Read the benchmark report
                <ArrowUpRight className="h-4 w-4 transition-transform duration-200 ease-out [@media(hover:hover)]:group-hover:-translate-y-0.5 [@media(hover:hover)]:group-hover:translate-x-0.5" strokeWidth={2} />
              </Link>
              <a href="https://github.com/Enclave-Labs-Inc/Ontos" className="signal-link group inline-flex items-center gap-1.5 text-[#0A0A0A]">
                Ontos on GitHub
                <ArrowUpRight className="h-4 w-4 transition-transform duration-200 ease-out [@media(hover:hover)]:group-hover:-translate-y-0.5 [@media(hover:hover)]:group-hover:translate-x-0.5" strokeWidth={2} />
              </a>
            </div>
          </Reveal>
          <Reveal delay={80} className="min-w-0">
            <InstallCard />
          </Reveal>
        </div>
      </div>
    </section>
  )
}
