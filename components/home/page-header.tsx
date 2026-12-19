import type { CSSProperties, ReactNode } from 'react'

const rise = (i: number) => ({ '--i': i }) as CSSProperties

/**
 * The opening block of an inner page (Releases, Demo, a report). Same type system as the home
 * sections: a mono eyebrow, a sans headline with one serif-italic contrast phrase, one sentence.
 * It plays the home entrance once, as a short stagger, so every page arrives the same way: the
 * eyebrow, body and actions rise in, the headline lines wipe up from behind a mask.
 */
export default function PageHeader({
  eyebrow,
  title,
  muted,
  body,
  children,
}: {
  eyebrow: string
  title: string
  muted?: string
  body?: ReactNode
  children?: ReactNode
}) {
  return (
    <div className="max-w-[820px]">
      <p
        className="home-rise inline-flex items-center gap-2.5 font-brand-mono text-[11px] uppercase tracking-[0.22em] text-[#666666]"
        style={rise(0)}
      >
        <span aria-hidden className="h-[6px] w-[6px] bg-signal" />
        {eyebrow}
      </p>

      <h1 className="mt-6 text-balance font-brand text-[clamp(2.4rem,5.4vw,4.6rem)] font-semibold leading-[1] tracking-[-0.045em] text-[#0A0A0A]">
        <span className="signal-line">
          <span style={rise(0)}>{title}</span>
        </span>
        {/* Real space between the visual lines so text extractors read two words, not one. */}
        {muted && ' '}
        {muted && (
          <span className="signal-line font-brand-serif text-[1.06em] font-normal italic tracking-[-0.015em] text-[#737373]">
            <span style={rise(1)}>{muted}</span>
          </span>
        )}
      </h1>

      {body && (
        <p
          className="home-rise mt-7 max-w-[56ch] text-[17px] leading-[1.65] text-[#525252] sm:text-[18px]"
          style={rise(3)}
        >
          {body}
        </p>
      )}

      {children && (
        <div className="home-rise mt-9" style={rise(4)}>
          {children}
        </div>
      )}
    </div>
  )
}
