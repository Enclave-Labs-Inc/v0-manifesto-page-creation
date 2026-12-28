'use client'

import { useRef } from 'react'
import { motion, useReducedMotion, useScroll, useTransform, type MotionValue } from 'motion/react'

const THESIS =
  'The most valuable data in the world will never be uploaded to an AI API. It sits behind walls at defense contractors, banks and hospitals. So the companies with the most to gain from AI are the ones locked out of it. Enclave brings the AI to the data, not the data to the AI.'

function Word({
  children,
  progress,
  range,
}: {
  children: string
  progress: MotionValue<number>
  range: [number, number]
}) {
  const opacity = useTransform(progress, range, [0.42, 1])
  return (
    <motion.span style={{ opacity }}>
      {children}{' '}
    </motion.span>
  )
}

export default function Thesis() {
  const ref = useRef<HTMLParagraphElement>(null)
  const reduce = useReducedMotion()
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 0.85', 'end 0.5'] })
  const words = THESIS.split(' ')

  return (
    <section className="on-dark relative overflow-hidden bg-[#0A0A0A] py-28 text-[#EDEDED] sm:py-40">
      <div aria-hidden className="home-grid-dark pointer-events-none absolute inset-0" />
      <div className="relative z-[2] mx-auto max-w-[1240px] px-5 sm:px-10">
        <p className="inline-flex items-center gap-2.5 font-brand-mono text-[11px] uppercase tracking-[0.22em] text-[#A1A1A1]">
          <span aria-hidden className="h-[6px] w-[6px] bg-signal" />
          Why Enclave exists
        </p>
        <p
          ref={ref}
          className="mt-8 max-w-[1080px] font-brand text-[clamp(1.75rem,3.9vw,3.25rem)] font-medium leading-[1.14] tracking-[-0.032em] text-[#F5F5F5]"
        >
          {reduce
            ? THESIS
            : words.map((word, i) => (
                <Word
                  key={i}
                  progress={scrollYProgress}
                  range={[i / words.length, (i + 1) / words.length]}
                >
                  {word}
                </Word>
              ))}
        </p>
      </div>
    </section>
  )
}
