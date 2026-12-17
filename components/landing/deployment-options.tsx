'use client'

import { useEffect, useRef, useState } from 'react'

const places = [
  'Enclave Cloud',
  'Your AWS, GCP or Azure',
  'On-prem',
]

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

export default function DeploymentOptions() {
  const block = useReveal<HTMLDivElement>()

  return (
    <section className="relative overflow-hidden bg-[#F7F7F2] text-[#111214]">
      <div className="mx-auto w-full max-w-[1440px] px-6 pt-16 pb-16 sm:px-10 lg:px-14 lg:pt-20 lg:pb-20">
        <div
          ref={block.ref}
          data-in-view={block.inView}
          className="scroll-reveal"
        >
          <p className="text-[12px] font-semibold uppercase tracking-[0.18em] text-[#6A6D72]">
            Where it runs
          </p>

          <h2 className="mt-5 font-display text-[clamp(1.75rem,3.4vw,3.2rem)] font-normal leading-[1.1] tracking-[-0.025em]">
            <span className="block">Runs where your data already lives.</span>
          </h2>

          <ul className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-3 text-[15px] font-semibold text-[#111214] sm:gap-x-8">
            {places.map((p, idx) => (
              <li key={p} className="flex items-center gap-6 sm:gap-8">
                <span>{p}</span>
                {idx < places.length - 1 && (
                  <span aria-hidden className="text-[#B9BCC2]">
                    ·
                  </span>
                )}
              </li>
            ))}
          </ul>

          <p className="mt-6 max-w-[60ch] text-[14px] leading-[1.65] text-[#55585D]">
            Pick where it runs. We&rsquo;ll help you set it up.
          </p>
        </div>
      </div>
    </section>
  )
}
