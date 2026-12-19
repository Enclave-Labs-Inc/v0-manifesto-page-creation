import type { Metadata } from 'next'
import Navigation from '@/components/site/navigation'
import SiteFooter from '@/components/home/site-footer'
import { PageGuides } from '@/components/home/frame'
import WaitlistContent from '@/components/waitlist/waitlist-content'

const TITLE = 'Join the waitlist'
const DESCRIPTION =
  'Request access to Enclave, frontier AI for the air-gapped economy. We’re onboarding a small group of design partners first and will reach out when a slot opens.'

// No route image here, and a page-level openGraph drops the inherited one, so point at the root card.
export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: '/waitlist' },
  openGraph: {
    url: '/waitlist',
    title: `${TITLE} · Enclave`,
    description: DESCRIPTION,
    type: 'website',
    siteName: 'Enclave',
    images: [{ url: '/opengraph-image', width: 1200, height: 630 }],
  },
}

export default function WaitlistPage() {
  return (
    <div className="min-h-screen bg-[#FAFAFA] font-brand text-[#0A0A0A]">
      <Navigation theme="light" contained />
      <main className="relative">
        <PageGuides />
        <WaitlistContent />
      </main>
      <SiteFooter />
    </div>
  )
}
