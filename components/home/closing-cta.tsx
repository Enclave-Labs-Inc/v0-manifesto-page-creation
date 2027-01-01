import Link from 'next/link'
import { ArrowUpRight } from 'lucide-react'
import EnclaveField from './enclave-field'
import Reveal from './reveal'
import { Seam } from './frame'
import Faq from '@/components/aeo/faq'
import { HOME_FAQ } from '@/components/aeo/faq-data'

function ClosingPanel() {
  return (
    <section className="relative overflow-hidden bg-[#FAFAFA] text-[#0A0A0A]">
      <div aria-hidden className="home-grid-light pointer-events-none absolute inset-0" />
      {/* The page closes on the same perimeter it opened with, now seen as a
          horizon rising from the bottom edge. */}
      <EnclaveField className="absolute inset-0 h-full w-full" centerY={1.02} tilt={0.34} tone="ink" />
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 top-0 h-[70%] bg-[radial-gradient(60%_80%_at_50%_35%,#FAFAFA_50%,rgb(250_250_250/0)_100%)]"
      />

      <div className="relative z-[2] mx-auto max-w-[1240px] px-5 pb-60 pt-32 text-center sm:px-10 sm:pb-72 sm:pt-40">
        <Reveal>
          <p className="inline-flex items-center gap-2.5 font-brand-mono text-[11px] uppercase tracking-[0.22em] text-[#666666]">
            <span aria-hidden className="h-[6px] w-[6px] bg-signal" />
            Design partner program
          </p>
        </Reveal>
        <Reveal delay={60}>
          <h2 className="mx-auto mt-6 max-w-[18ch] text-[clamp(2.5rem,6.2vw,5.4rem)] leading-[0.98] tracking-[-0.045em]">
            <span className="font-brand font-semibold">Run models on</span>{' '}
            <span className="font-brand-serif font-normal italic tracking-[-0.02em] text-[#737373]">GPUs you own.</span>
          </h2>
        </Reveal>
        <Reveal delay={120}>
          <p className="mx-auto mt-7 max-w-[54ch] text-[17px] leading-[1.65] text-[#525252]">
            We are working with a small group of government, energy, defense and bank teams whose data cannot leave
            their boundary. You get early access and a direct line to the people building Phase 1.
          </p>
        </Reveal>
        <Reveal delay={180}>
          <div className="mt-10 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <a
              href="https://cal.com/shashank-bhardwaj-fwmii1/30min"
              className="group inline-flex h-12 items-center gap-2 rounded-full bg-[#0A0A0A] px-6 text-[14.5px] font-medium text-white shadow-[0_1px_0_rgb(255_255_255/0.12)_inset,0_10px_30px_-10px_rgb(0_0_0/0.45)] transition-[transform,background-color] duration-150 [@media(hover:hover)]:hover:bg-[#262626] active:scale-[0.97]"
            >
              Book a demo
              <ArrowUpRight
                className="h-4 w-4 transition-transform duration-200 ease-out [@media(hover:hover)]:group-hover:-translate-y-0.5 [@media(hover:hover)]:group-hover:translate-x-0.5"
                strokeWidth={2}
              />
            </a>
            <Link
              href="/manifesto"
              className="inline-flex h-12 items-center rounded-full border border-[#E5E5E5] bg-white px-6 text-[14.5px] font-medium text-[#0A0A0A] shadow-[0_1px_2px_rgb(0_0_0/0.04)] transition-[transform,border-color] duration-150 [@media(hover:hover)]:hover:border-[#D4D4D4] active:scale-[0.97]"
            >
              Read the manifesto
            </Link>
          </div>
        </Reveal>
      </div>
    </section>
  )
}

// Answers to the questions buyers ask first, just before the ask.
export default function ClosingCta() {
  return (
    <>
      <Faq id="faq" title="Questions, answered." muted="Plainly." items={HOME_FAQ} />
      <Seam />
      <ClosingPanel />
    </>
  )
}
