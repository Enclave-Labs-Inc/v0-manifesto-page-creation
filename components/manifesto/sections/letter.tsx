import Link from 'next/link'
import type { ReactNode } from 'react'
import Reveal from '@/components/home/reveal'

/** Long-form body type for the letter: one reading column, ~64ch at 19px. */
export const prose = 'text-[17px] leading-[1.75] text-[#262626] sm:text-[19px]'

/**
 * One section of the letter: a mono roman numeral, a short hairline and the section name, then
 * the body. No background bands; sections are separated by space alone. Fades in once.
 */
export function LetterSection({
  id,
  numeral,
  name,
  children,
}: {
  id: string
  numeral: string
  name: string
  children: ReactNode
}) {
  return (
    <section id={id} aria-labelledby={`${id}-title`} className="mt-24 scroll-mt-28 sm:mt-32">
      <Reveal>
        <h2
          id={`${id}-title`}
          className="flex items-center gap-3 font-brand-mono text-[11px] uppercase tracking-[0.22em] text-[#666666]"
        >
          <span className="text-signal-ink">{numeral}</span>
          <span aria-hidden className="h-px w-6 bg-[#D4D4D4]" />
          {name}
        </h2>
      </Reveal>
      <Reveal delay={60}>
        <div className="mt-8">{children}</div>
      </Reveal>
    </section>
  )
}

/**
 * Superscript footnote marker pointing at the Notes list. `from` keeps ids unique when the same
 * note is cited twice; the note's back-link returns to the first citation ("a").
 */
export function NoteRef({ n, from = 'a' }: { n: number; from?: string }) {
  return (
    <sup className="ml-[0.15em] leading-none">
      <a
        id={`note-ref-${n}-${from}`}
        href={`#note-${n}`}
        aria-label={`Note ${n}`}
        className="signal-link scroll-mt-28 font-brand-mono text-[0.68em] font-medium text-signal-ink"
      >
        {n}
      </a>
    </sup>
  )
}

/**
 * Text link. Standalone links use the shared signal underline that draws in on hover; links inside
 * running prose (`inline`) keep a faint resting underline so they read as links, which turns signal
 * on hover. External links open in a new tab.
 */
export function TextLink({
  href,
  external,
  inline,
  className = '',
  children,
}: {
  href: string
  external?: boolean
  inline?: boolean
  className?: string
  children: ReactNode
}) {
  const look = inline
    ? 'underline decoration-[#C7C7C7] decoration-1 underline-offset-[0.22em] transition-[text-decoration-color] duration-200 ease-out [@media(hover:hover)]:hover:decoration-signal'
    : 'signal-link'
  const cls = `${look} text-[#0A0A0A] ${className}`
  if (external) {
    return (
      <a href={href} target="_blank" rel="noopener noreferrer" className={cls}>
        {children}
        <span className="sr-only"> (opens in a new tab)</span>
      </a>
    )
  }
  return (
    <Link href={href} className={cls}>
      {children}
    </Link>
  )
}
