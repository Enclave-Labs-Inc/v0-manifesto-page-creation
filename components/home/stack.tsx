'use client'

import { useEffect, useState } from 'react'
import Reveal, { SectionHeading } from './reveal'
import { useInView, usePrefersReducedMotion } from './use-in-view'

// Top of the list is the top of the stack.
const LAYERS = [
  {
    name: 'Gateway',
    role: 'Governed model calls',
    body: 'An OpenAI-compatible gateway sits in front of inference. Phase 1 writes a tamper-evident audit record for every call. This phase is in build.',
    status: 'In build',
  },
  {
    name: 'GPU inference',
    role: 'Models on your hardware',
    body: 'Qwen3, gpt-oss and DeepSeek run on GPUs the customer owns, inside a VPC or an air-gapped data center.',
    status: 'Customer GPUs',
  },
  {
    name: 'Retrieval',
    role: 'One tool, not the product',
    body: 'When an application needs private documents, retrieval can fetch permitted passages. Permissions and ACL land in Phase 2.',
    status: 'Phase 2',
  },
  {
    name: 'Ontos',
    role: 'Knowledge-graph tool',
    body: 'Open-source graph layer for apps and agents. Apache-2.0. Install with pip install enclave-ontos.',
    status: 'Open source',
  },
]

export default function Stack() {
  const [active, setActive] = useState(0)
  const [touched, setTouched] = useState(false)
  const [ref, inView] = useInView<HTMLDivElement>({ once: false, margin: '0px' })
  const reduced = usePrefersReducedMotion()

  useEffect(() => {
    if (touched || !inView || reduced) return
    const id = setInterval(() => setActive((a) => (a + 1) % LAYERS.length), 2800)
    return () => clearInterval(id)
  }, [touched, inView, reduced])

  return (
    <section id="product" className="bg-white py-28 sm:py-36">
      <div className="mx-auto max-w-[1240px] px-5 sm:px-10">
        <SectionHeading
          eyebrow="The stack"
          title="Four layers. One inference platform."
          muted="Retrieval is a tool in the stack."
        />

        <div ref={ref} className="mt-16 grid items-center gap-14 lg:grid-cols-[1fr_1.05fr]">
          {/* Isometric slabs. The active layer lifts out of the stack. */}
          <Reveal>
            <div className="relative mx-auto h-[360px] w-full max-w-[460px] [perspective:1400px]">
              <div
                className="absolute left-1/2 top-[58%] h-[220px] w-[220px] [transform-style:preserve-3d] sm:h-[250px] sm:w-[250px]"
                style={{ transform: 'translate(-50%, -50%) rotateX(58deg) rotateZ(-42deg)' }}
              >
                {[...LAYERS].reverse().map((layer, ri) => {
                  const i = LAYERS.length - 1 - ri
                  const on = i === active
                  const z = ri * 46 + (on ? 26 : 0)
                  return (
                    <div
                      key={layer.name}
                      className={`absolute inset-0 rounded-[18px] border transition-[transform,background-color,border-color] duration-500 ease-[cubic-bezier(0.23,1,0.32,1)] ${
                        on
                          ? 'border-[#0A0A0A] bg-[#0A0A0A]'
                          : 'border-[#E0E0E0] bg-[oklch(0.975_0_0/0.92)]'
                      }`}
                      style={{
                        transform: `translateZ(${z}px)`,
                        boxShadow: on ? '0 30px 60px -20px oklch(0.15 0 0 / 0.45)' : '0 10px 30px -18px oklch(0.15 0 0 / 0.3)',
                      }}
                    >
                      <span
                        className={`absolute bottom-4 left-4 font-brand-mono text-[11px] uppercase tracking-[0.14em] ${
                          on ? 'text-white' : 'text-[#737373]'
                        }`}
                      >
                        {layer.name}
                      </span>
                    </div>
                  )
                })}
              </div>
            </div>
          </Reveal>

          <ol className="divide-y divide-[#E5E5E5] border-y border-[#E5E5E5]">
            {LAYERS.map((layer, i) => {
              const on = i === active
              return (
                <li key={layer.name}>
                  <button
                    type="button"
                    onMouseEnter={() => {
                      setTouched(true)
                      setActive(i)
                    }}
                    onFocus={() => {
                      setTouched(true)
                      setActive(i)
                    }}
                    onClick={() => {
                      setTouched(true)
                      setActive(i)
                    }}
                    className="grid w-full grid-cols-[40px_1fr_auto] items-baseline gap-4 py-6 text-left transition-transform duration-150 active:scale-[0.97]"
                  >
                    <span
                      className={`font-brand-mono text-[12px] transition-colors duration-200 ${
                        on ? 'text-signal-ink' : 'text-[#737373]'
                      }`}
                    >
                      0{i + 1}
                    </span>
                    <span>
                      <span
                        className={`block font-brand text-[22px] font-medium tracking-[-0.02em] transition-colors duration-200 ${
                          on ? 'text-[#0A0A0A]' : 'text-[#737373]'
                        }`}
                      >
                        {layer.name}
                        <span className="ml-3 text-[15px] font-normal text-[#737373]">{layer.role}</span>
                      </span>
                      <span
                        className="grid transition-[grid-template-rows,opacity] duration-300 ease-[cubic-bezier(0.23,1,0.32,1)]"
                        style={{ gridTemplateRows: on ? '1fr' : '0fr', opacity: on ? 1 : 0 }}
                      >
                        <span className="overflow-hidden">
                          <span className="block max-w-[52ch] pt-2.5 text-[15px] leading-[1.6] text-[#525252]">
                            {layer.body}
                          </span>
                        </span>
                      </span>
                    </span>
                    <span className="rounded-full border border-[#E0E0E0] px-2.5 py-1 font-brand-mono text-[11px] uppercase tracking-[0.1em] text-[#666666]">
                      {layer.status}
                    </span>
                  </button>
                </li>
              )
            })}
          </ol>
        </div>
      </div>
    </section>
  )
}
