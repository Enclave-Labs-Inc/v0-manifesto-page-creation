import { ArrowUpRight } from 'lucide-react'
import Reveal from '@/components/home/reveal'
import { Seam } from '@/components/home/frame'
import Faq from '@/components/aeo/faq'
import { ONTOS_FAQ } from '@/components/aeo/faq-data'
import { GITHUB_URL, SIGN_IN_URL, WAITLIST_URL } from './links'
import { ARROW_NUDGE, PRIMARY_BUTTON, SECONDARY_BUTTON } from './styles'

function WaitlistPanel() {
  return (
    <section id="waitlist" className="scroll-mt-20 bg-white py-28 text-[#0A0A0A] sm:py-36">
      <div className="mx-auto max-w-[1240px] px-5 sm:px-10">
        <Reveal>
          <p className="inline-flex items-center gap-2.5 font-brand-mono text-[11px] uppercase tracking-[0.22em] text-[#666666]">
            <span aria-hidden className="h-[6px] w-[6px] bg-signal" />
            Waitlist
          </p>
        </Reveal>
        <Reveal delay={60}>
          <h2 className="mt-6 max-w-[16ch] text-[clamp(2.4rem,5.4vw,4.6rem)] leading-[1] tracking-[-0.045em]">
            <span className="font-brand font-semibold">You bring the data.</span>{' '}
            <span className="font-brand-serif font-normal italic tracking-[-0.015em] text-[#737373]">
              We run everything else.
            </span>
          </h2>
        </Reveal>
        <Reveal delay={120}>
          <p className="mt-7 max-w-[52ch] text-[17px] leading-[1.65] text-[#525252]">
            The platform is almost ready. We’re onboarding teams in small groups.
          </p>
        </Reveal>
        <Reveal delay={180}>
          <div className="mt-10 flex flex-col items-start gap-3 sm:flex-row sm:items-center">
            <a href={WAITLIST_URL} className={PRIMARY_BUTTON}>
              Join the waitlist
              <ArrowUpRight
                className={`${ARROW_NUDGE} [@media(hover:hover)]:group-hover:-translate-y-0.5 [@media(hover:hover)]:group-hover:translate-x-0.5`}
                strokeWidth={2}
              />
            </a>
            <a href={SIGN_IN_URL} className={SECONDARY_BUTTON}>
              Already invited? Sign in
            </a>
          </div>
        </Reveal>
        <Reveal delay={240}>
          <p className="mt-16 inline-flex flex-wrap items-center gap-x-2.5 gap-y-1 border-t border-[#E5E5E5] pt-6 text-[14px] text-[#737373]">
            <span aria-hidden className="signal-dot" />
            The engine underneath is open, so anyone can check the guarantees.
            <a href={GITHUB_URL} target="_blank" rel="noopener noreferrer" className="signal-link font-medium text-[#0A0A0A]">
              Read the code
            </a>
          </p>
        </Reveal>
      </div>
    </section>
  )
}

// The short answers sit just above the ask, so the waitlist reads as the next step.
export default function Waitlist() {
  return (
    <>
      <Faq id="faq" title="About Ontos." muted="The short answers." items={ONTOS_FAQ} surface="paper" />
      <Seam />
      <WaitlistPanel />
    </>
  )
}
