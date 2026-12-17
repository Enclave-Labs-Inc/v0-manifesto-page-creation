'use client'

import Image from 'next/image'
import { useEffect, useRef, useState } from 'react'
import { Check, Lock, Search, ShieldCheck } from 'lucide-react'
import { useInView, usePrefersReducedMotion } from './use-in-view'

const QUESTION = 'What changed in our EU refund policy this quarter, and who signed off?'

const SOURCES = [
  { name: 'Refund Policy v7.pdf', meta: 'Google Drive · updated 2 Mar', icon: '/brand/drive.svg', hidden: false },
  { name: '#risk-committee', meta: 'Slack · thread from 26 Feb', icon: '/brand/slack.svg', hidden: false },
  { name: 'Board minutes, Q1', meta: 'Google Drive · restricted', icon: '/brand/drive.svg', hidden: true },
  { name: 'billing-service / terms.ts', meta: 'GitHub · merged 4 Mar', icon: '/brand/github.svg', hidden: false },
]

type Token = { text: string } | { cite: number }

const ANSWER: Token[] = [
  ...words('The EU refund window moved from 14 to 30 days on 2 March'),
  { cite: 1 },
  ...words('. The Risk Committee signed off on 26 February'),
  { cite: 2 },
  ...words(', and billing switched to the new terms on 4 March'),
  { cite: 3 },
  { text: '.' },
]

function words(text: string): Token[] {
  return text.split(/(?<= )/).map((w) => ({ text: w }))
}

type State = {
  typed: number
  sources: number
  filtered: boolean
  tokens: number
  done: boolean
  fading: boolean
}

const EMPTY: State = { typed: 0, sources: 0, filtered: false, tokens: 0, done: false, fading: false }
const FINAL: State = {
  typed: QUESTION.length,
  sources: SOURCES.length,
  filtered: true,
  tokens: ANSWER.length,
  done: true,
  fading: false,
}

export default function AskMockup() {
  const [ref, inView] = useInView<HTMLDivElement>({ once: false, margin: '0px' })
  const reduced = usePrefersReducedMotion()
  const [state, setState] = useState<State>(EMPTY)
  const visible = useRef(false)
  visible.current = inView

  useEffect(() => {
    if (reduced) {
      setState(FINAL)
      return
    }

    let cancelled = false
    // Sleeps only count while the window is on screen, so the script never
    // races ahead (or burns timers) while someone is reading another section.
    const sleep = async (ms: number) => {
      let left = ms
      while (left > 0 && !cancelled) {
        const step = Math.min(left, 120)
        await new Promise((r) => setTimeout(r, step))
        if (visible.current && !document.hidden) left -= step
      }
    }
    const set = (patch: Partial<State>) => !cancelled && setState((s) => ({ ...s, ...patch }))

    async function run() {
      while (!cancelled) {
        set({ ...EMPTY })
        await sleep(700)
        for (let i = 1; i <= QUESTION.length && !cancelled; i++) {
          set({ typed: i })
          await sleep(24)
        }
        await sleep(380)
        for (let i = 1; i <= SOURCES.length && !cancelled; i++) {
          set({ sources: i })
          await sleep(240)
        }
        await sleep(520)
        set({ filtered: true })
        await sleep(560)
        for (let i = 1; i <= ANSWER.length && !cancelled; i++) {
          set({ tokens: i })
          await sleep(42)
        }
        set({ done: true })
        await sleep(5600)
        set({ fading: true })
        await sleep(420)
      }
    }
    run()
    return () => {
      cancelled = true
    }
  }, [reduced])

  const typing = state.typed < QUESTION.length

  return (
    <div
      ref={ref}
      className="overflow-hidden rounded-[14px] border border-[#E5E5E5] bg-[#FCFCFC] shadow-[0_1px_2px_rgb(0_0_0/0.04),0_24px_48px_-16px_rgb(0_0_0/0.12),0_60px_120px_-40px_rgb(0_0_0/0.18)]"
    >
      {/* Window chrome */}
      <div className="flex h-11 items-center gap-3 border-b border-[#E5E5E5] bg-[oklch(0.975_0_0/0.9)] px-4">
        <div className="flex gap-1.5" aria-hidden>
          <span className="h-[11px] w-[11px] rounded-full bg-[#E5E5E5]" />
          <span className="h-[11px] w-[11px] rounded-full bg-[#E5E5E5]" />
          <span className="h-[11px] w-[11px] rounded-full bg-[#E5E5E5]" />
        </div>
        <div className="mx-auto flex h-7 items-center gap-2 rounded-[6px] border border-[#E5E5E5] bg-white px-3 font-brand-mono text-[11px] text-[#666666]">
          <Lock className="h-3 w-3" strokeWidth={2} />
          ask.enclave.internal
        </div>
        <div className="hidden items-center gap-2 font-brand-mono text-[10.5px] uppercase tracking-[0.12em] text-[#0A0A0A] sm:flex">
          <span className="home-pulse h-1.5 w-1.5 rounded-full bg-[#0A0A0A]" />
          Your AWS account
        </div>
      </div>

      <div className="grid md:grid-cols-[196px_1fr]">
        {/* Sidebar */}
        <aside className="hidden flex-col justify-between border-r border-[#EFEFEF] bg-[oklch(0.975_0_0/0.6)] p-4 md:flex">
          <div>
            <div className="flex items-center gap-2 px-2 text-[13px] font-semibold text-[#0A0A0A]">
              <Image src="/enclave_mark_transparent.svg" alt="" width={16} height={16} />
              Enclave
            </div>
            <nav className="mt-6 space-y-0.5 text-[13px]">
              {['Ask', 'History', 'Saved answers', 'Audit log', 'Connectors'].map((item, i) => (
                <div
                  key={item}
                  className={`rounded-[6px] px-2 py-1.5 ${
                    i === 0 ? 'bg-white font-medium text-[#0A0A0A] shadow-[0_1px_2px_oklch(0_0_0/0.06)]' : 'text-[#666666]'
                  }`}
                >
                  {item}
                </div>
              ))}
            </nav>
          </div>
          <div className="flex items-center gap-2.5 rounded-[8px] border border-[#E5E5E5] bg-white p-2">
            <span className="flex h-7 w-7 items-center justify-center rounded-full bg-[#0A0A0A] text-[11px] font-semibold text-white">
              DO
            </span>
            <div className="leading-tight">
              <p className="text-[12px] font-medium text-[#0A0A0A]">Dana Okafor</p>
              <p className="text-[11px] text-[#8F8F8F]">Compliance</p>
            </div>
          </div>
        </aside>

        {/* Main pane */}
        <div
          className="min-h-[440px] bg-white p-5 transition-opacity duration-[420ms] ease-out sm:p-7"
          style={{ opacity: state.fading ? 0 : 1 }}
        >
          <div className="flex items-start gap-3 rounded-[10px] border border-[#E5E5E5] bg-white px-4 py-3">
            <Search className="mt-[3px] h-4 w-4 shrink-0 text-[#8F8F8F]" strokeWidth={2} />
            <p className="min-h-[24px] text-[15px] leading-[1.55] text-[#0A0A0A]">
              {QUESTION.slice(0, state.typed)}
              {typing && (
                <span className="home-caret ml-px inline-block h-[17px] w-[2px] translate-y-[3px] bg-[#0A0A0A]" />
              )}
            </p>
          </div>

          {/* Sources */}
          <div className="mt-5">
            <p
              className="font-brand-mono text-[10.5px] uppercase tracking-[0.16em] text-[#8F8F8F] transition-opacity duration-300"
              style={{ opacity: state.sources > 0 ? 1 : 0 }}
            >
              {state.filtered
                ? 'Searched 4 sources · 1 hidden by your permissions'
                : 'Searching connected sources'}
            </p>
            <ul className="mt-3 grid gap-2 sm:grid-cols-2">
              {SOURCES.map((source, i) => {
                const shown = i < state.sources
                const locked = source.hidden && state.filtered
                return (
                  <li
                    key={source.name}
                    className="flex items-center gap-3 rounded-[8px] border border-[#EFEFEF] bg-[oklch(0.985_0_0)] px-3 py-2.5 transition-[opacity,transform] duration-500 ease-[cubic-bezier(0.23,1,0.32,1)]"
                    style={{
                      opacity: shown ? (locked ? 0.55 : 1) : 0,
                      transform: shown ? 'translateY(0)' : 'translateY(6px)',
                    }}
                  >
                    <Image src={source.icon} alt="" width={16} height={16} className="shrink-0 opacity-70 brightness-0" />
                    <div className="min-w-0 flex-1">
                      <p
                        className="truncate text-[12.5px] font-medium text-[#171717] transition-[filter] duration-500"
                        style={{ filter: locked ? 'blur(4px)' : 'blur(0)' }}
                      >
                        {source.name}
                      </p>
                      <p className="truncate text-[11px] text-[#8F8F8F]">
                        {locked ? 'Not shared with you' : source.meta}
                      </p>
                    </div>
                    {locked ? (
                      <Lock className="h-3.5 w-3.5 shrink-0 text-[#8F8F8F]" strokeWidth={2} />
                    ) : (
                      <Check
                        className="h-3.5 w-3.5 shrink-0 text-[#0A0A0A] transition-opacity duration-300"
                        style={{ opacity: state.filtered ? 1 : 0 }}
                        strokeWidth={2.4}
                      />
                    )}
                  </li>
                )
              })}
            </ul>
          </div>

          {/* Answer */}
          <div
            className="mt-6 transition-opacity duration-300"
            style={{ opacity: state.tokens > 0 ? 1 : 0 }}
          >
            <p className="font-brand-mono text-[10.5px] uppercase tracking-[0.16em] text-[#8F8F8F]">Answer</p>
            <p className="mt-2.5 text-[16px] leading-[1.7] text-[#0A0A0A] sm:text-[17px]">
              {ANSWER.slice(0, state.tokens).map((token, i) =>
                'cite' in token ? (
                  <span
                    key={i}
                    className="home-slot-in mx-0.5 inline-flex h-[18px] min-w-[18px] -translate-y-[2px] items-center justify-center rounded-[4px] bg-[#0A0A0A] px-1 font-brand-mono text-[10px] font-medium text-white"
                  >
                    {token.cite}
                  </span>
                ) : (
                  <span key={i}>{token.text}</span>
                ),
              )}
            </p>
          </div>

          <div
            className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-2 border-t border-[#EFEFEF] pt-4 font-brand-mono text-[10.5px] uppercase tracking-[0.12em] text-[#8F8F8F] transition-[opacity,transform] duration-500 ease-[cubic-bezier(0.23,1,0.32,1)]"
            style={{
              opacity: state.done ? 1 : 0,
              transform: state.done ? 'translateY(0)' : 'translateY(4px)',
            }}
          >
            <span className="inline-flex items-center gap-1.5 text-[#0A0A0A]">
              <ShieldCheck className="h-3.5 w-3.5" strokeWidth={2} />
              Confidence 0.94
            </span>
            <span>3 sources cited</span>
            <span>Model · your Bedrock</span>
            <span className="hidden sm:inline">Audit · 9c1e…4b04</span>
          </div>
        </div>
      </div>
    </div>
  )
}
