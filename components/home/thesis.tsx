'use client'

import { useRef } from 'react'
import { motion, useReducedMotion, useScroll, useTransform, type MotionValue } from 'motion/react'

const THESIS =
  'Government, energy, defense and banks cannot send their prompts to an outside model API. They need frontier models on GPUs they control, inside a VPC or an air-gapped data center, with a record of every call. Enclave is that inference platform. Applications run on top. Retrieval is one tool those applications can call.'

function Word({
  children,
  progress,
  range,
}: {
  children: string
  progress: MotionValue<number>
  range: [number, number]
}) {
  const opacity = useTransform(progress, range, [0.16, 1])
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
    <section className="bg-[#FAFAFA] py-28 sm:py-40">
      <div className="mx-auto max-w-[1240px] px-5 sm:px-10">
        <p className="inline-flex items-center gap-2.5 font-brand-mono text-[11px] uppercase tracking-[0.22em] text-[#666666]">
          <span aria-hidden className="h-[6px] w-[6px] bg-signal" />
          Why Enclave exists
        </p>
        <p
          ref={ref}
          className="mt-8 max-w-[1080px] font-brand text-[clamp(1.75rem,3.9vw,3.25rem)] font-medium leading-[1.14] tracking-[-0.032em] text-[#0A0A0A]"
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
