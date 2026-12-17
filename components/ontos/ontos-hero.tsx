'use client'

import { useEffect, useState, type CSSProperties } from 'react'
import { ArrowRight, ArrowUpRight } from 'lucide-react'
import PageHeader from '@/components/home/page-header'
import { useInView } from '@/components/home/use-in-view'
import GraphCanvas, { edges, nodeLabel, paths } from './graph-canvas'
import { GITHUB_URL, WAITLIST_URL } from './links'
import { ARROW_NUDGE, PRIMARY_BUTTON, TEXT_LINK } from './styles'

const rise = (i: number) => ({ '--i': i }) as CSSProperties
const STEP_MS = 2800

export default function OntosHero() {
  const [active, setActive] = useState(0)
  const [auto, setAuto] = useState(true)
  const [ref, inView] = useInView<HTMLDivElement>({ once: false })

  useEffect(() => {
    if (!auto || !inView) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const t = window.setTimeout(() => setActive((a) => (a + 1) % paths.length), STEP_MS)
    return () => window.clearTimeout(t)
  }, [active, auto, inView])

  return (
    <section className="relative bg-[#FAFAFA]">
      <div className="mx-auto max-w-[1240px] px-5 pb-20 pt-[132px] sm:px-10 sm:pb-28 sm:pt-[156px]">
        <PageHeader
          eyebrow="Ontos · Private alpha"
          title="Give it your data."
          muted="It finds the connections."
          body="A hosted knowledge graph for your apps and agents, with the source behind every answer."
        >
          <div className="flex flex-wrap items-center gap-x-6 gap-y-3">
            <a href={WAITLIST_URL} className={PRIMARY_BUTTON}>
              Join the waitlist
              <ArrowUpRight
                className={`${ARROW_NUDGE} [@media(hover:hover)]:group-hover:-translate-y-0.5 [@media(hover:hover)]:group-hover:translate-x-0.5`}
                strokeWidth={2}
              />
            </a>
            <a href="#connections" className={TEXT_LINK}>
              See how it works
              <ArrowRight className={`${ARROW_NUDGE} [@media(hover:hover)]:group-hover:translate-x-0.5`} strokeWidth={2} />
            </a>
          </div>
          <a
            href={GITHUB_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-6 inline-flex h-8 max-w-full items-center gap-2.5 whitespace-nowrap rounded-full border border-[#E5E5E5] bg-white px-3.5 font-brand-mono text-[11px] uppercase tracking-[0.14em] text-[#525252] transition-[transform,border-color] duration-150 ease-out active:scale-[0.97] [@media(hover:hover)]:hover:border-[#D4D4D4]"
          >
            <span aria-hidden className="signal-dot" />
            Engine is open source
            {/* The licence drops below sm so the single-line pill fits a 360px viewport. */}
            <span className="hidden sm:inline">· Apache-2.0</span>
            <span className="text-[#0A0A0A]">· GitHub</span>
          </a>
        </PageHeader>

        {/* The graph in a hairline card, with the traversal it is drawing spelled out beside it. */}
        <div
          ref={ref}
          className="home-rise mt-14 grid overflow-hidden rounded-[16px] border border-[#E5E5E5] bg-white shadow-[0_1px_2px_rgb(0_0_0/0.04),0_40px_100px_-50px_rgb(10_20_30/0.3)] sm:mt-16 lg:grid-cols-[1.5fr_1fr]"
          style={rise(5)}
        >
          <div className="relative hidden aspect-[7/5] w-full min-w-0 p-4 sm:block sm:p-6">
            <GraphCanvas active={active} />
          </div>

          <div className="min-w-0 border-[#E5E5E5] bg-[#FAFAFA] p-5 sm:border-t sm:p-7 lg:border-l lg:border-t-0">
            <p className="font-brand-mono text-[11px] uppercase tracking-[0.22em] text-[#737373]">Traversals</p>
            <ul className="mt-5 flex flex-col gap-2" role="group" aria-label="Choose a traversal">
              {paths.map((p, i) => {
                const on = i === active
                return (
                  <li key={p.q}>
                    <button
                      type="button"
                      aria-pressed={on}
                      onClick={() => {
                        setAuto(false)
                        setActive(i)
                      }}
                      className={`w-full rounded-[12px] border px-4 py-3 text-left transition-[transform,border-color,background-color] duration-200 ease-out active:scale-[0.97] ${
                        on
                          ? 'border-[#E5E5E5] bg-white shadow-[0_1px_2px_rgb(0_0_0/0.04)]'
                          : 'border-transparent [@media(hover:hover)]:hover:border-[#E5E5E5]'
                      }`}
                    >
                      <span className={`block text-[14px] tracking-[-0.01em] ${on ? 'font-medium text-[#0A0A0A]' : 'text-[#525252]'}`}>
                        {p.q}
                      </span>
                      {on && (
                        <span key={active} className="ontos-swap mt-2.5 flex flex-col gap-1 font-brand-mono text-[11px] leading-[1.6] text-[#737373] [overflow-wrap:anywhere]">
                          {p.edges.map((ei) => (
                            <span key={ei}>
                              <span className="text-[#0A0A0A]">({nodeLabel(edges[ei].from)})</span> -[
                              <span className="text-signal-ink">{edges[ei].label}</span>]→{' '}
                              <span className="text-[#0A0A0A]">({nodeLabel(edges[ei].to)})</span>
                            </span>
                          ))}
                        </span>
                      )}
                    </button>
                  </li>
                )
              })}
            </ul>
          </div>
        </div>
      </div>
    </section>
  )
}
