'use client'

import { useId, useRef, useState, type KeyboardEvent } from 'react'
import { Lock } from 'lucide-react'
import { SectionHeading } from './reveal'
import { useInView, usePrefersReducedMotion } from './use-in-view'

// Illustrative scenarios. Each names the operating constraint, not a certification.
const INDUSTRIES = [
  {
    name: 'Government',
    audience: 'staff inside the agency boundary',
    rules: 'Data cannot leave',
    question: 'Which case files still cite the superseded records schedule, and who last updated them?',
    sources: ['Case files', 'Policy library', 'Internal wiki', 'Scanned records'],
    inside: 'Agency records stay inside the VPC or the air-gapped data center. Models run on GPUs the agency owns. Every model call writes an audit record.',
  },
  {
    name: 'Energy',
    audience: 'operators on the control network',
    rules: 'Own GPUs required',
    question: 'What is the current lockout procedure for the transformers at substation 14?',
    sources: ['Maintenance manuals', 'Runbooks', 'Work orders', 'Scanned field notes'],
    inside: 'Operational documents and prompts stay on infrastructure you own. Inference runs on your GPUs. Each call is written to the audit record.',
  },
  {
    name: 'Defense',
    audience: 'people cleared for the program',
    rules: 'Audit per model call',
    question: 'Which program documents still reference revision C of the controlled spec?',
    sources: ['PLM exports', 'Engineering wiki', 'Contract library', 'Scanned drawings'],
    inside: 'Technical data stays on systems you control. Models run on your GPUs. Every call through the gateway writes a tamper-evident audit record.',
  },
  {
    name: 'Banks',
    audience: 'model risk and internal audit',
    rules: 'Boundary and audit',
    question: 'Which models are in scope for the next validation cycle, and who signed off on the last one?',
    sources: ['Model inventory', 'Validation reports', 'Committee minutes', 'Risk wiki'],
    inside: 'Customer and model-risk data stay inside the bank boundary. Inference runs on GPUs the bank owns. Every model call is logged.',
  },
]

const DWELL_MS = 6500

export default function Industries() {
  const [active, setActive] = useState(0)
  const [paused, setPaused] = useState(false)
  const [manual, setManual] = useState(false)
  const [sectionRef, inView] = useInView<HTMLDivElement>({ once: false, margin: '0px' })
  const reduced = usePrefersReducedMotion()
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([])
  const id = useId()

  const autoplay = inView && !reduced && !manual
  const current = INDUSTRIES[active]

  const choose = (i: number) => {
    setManual(true)
    setActive(i)
  }

  // Arrow keys move between tabs, per the WAI-ARIA tabs pattern. No
  // animation is skipped here: the panel swap is short and informative.
  const onKey = (e: KeyboardEvent<HTMLButtonElement>, i: number) => {
    const delta = e.key === 'ArrowDown' || e.key === 'ArrowRight' ? 1 : e.key === 'ArrowUp' || e.key === 'ArrowLeft' ? -1 : 0
    if (!delta) return
    e.preventDefault()
    const next = (i + delta + INDUSTRIES.length) % INDUSTRIES.length
    choose(next)
    tabRefs.current[next]?.focus()
  }

  return (
    <section className="bg-white py-24 sm:py-32">
      <div className="mx-auto max-w-[1240px] px-5 sm:px-10">
        <SectionHeading
          eyebrow="Who it’s for"
          title="Built for teams whose data cannot leave."
          muted="Government, energy, defense, banks."
        />

        <div
          ref={sectionRef}
          className="mt-14 grid border border-[#E5E5E5] lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.6fr)]"
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
        >
          {/* Index */}
          <div
            role="tablist"
            aria-label="Industries"
            aria-orientation="vertical"
            className="flex overflow-x-auto border-b border-[#E5E5E5] lg:flex-col lg:overflow-visible lg:border-b-0 lg:border-r"
          >
            {INDUSTRIES.map((ind, i) => {
              const on = i === active
              return (
                <button
                  key={ind.name}
                  ref={(el) => {
                    tabRefs.current[i] = el
                  }}
                  role="tab"
                  id={`${id}-tab-${i}`}
                  aria-selected={on}
                  aria-controls={`${id}-panel`}
                  tabIndex={on ? 0 : -1}
                  onClick={() => choose(i)}
                  onKeyDown={(e) => onKey(e, i)}
                  className={`group relative flex shrink-0 items-center gap-4 px-5 py-4 text-left transition-[background-color,transform] duration-150 active:scale-[0.97] lg:border-b lg:border-[#E5E5E5] lg:px-7 lg:py-5 lg:last:border-b-0 ${
                    on ? 'bg-[#FAFAFA]' : '[@media(hover:hover)]:hover:bg-[#FAFAFA]'
                  }`}
                >
                  <span className={`font-brand-mono text-[11px] ${on ? 'text-[#0A0A0A]' : 'text-[#737373]'}`}>0{i + 1}</span>
                  <span className="flex-1">
                    <span
                      className={`block text-[16px] font-medium tracking-[-0.015em] transition-colors duration-200 lg:text-[19px] ${
                        on ? 'text-[#0A0A0A]' : 'text-[#737373] [@media(hover:hover)]:group-hover:text-[#404040]'
                      }`}
                    >
                      {ind.name}
                    </span>
                    <span className="mt-0.5 hidden font-brand-mono text-[11px] uppercase tracking-[0.1em] text-[#737373] lg:block">
                      {ind.rules}
                    </span>
                  </span>
                  {/* Dwell indicator: a linear fill, the one constant motion here. Signal red marks the
                      active tab, and is the only red in this section. */}
                  {on && autoplay && (
                    <span aria-hidden className="absolute inset-x-0 bottom-0 h-px bg-[#E5E5E5] lg:inset-y-0 lg:left-0 lg:right-auto lg:h-auto lg:w-px">
                      <span
                        key={active}
                        className="home-dwell absolute inset-0 bg-signal"
                        style={{
                          animationDuration: `${DWELL_MS}ms`,
                          animationPlayState: paused ? 'paused' : 'running',
                        }}
                        onAnimationEnd={() => setActive((a) => (a + 1) % INDUSTRIES.length)}
                      />
                    </span>
                  )}
                  {on && !autoplay && (
                    <span aria-hidden className="absolute inset-x-0 bottom-0 h-px bg-signal lg:inset-y-0 lg:left-0 lg:right-auto lg:h-auto lg:w-px" />
                  )}
                </button>
              )
            })}
          </div>

          {/* Scenario */}
          <div
            role="tabpanel"
            id={`${id}-panel`}
            aria-labelledby={`${id}-tab-${active}`}
            className="relative min-w-0"
          >
            <div key={active} className="home-panel-in flex h-full flex-col p-6 sm:p-10">
              <p className="font-brand-mono text-[11px] uppercase tracking-[0.16em] text-[#737373]">
                Someone in {current.name.toLowerCase()} asks
              </p>
              <p className="mt-4 max-w-[30ch] text-[clamp(1.4rem,2.4vw,2rem)] font-medium leading-[1.2] tracking-[-0.025em] text-[#0A0A0A]">
                “{current.question}”
              </p>

              <div className="mb-10 mt-10 grid gap-8 border-t border-[#E5E5E5] pt-8 sm:grid-cols-2">
                <div>
                  <p className="font-brand-mono text-[11px] uppercase tracking-[0.16em] text-[#737373]">Enclave reads</p>
                  <ul className="mt-4 flex flex-wrap gap-2">
                    {current.sources.map((src) => (
                      <li
                        key={src}
                        className="rounded-full border border-[#E5E5E5] bg-[#FAFAFA] px-3 py-1.5 text-[13px] text-[#262626]"
                      >
                        {src}
                      </li>
                    ))}
                  </ul>
                </div>
                <div>
                  <p className="flex items-center gap-2 font-brand-mono text-[11px] uppercase tracking-[0.16em] text-[#737373]">
                    <Lock className="h-3 w-3" strokeWidth={2} /> What stays inside
                  </p>
                  <p className="mt-4 text-[15px] leading-[1.6] text-[#404040]">{current.inside}</p>
                  <p className="mt-3 font-brand-mono text-[11px] uppercase tracking-[0.1em] text-[#0A0A0A]">{current.rules}</p>
                </div>
              </div>

              <div className="mt-auto flex flex-wrap items-center gap-x-6 gap-y-2 border-t border-[#E5E5E5] pt-5 font-brand-mono text-[11px] uppercase tracking-[0.12em] text-[#737373]">
                <span className="inline-flex items-center gap-2 text-[#0A0A0A]">
                  <span className="h-1.5 w-1.5 bg-[#0A0A0A]" /> Model call on your GPUs
                </span>
                <span>Visible only to {current.audience}</span>
                <span>Logged to the audit trail</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
