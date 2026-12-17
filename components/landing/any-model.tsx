'use client'

import { useEffect, useRef, useState } from 'react'

const providers = [
  'OpenAI',
  'Anthropic',
  'Google Gemini',
  'Meta Llama',
  'Mistral',
  'Cohere',
]

// Pre-computed scatter positions (deterministic to avoid hydration mismatch).
// Each chip has a fixed slot on the canvas and a slight rotation.
const chipLayout = [
  { name: 'OpenAI',        top: '18%', left: '10%', rotate: -6 },
  { name: 'Anthropic',     top: '22%', left: '68%', rotate: 5 },
  { name: 'Google Gemini', top: '58%', left: '7%',  rotate: 3 },
  { name: 'Meta Llama',    top: '70%', left: '72%', rotate: -4 },
  { name: 'Mistral',       top: '12%', left: '38%', rotate: -2 },
  { name: 'Cohere',        top: '78%', left: '35%', rotate: 7 },
]

const CYCLE_MS = 2000
const SPRING = 'cubic-bezier(0.5, 0, 0.6, 1.16)'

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

export default function AnyModel() {
  const header = useReveal<HTMLDivElement>()
  const card = useReveal<HTMLDivElement>()
  const [activeIdx, setActiveIdx] = useState(0)

  useEffect(() => {
    if (!card.inView) return
    const reduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (reduced) return

    const id = setInterval(() => {
      setActiveIdx((prev) => (prev + 1) % providers.length)
    }, CYCLE_MS)
    return () => clearInterval(id)
  }, [card.inView])

  const activeName = providers[activeIdx]

  return (
    <section className="relative overflow-hidden bg-white text-[#111214]">
      <div className="mx-auto w-full max-w-[1440px] px-6 pt-16 pb-16 sm:px-10 lg:px-14 lg:pt-20 lg:pb-20">
        <div
          ref={header.ref}
          data-in-view={header.inView}
          className="scroll-reveal"
        >
          <p className="text-[12px] font-semibold uppercase tracking-[0.18em] text-[#6A6D72]">
            Any model
          </p>

          <h2 className="mt-5 font-display text-[clamp(1.75rem,3.4vw,3.2rem)] font-normal leading-[1.1] tracking-[-0.025em]">
            <span className="block">Works with the model you already trust.</span>
          </h2>
        </div>

        <div
          ref={card.ref}
          data-in-view={card.inView}
          className="scroll-reveal mt-10"
          style={{ transitionDelay: '140ms' }}
        >
          {/* Bento card: scattered chip backdrop + fixed center overlay */}
          <div
            className="relative mx-auto aspect-[16/9] w-full max-w-[1040px] overflow-hidden rounded-[14px] border border-[#E6E6E1] bg-[#FAFAF5]"
          >
            {/* Scattered provider chips. Each chip animates its rotation
                when it becomes the active one, so the backdrop reads as
                alive without ever stealing focus from the center overlay. */}
            {chipLayout.map((chip) => {
              const isActive = chip.name === activeName
              return (
                <div
                  key={chip.name}
                  className="absolute select-none px-3.5 py-1.5 rounded-full border bg-white text-[13px] font-semibold whitespace-nowrap"
                  style={{
                    top: chip.top,
                    left: chip.left,
                    transform: `translate(-50%, -50%) rotate(${
                      isActive ? 0 : chip.rotate
                    }deg) scale(${isActive ? 1.06 : 1})`,
                    transition: `transform 640ms ${SPRING}, color 500ms ease, border-color 500ms ease, box-shadow 500ms ease`,
                    color: isActive ? '#050608' : '#8A8E95',
                    borderColor: isActive ? '#050608' : '#E6E6E1',
                    boxShadow: isActive
                      ? '0 4px 18px rgba(5, 6, 8, 0.08)'
                      : 'none',
                  }}
                >
                  {chip.name}
                </div>
              )
            })}

            {/* Soft radial wash so chips at the edges don't fight the center */}
            <div
              aria-hidden
              className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(255,255,255,0.85)_0%,transparent_60%)]"
            />

            {/* Center overlay — the thing that cycles */}
            <div className="absolute inset-0 flex items-center justify-center">
              <div
                aria-live="polite"
                className="relative flex min-w-[220px] flex-col items-start rounded-[10px] border border-[#E6E6E1] bg-white px-5 py-4 shadow-[0_8px_32px_rgba(5,6,8,0.08)]"
              >
                <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-[#6A6D72]">
                  Routing to
                </p>

                {/* Fixed-height container to prevent reflow when the
                    provider name length changes. */}
                <div className="relative mt-1.5 h-[26px] w-[180px] overflow-hidden">
                  <p
                    key={activeName}
                    className="absolute inset-0 text-[20px] font-semibold tracking-[-0.015em] text-[#050608] any-model-fade"
                  >
                    {activeName}
                  </p>
                </div>

                <p className="mt-2 text-[10px] font-semibold uppercase tracking-[0.14em] text-[#8A8E95]">
                  1 click to change
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      <style jsx>{`
        .any-model-fade {
          animation: anyModelFade 640ms ${SPRING} both;
        }
        @keyframes anyModelFade {
          0% {
            opacity: 0;
            transform: translateY(6px);
          }
          100% {
            opacity: 1;
            transform: translateY(0);
          }
        }
        @media (prefers-reduced-motion: reduce) {
          .any-model-fade {
            animation: none;
          }
        }
      `}</style>
    </section>
  )
}
