import type { CSSProperties } from 'react'
import PageHeader from '@/components/home/page-header'
import WaitlistForm from '@/components/waitlist/waitlist-form'

const rise = (i: number) => ({ '--i': i }) as CSSProperties

/** The whole waitlist page: one header, one form card, on the 1240 grid. */
export default function WaitlistContent() {
  return (
    <section className="relative">
      <div className="mx-auto grid max-w-[1240px] gap-12 px-5 pb-20 pt-[132px] sm:px-10 sm:pb-28 sm:pt-[156px] lg:grid-cols-[minmax(0,1fr)_minmax(0,540px)] lg:gap-16">
        <PageHeader
          eyebrow="Waitlist"
          title="Join the waitlist."
          body="Enclave is onboarding a small group of design partners first. Tell us a little about your team and we’ll be in touch."
        />

        {/* Card enters once with the shared home-rise (opacity, 14px lift, blur 6px to 0). */}
        <div
          className="home-rise self-start rounded-[16px] border border-[#E5E5E5] bg-white p-6 shadow-[0_1px_2px_rgb(0_0_0/0.04)] sm:p-8 lg:mt-1"
          style={rise(4)}
        >
          <WaitlistForm />
        </div>
      </div>
    </section>
  )
}
