'use client'

import { useEffect, useRef, useState } from 'react'

function useReveal<T extends HTMLElement>() {
  const ref = useRef<T | null>(null)
  const [inView, setInView] = useState(false)

  useEffect(() => {
    const node = ref.current
    if (!node) return
    if (typeof IntersectionObserver === 'undefined') {
      setInView(true)
      return
    }
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true)
          observer.disconnect()
        }
      },
      { threshold: 0.15, rootMargin: '0px 0px -8% 0px' },
    )
    observer.observe(node)
    return () => observer.disconnect()
  }, [])

  return { ref, inView }
}

const results = [
  { name: 'Dana Okafor', detail: 'Compliance · owns Q2 Risk Review', filled: true },
  { name: 'Sam Reyes', detail: 'Support · handles refund tickets', filled: true },
  {
    name: 'Refund Policy v7.pdf',
    detail: 'Google Drive · updated 2 Mar 2026',
    filled: false,
  },
]

export default function KnowledgeGraph() {
  const left = useReveal<HTMLDivElement>()
  const card = useReveal<HTMLDivElement>()

  return (
    <section className="relative overflow-hidden bg-white text-[#111214]">
      <div className="mx-auto w-full max-w-[1440px] px-6 pt-20 pb-20 sm:px-10 lg:px-14 lg:pt-24 lg:pb-24">
        <div className="grid gap-14 lg:grid-cols-[minmax(0,1fr)_minmax(0,520px)] lg:gap-20">
          <div
            ref={left.ref}
            data-in-view={left.inView}
            className="scroll-reveal"
          >
            <p className="text-[12px] font-semibold uppercase tracking-[0.18em] text-[#6A6D72]">
              How it works
            </p>

            <h2 className="mt-5 font-display text-[clamp(1.75rem,3.4vw,3.2rem)] font-normal leading-[1.1] tracking-[-0.025em]">
              <span className="block">How Enclave answers questions.</span>
              <span className="block text-[#6A6D72]">
                Every answer comes with its sources.
              </span>
            </h2>

            <p className="mt-8 max-w-[58ch] text-[16px] leading-[1.65] text-[#2A2D33]">
              Ask something. Enclave looks across every system you&rsquo;ve
              connected and shows you exactly what came from where. People,
              documents, conversations. Nothing hidden, nothing invented.
            </p>

            <p className="mt-6 max-w-[58ch] text-[13px] leading-[1.6] text-[#8A8E95]">
              Built on{' '}
              <a
                href="https://github.com/Enclave-Labs-Inc/Ontos"
                className="text-[#55585D] underline underline-offset-4 transition-colors hover:text-[#111214]"
              >
                Ontos
              </a>
              , open source.
            </p>
          </div>

          <aside
            ref={card.ref}
            data-in-view={card.inView}
            aria-hidden
            className="scroll-reveal relative overflow-hidden rounded-[10px] border border-[#E6E6E1] bg-[#FAFAF5] p-7 lg:p-8"
            style={{ transitionDelay: '180ms' }}
          >
            <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#6A6D72]">
              Example answer
            </p>
            <p className="mt-4 text-[16px] leading-[1.5] text-[#111214]">
              &ldquo;Who&rsquo;s working on the EU refund window change?&rdquo;
            </p>

            <div className="mt-7 space-y-5 text-[13px] leading-[1.55] text-[#2A2D33]">
              {results.map((node, idx) => (
                <div
                  key={node.name}
                  data-in-view={card.inView}
                  className="scroll-reveal flex items-start gap-3"
                  style={{ transitionDelay: `${320 + idx * 120}ms` }}
                >
                  <span
                    className={`mt-[6px] h-[8px] w-[8px] shrink-0 rounded-full ${
                      node.filled
                        ? 'bg-[#111214]'
                        : 'border border-[#111214] bg-transparent'
                    }`}
                  />
                  <div>
                    <p className="font-semibold">{node.name}</p>
                    <p className="text-[#55585D]">{node.detail}</p>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-8 border-t border-[#E6E6E1] pt-5 text-[11px] font-semibold uppercase tracking-[0.14em] text-[#8A8E95]">
              3 sources · only what the person asking is allowed to see
            </div>
          </aside>
        </div>
      </div>
    </section>
  )
}
