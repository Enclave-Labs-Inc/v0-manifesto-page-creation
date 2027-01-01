'use client'

import Image from 'next/image'
import Link from 'next/link'
import { useEffect, useRef, useState, type CSSProperties, type FocusEvent, type PointerEvent } from 'react'
import { ArrowRight, ArrowUpRight, ShieldCheck } from 'lucide-react'

const BOOK_DEMO = 'https://cal.com/shashank-bhardwaj-fwmii1/30min'

const rise = (i: number) => ({ '--i': i }) as CSSProperties

const SOURCES = [
  { n: 1, name: 'Refund Policy v7.pdf', icon: '/brand/drive.svg' },
  { n: 2, name: '#risk-committee', icon: '/brand/slack.svg' },
]

const PROOF = [
  'Models on GPUs you own',
  'VPC or air-gapped data center',
  'OpenAI-compatible gateway',
  'Audit record for every call',
]

/** Citation numeral. `linked` draws a red underline when its source chip is hovered or focused. */
function Cite({ n, linked }: { n: number; linked: boolean }) {
  return (
    <span className="relative ml-[3px] inline-flex h-[15px] min-w-[15px] items-center justify-center rounded-[4px] bg-signal-tint px-[3px] align-[0.32em] font-brand-mono text-[10.5px] font-medium leading-none text-signal-ink">
      <span className="sr-only">source </span>
      <span
        aria-hidden
        data-cite-glow
        data-n={n}
        className="pointer-events-none absolute inset-0 rounded-[inherit] opacity-0 shadow-[inset_0_0_0_1px_var(--color-signal)]"
      />
      {n}
      {/* Draws left to right in 180ms, retracts in 120ms: the system answering, then getting out of the way. */}
      <span
        aria-hidden
        data-on={linked}
        className="pointer-events-none absolute inset-x-0 -bottom-[3px] h-px bg-signal [clip-path:inset(0_100%_0_0)] transition-[clip-path] duration-[120ms] data-[on=true]:[clip-path:inset(0)] data-[on=true]:duration-[180ms]"
      />
    </span>
  )
}

/** An application answer from a model call that stayed inside the customer boundary. */
function AnswerCard() {
  const cardRef = useRef<HTMLDivElement>(null)
  const [linked, setLinked] = useState<number | null>(null)

  // Hover is fine-pointer only (touch has no hover); keyboard focus links too, mouse-click focus does not.
  const chipProps = (n: number) => ({
    onPointerEnter: (e: PointerEvent) => e.pointerType === 'mouse' && setLinked(n),
    onPointerLeave: () => setLinked((l) => (l === n ? null : l)),
    onFocus: (e: FocusEvent<HTMLElement>) => e.currentTarget.matches(':focus-visible') && setLinked(n),
    onBlur: () => setLinked((l) => (l === n ? null : l)),
  })

  // Once the card has settled, the cited sources light up in reading order, then settle back:
  // a single "these are the receipts" beat. Opacity only, runs once, skipped for reduced motion.
  useEffect(() => {
    const card = cardRef.current
    if (!card || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    // Each source lights together with the claim it backs: chip 1 + marker 1, then chip 2 + marker 2.
    const glows = Array.from(card.querySelectorAll<HTMLElement>('[data-cite-glow]'))
    const animations = glows.map((el) =>
      el.animate(
        [
          // The curve lives on each segment, not the whole run, so the hold actually holds: light, hold, settle.
          { opacity: 0, easing: 'cubic-bezier(0.23, 1, 0.32, 1)' },
          { opacity: 1, offset: 0.25 },
          { opacity: 1, offset: 0.45, easing: 'cubic-bezier(0.23, 1, 0.32, 1)' },
          { opacity: 0 },
        ],
        {
          duration: 1100,
          delay: 1500 + (Number(el.dataset.n) - 1) * 80,
          easing: 'linear',
          fill: 'both',
        },
      ),
    )
    return () => animations.forEach((a) => a.cancel())
  }, [])

  return (
    <div
      ref={cardRef}
      className="w-[360px] overflow-hidden rounded-[18px] border border-white/80 bg-white/[0.94] min-[1360px]:w-[380px] text-[#0A0A0A] shadow-[0_1px_0_rgb(255_255_255/0.6)_inset,0_30px_80px_-24px_rgb(10_20_30/0.55)] backdrop-blur-md"
    >
      <div className="flex items-center justify-between border-b border-black/[0.06] px-4 py-2.5">
        <span className="font-brand-mono text-[11px] uppercase tracking-[0.14em] text-[#0A0A0A]/70">Gateway call</span>
        <span className="inline-flex items-center gap-1.5 font-brand-mono text-[11px] text-[#0A0A0A]/70">
          <span aria-hidden className="signal-dot" />
          inside the VPC · audited
        </span>
      </div>

      <div className="space-y-3 px-4 pb-4 pt-3.5">
        <p className="hero-card-row text-[14px] font-medium leading-[1.45] tracking-[-0.01em]" style={rise(0)}>
          What changed in our EU refund policy this quarter, and who signed off?
        </p>

        <p className="hero-card-row text-[13.5px] leading-[1.6] text-[#0A0A0A]/75" style={rise(1)}>
          The EU refund window moved from 14 to 30 days on 2&nbsp;March<Cite n={1} linked={linked === 1} />. The Risk Committee
          approved it on 26&nbsp;February<Cite n={2} linked={linked === 2} />.
        </p>

        <ul className="hero-card-row flex flex-wrap gap-1.5" style={rise(2)}>
          {SOURCES.map((s) => (
            <li key={s.n}>
              <button
                type="button"
                aria-label={`Source ${s.n}: ${s.name}`}
                {...chipProps(s.n)}
                className="relative isolate inline-flex h-7 items-center gap-1.5 overflow-hidden rounded-[8px] border border-black/[0.07] bg-white px-2 text-[12px] text-[#0A0A0A]/80 transition-[transform,background-color] duration-[140ms] active:scale-[0.97] [@media(hover:hover)_and_(pointer:fine)]:hover:bg-[#F7F7F7]"
              >
                <span
                  aria-hidden
                  data-cite-glow
                  data-n={s.n}
                  className="absolute inset-0 -z-10 rounded-[inherit] bg-signal-tint opacity-0 shadow-[inset_0_0_0_1px_var(--color-signal)]"
                />
                <span className="font-brand-mono text-[11px] text-[#0A0A0A]/70">{s.n}</span>
                <Image src={s.icon} alt="" width={13} height={13} className="opacity-70 brightness-0" />
                {s.name}
              </button>
            </li>
          ))}
        </ul>

        <p
          className="hero-card-row flex items-start gap-1.5 border-t border-black/[0.06] pt-3 text-[12px] leading-[1.45] text-[#0A0A0A]/70"
          style={rise(3)}
        >
          <ShieldCheck className="mt-px h-3.5 w-3.5 shrink-0 text-[#0A0A0A]" strokeWidth={2} />
          <span className="text-pretty">Audit receipt written. Board minutes skipped: you do not have access to that source.</span>
        </p>
      </div>
    </div>
  )
}

export default function HomeHero() {
  const photoRef = useRef<HTMLDivElement>(null)

  // Slow parallax on the photograph only: it reads as a far plane while the type stays put.
  useEffect(() => {
    const node = photoRef.current
    if (!node || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    let raf = 0
    const update = () => {
      raf = 0
      const y = Math.min(window.scrollY, window.innerHeight)
      node.style.transform = `translate3d(0, ${y * 0.18}px, 0)`
    }
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update)
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => {
      window.removeEventListener('scroll', onScroll)
      if (raf) cancelAnimationFrame(raf)
    }
  }, [])

  return (
    <section className="relative z-20 bg-[#FAFAFA] px-2.5 pb-10 pt-[72px] sm:px-3 sm:pt-[81px]">
      <div className="on-dark relative isolate mx-auto flex min-h-[calc(100svh-132px)] max-w-[1896px] flex-col overflow-hidden rounded-[22px] bg-[#1C2A2A] sm:min-h-[max(640px,calc(100svh-120px))] lg:h-[calc(100svh-93px)] lg:min-h-0 lg:max-h-[880px]">
        {/* Photograph: oversized so the parallax never shows an edge. */}
        <div ref={photoRef} aria-hidden className="absolute inset-x-0 -top-[6%] h-[118%] will-change-transform">
          <Image
            src="/landing-hero-bg.jpg"
            alt=""
            fill
            priority
            sizes="100vw"
            className="hero-photo object-cover object-[50%_42%]"
          />
        </div>

        {/* Scrims: the forest at the bottom-left carries the type, so darken there and leave the peaks clear. */}
        <div
          aria-hidden
          className="absolute inset-0 bg-[linear-gradient(to_top,rgb(6_12_14/0.86)_0%,rgb(6_12_14/0.55)_32%,rgb(6_12_14/0.12)_58%,transparent_75%)]"
        />
        <div
          aria-hidden
          className="absolute inset-0 bg-[radial-gradient(90%_70%_at_0%_100%,rgb(6_12_14/0.55),transparent_70%)]"
        />
        {/* Phones: the headline sits higher, over the valley and snow, so it needs more shade behind it. */}
        <div
          aria-hidden
          className="absolute inset-0 bg-[linear-gradient(to_top,rgb(6_12_14/0.9)_0%,rgb(6_12_14/0.6)_45%,rgb(6_12_14/0.2)_70%,transparent_85%)] lg:hidden"
        />

        {/* Content anchors to the photo frame itself (its own inner padding), not the page grid: the type
            sits low-left on the dark forest and the card low-right, like a caption on the photograph. */}
        <div className="relative mt-auto grid gap-10 px-6 pb-8 pt-40 sm:px-10 sm:pb-12 lg:grid-cols-[1fr_auto] lg:items-end lg:gap-12 lg:px-12 lg:pb-12">
          <div className="max-w-[820px]">
            <h1 className="text-balance font-brand-serif text-[clamp(3rem,min(6vw_+_1.25rem,10.5svh),6.6rem)] font-normal leading-[0.94] tracking-[-0.025em] text-white">
              <span className="signal-line">
                <span style={rise(0)}>Frontier models,</span>
              </span>{' '}
              <span className="signal-line">
                <span style={rise(1)}>on your GPUs.</span>
              </span>
            </h1>

            <p
              className="hero-rise mt-5 max-w-[52ch] text-[16.5px] leading-[1.55] text-white/80 sm:text-[18px]"
              style={rise(2)}
            >
              Enclave is a sovereign inference platform. Qwen3, gpt-oss and DeepSeek run on GPUs you own, inside your VPC
              or an air-gapped data center, behind a governed OpenAI-compatible gateway.
            </p>

            <div className="hero-rise mt-8 flex flex-wrap items-center gap-x-6 gap-y-3 max-sm:flex-col max-sm:items-start max-sm:gap-y-1" style={rise(3)}>
              <a
                href={BOOK_DEMO}
                className="group inline-flex h-12 items-center gap-2 rounded-full bg-white px-6 text-[15px] font-medium text-[#0A0A0A] shadow-[0_10px_30px_-12px_rgb(0_0_0/0.6)] transition-[transform,background-color] duration-150 ease-out active:scale-[0.97] [@media(hover:hover)]:hover:bg-[#F0F0F0]"
              >
                Book a demo
                <ArrowUpRight
                  className="h-4 w-4 transition-transform duration-200 ease-out [@media(hover:hover)]:group-hover:-translate-y-0.5 [@media(hover:hover)]:group-hover:translate-x-0.5"
                  strokeWidth={2}
                />
              </a>
              <Link
                href="/demo"
                className="group inline-flex h-12 items-center gap-1.5 text-[15px] font-medium text-white/85 transition-[color,transform] duration-150 active:scale-[0.97] [@media(hover:hover)]:hover:text-white"
              >
                Watch the product demo
                <ArrowRight
                  className="h-4 w-4 transition-transform duration-200 ease-out [@media(hover:hover)]:group-hover:translate-x-0.5"
                  strokeWidth={2}
                />
              </Link>
            </div>

            {/* Below lg the answer card is hidden, so the proof travels as one compact line instead. */}
            <p
              className="hero-rise mt-7 inline-flex h-8 max-w-full items-center gap-2 whitespace-nowrap rounded-full border border-white/15 bg-white/10 px-3 font-brand-mono text-[11px] text-white/80 backdrop-blur-md lg:hidden"
              style={rise(4)}
            >
              <span aria-hidden className="signal-dot" />
              <span>
                your GPUs · gateway · <span className="max-[420px]:hidden">every call </span>audited
              </span>
            </p>
          </div>

          <div className="hero-card hidden lg:block">
            <AnswerCard />
          </div>
        </div>
      </div>

      {/* Proof line: quiet, one row, under the frame. */}
      <ul className="mx-auto mt-6 flex max-w-[1240px] flex-wrap items-center justify-center gap-x-8 gap-y-2 px-5 text-[13px] text-[#737373]">
        {PROOF.map((p) => (
          <li key={p} className="inline-flex items-center gap-2">
            <span aria-hidden className="h-1 w-1 rounded-full bg-[#A3A3A3]" />
            {p}
          </li>
        ))}
      </ul>
    </section>
  )
}
