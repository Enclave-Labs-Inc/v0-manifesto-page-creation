'use client'

import Link from 'next/link'
import { useState } from 'react'
import { ArrowUpRight, Check, Copy } from 'lucide-react'
import Reveal, { SectionHeading } from './reveal'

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
  return (
    <section className="bg-[#FAFAFA] py-28 sm:py-36">
      <div className="mx-auto max-w-[1240px] px-5 sm:px-10">
        <SectionHeading
          eyebrow="Open tool in the stack"
          title="Ontos is a knowledge-graph layer,"
          muted="not the product."
          body="Enclave sells sovereign inference and governed applications on customer GPUs. Ontos is the open-source graph tool those applications can call."
        />

        <div className="mt-14 grid items-center gap-10 lg:grid-cols-[1fr_1.1fr]">
          <Reveal className="min-w-0">
            <h3 className="font-brand text-[clamp(1.5rem,2.4vw,2rem)] font-medium leading-[1.15] tracking-[-0.025em] text-[#0A0A0A]">
              Run the graph layer yourself.
            </h3>
            <p className="mt-4 max-w-[48ch] text-[15.5px] leading-[1.65] text-[#525252]">
              Ontos is open source under Apache-2.0. Source is at github.com/Enclave-Labs-Inc/Ontos.
              Every fact keeps its source, and every query is written to a tamper-evident audit chain.
            </p>
            <div className="mt-7 flex flex-wrap gap-x-6 gap-y-3 text-[14.5px] font-medium">
              <Link href="/ontos" className="signal-link group inline-flex items-center gap-1.5 text-[#0A0A0A]">
                Ontos overview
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
