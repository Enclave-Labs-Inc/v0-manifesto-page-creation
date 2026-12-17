import type { Metadata } from 'next'
import Navigation from '@/components/site/navigation'
import SiteFooter from '@/components/home/site-footer'
import { PageGuides } from '@/components/home/frame'
import WaitlistContent from '@/components/waitlist/waitlist-content'

export const metadata: Metadata = {
  title: 'Join the waitlist · Enclave',
  description:
    'Enclave is onboarding a small group of design partners first. Request access and we’ll be in touch when a slot opens.',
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
