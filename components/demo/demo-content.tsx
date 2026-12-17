'use client'

import Link from 'next/link'
import { useRef, useState, type CSSProperties } from 'react'
import { ArrowRight, ArrowUpRight, Play } from 'lucide-react'
import PageHeader from '@/components/home/page-header'

const BOOK_DEMO = 'https://cal.com/shashank-bhardwaj-fwmii1/30min'

const rise = (i: number) => ({ '--i': i }) as CSSProperties

// What the walkthrough covers, in the order it appears on screen (read from the video's own captions).
const CHAPTERS = [
  'Connect sources',
  'Read every document',
  'Index on your storage',
  'Ask',
  'Trace to the passage',
  'Audit log',
]

// ffprobe: duration=86.300000. Replaced by the file's real length once its metadata loads.
const FALLBACK_SECONDS = 86

function formatLength(seconds: number) {
  const s = Math.round(seconds)
  return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`
}

export default function DemoContent() {
  const videoRef = useRef<HTMLVideoElement>(null)
  const [playing, setPlaying] = useState(false)
  const [seconds, setSeconds] = useState(FALLBACK_SECONDS)

  function play() {
    const v = videoRef.current
    if (!v) return
    void v.play()
    setPlaying(true)
  }

  function toggle() {
    const v = videoRef.current
    if (!v) return
    if (v.paused) play()
    else {
      v.pause()
      setPlaying(false)
    }
  }

  return (
    <section className="relative">
      <div className="mx-auto max-w-[1240px] px-5 pb-20 pt-[112px] sm:px-10 sm:pb-28 sm:pt-[128px]">
        <PageHeader
          eyebrow="Product demo"
          title="Watch it answer."
          muted="With sources you can click."
          body="Ask in plain language and follow every claim back to the exact passage it came from."
        />

        {/* Video in the same rounded frame as the home hero. Pulled up so the player starts in the first viewport. */}
        <div className="home-rise mt-10 sm:mt-12" style={rise(5)}>
          <div className="on-dark relative overflow-hidden rounded-[22px] border border-[#E5E5E5] bg-[#0A0A0A] shadow-[0_1px_2px_rgb(0_0_0/0.04),0_40px_100px_-40px_rgb(10_20_30/0.45)]">
            <video
              ref={videoRef}
              src="/enclave-product-demo.mp4"
              poster="/demo-poster.jpg"
              preload="metadata"
              className="aspect-video w-full object-cover"
              playsInline
              controls={playing}
              onClick={toggle}
              onEnded={() => setPlaying(false)}
              onLoadedMetadata={(e) => {
                const d = e.currentTarget.duration
                if (Number.isFinite(d) && d > 0) setSeconds(d)
              }}
            />

            {!playing && (
              <button
                type="button"
                onClick={play}
                className="group absolute inset-0 flex flex-col items-center justify-center gap-4 bg-[radial-gradient(ellipse_at_center,rgb(6_12_14/0.35),rgb(6_12_14/0.15)_70%)] outline-none"
              >
                {/* One centered control: 64px white disc. Press shrinks it; hover grows it only where hover exists. */}
                <span className="flex h-16 w-16 items-center justify-center rounded-full bg-white shadow-[0_10px_30px_-12px_rgb(0_0_0/0.6)] transition-transform duration-150 ease-[cubic-bezier(0.23,1,0.32,1)] group-focus-visible:ring-2 group-focus-visible:ring-white group-focus-visible:ring-offset-2 group-focus-visible:ring-offset-[#0A0A0A] group-active:scale-[0.97] [@media(hover:hover)]:group-hover:scale-[1.04]">
                  <Play aria-hidden className="ml-1 h-6 w-6 text-[#0A0A0A]" fill="currentColor" strokeWidth={0} />
                </span>
                <span className="text-[14px] font-medium text-white [text-shadow:0_1px_8px_rgb(0_0_0/0.5)]">
                  Watch the walkthrough · <span className="tabular-nums">{formatLength(seconds)}</span>
                </span>
              </button>
            )}
          </div>

          {/* Facts about this recording, not the product claims the home hero already makes. */}
          <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-3">
            <span className="inline-flex h-7 items-center gap-2 rounded-full border border-[#E5E5E5] bg-white px-3 font-brand-mono text-[11px] uppercase tracking-[0.12em] text-[#525252]">
              <span aria-hidden className="h-1.5 w-1.5 rounded-full bg-signal" />
              Walkthrough · <span className="tabular-nums">{formatLength(seconds)}</span>
            </span>
            <ol aria-label="What the walkthrough shows" className="flex flex-wrap items-center gap-x-2 gap-y-1 text-[13px] text-[#737373]">
              {CHAPTERS.map((c, i) => (
                <li key={c} className="inline-flex items-center gap-2">
                  {i > 0 && (
                    <span aria-hidden className="text-[#C4C4C4]">
                      /
                    </span>
                  )}
                  {c}
                </li>
              ))}
            </ol>
          </div>
        </div>

        {/* Next step: a calm panel, one primary action. */}
        <div
          className="home-rise mt-20 grid items-center gap-8 rounded-[16px] border border-[#E5E5E5] bg-white p-8 sm:mt-24 sm:p-10 lg:grid-cols-[1fr_auto]"
          style={rise(6)}
        >
          <div>
            <h2 className="font-brand text-[clamp(1.6rem,2.6vw,2.2rem)] font-semibold leading-[1.1] tracking-[-0.035em] text-[#0A0A0A]">
              Run it on your own data.{' '}
              <span className="font-brand-serif text-[1.06em] font-normal italic tracking-[-0.015em] text-[#737373]">
                In your own environment.
              </span>
            </h2>
            <p className="mt-3 max-w-[56ch] text-[16px] leading-[1.6] text-[#525252]">
              A 30-minute call to see Enclave against your sources, your permissions and your deployment constraints.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-x-6 gap-y-3">
            <a
              href={BOOK_DEMO}
              className="group inline-flex h-12 items-center gap-2 rounded-full bg-[#0A0A0A] px-6 text-[15px] font-medium text-white shadow-[0_1px_0_rgb(255_255_255/0.12)_inset,0_10px_30px_-10px_rgb(0_0_0/0.45)] transition-[transform,background-color] duration-150 ease-out active:scale-[0.97] [@media(hover:hover)]:hover:bg-[#262626]"
            >
              Book a demo
              <ArrowUpRight
                className="h-4 w-4 transition-transform duration-200 ease-out [@media(hover:hover)]:group-hover:-translate-y-0.5 [@media(hover:hover)]:group-hover:translate-x-0.5"
                strokeWidth={2}
              />
            </a>
            <Link
              href="/manifesto"
              className="group inline-flex h-12 items-center gap-1.5 text-[15px] font-medium text-[#525252] transition-[color,transform] duration-150 ease-out active:scale-[0.97] [@media(hover:hover)]:hover:text-[#0A0A0A]"
            >
              Read the manifesto
              <ArrowRight
                className="h-4 w-4 transition-transform duration-200 ease-out [@media(hover:hover)]:group-hover:translate-x-0.5"
                strokeWidth={2}
              />
            </Link>
          </div>
        </div>
      </div>
    </section>
  )
}
