'use client'

import type { CSSProperties, ReactNode } from 'react'
import { useInView } from './use-in-view'

type RevealProps = {
  children: ReactNode
  className?: string
  /** Stagger offset in ms. Keep steps between 40 and 80ms. */
  delay?: number
}

export default function Reveal({ children, className = '', delay = 0 }: RevealProps) {
  const [ref, inView] = useInView<HTMLDivElement>()

  return (
    <div
      ref={ref}
      data-in-view={inView}
      className={`home-reveal ${className}`}
      style={{ '--d': `${delay}ms` } as CSSProperties}
    >
      {children}
    </div>
  )
}

export function SectionHeading({
  eyebrow,
  title,
  muted,
  body,
  tone = 'light',
  align = 'left',
}: {
  eyebrow: string
  title: string
  muted?: string
  body?: string
  tone?: 'light' | 'dark'
  align?: 'left' | 'center'
}) {
  const dark = tone === 'dark'
  return (
    <div className={align === 'center' ? 'mx-auto max-w-[760px] text-center' : 'max-w-[760px]'}>
      <Reveal>
        <p
          className={`inline-flex items-center gap-2.5 font-brand-mono text-[11px] uppercase tracking-[0.22em] ${
            dark ? 'text-[#A1A1A1]' : 'text-[#666666]'
          }`}
        >
          <span aria-hidden className="h-[6px] w-[6px] bg-signal" />
          {eyebrow}
        </p>
      </Reveal>
      <Reveal delay={60}>
        <h2
          className={`mt-5 font-brand text-[clamp(2rem,4.2vw,3.6rem)] font-semibold leading-[1.02] tracking-[-0.04em] ${
            dark ? 'text-[#EDEDED]' : 'text-[#0A0A0A]'
          }`}
        >
          {title}
          {muted && (
            <>
              {' '}
              <span className={`font-brand-serif text-[1.06em] font-normal italic tracking-[-0.015em] ${dark ? 'text-[#8F8F8F]' : 'text-[#737373]'}`}>{muted}</span>
            </>
          )}
        </h2>
      </Reveal>
      {body && (
        <Reveal delay={120}>
          <p
            className={`mt-6 text-[17px] leading-[1.65] ${
              align === 'center' ? 'mx-auto' : ''
            } max-w-[58ch] ${dark ? 'text-[#A1A1A1]' : 'text-[#525252]'}`}
          >
            {body}
          </p>
        </Reveal>
      )}
    </div>
  )
}
