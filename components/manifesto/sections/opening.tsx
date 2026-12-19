import type { CSSProperties } from 'react'
import { LETTER_DATE, OPENING } from '../data'
import { prose } from './letter'

const at = (i: number) => ({ '--i': i }) as CSSProperties

/**
 * The letter's opening: a mono byline, a two-line headline that wipes up line by line
 * (.signal-line), then the first paragraph. Plays once on load; reduced motion shows it static.
 */
export default function Opening() {
  return (
    <header>
      <p
        className="home-rise inline-flex items-center gap-2.5 font-brand-mono text-[11px] uppercase tracking-[0.22em] text-[#666666]"
        style={at(0)}
      >
        <span aria-hidden className="h-[6px] w-[6px] bg-signal" />
        A letter from the founder
        <span aria-hidden className="text-[#A3A3A3]">·</span>
        <time dateTime="2026-12">{LETTER_DATE}</time>
      </p>

      <h1 className="mt-6 max-w-[820px] text-balance font-brand text-[clamp(2.4rem,5.4vw,4.6rem)] font-semibold leading-[1] tracking-[-0.045em] text-[#0A0A0A]">
        <span className="signal-line">
          <span style={at(0)}>{OPENING.title}</span>
        </span>{' '}
        <span className="signal-line">
          <span
            className="font-brand-serif text-[1.06em] font-normal italic tracking-[-0.015em] text-[#737373]"
            style={at(1)}
          >
            {OPENING.muted}
          </span>
        </span>
      </h1>

      <p className={`home-rise mt-10 max-w-[680px] ${prose}`} style={at(4)}>
        {OPENING.body}
      </p>
    </header>
  )
}
