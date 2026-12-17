import type { Metadata } from 'next'
import Navigation from '@/components/site/navigation'
import SiteFooter from '@/components/home/site-footer'
import { PageGuides } from '@/components/home/frame'
import ManifestoContent from '@/components/manifesto/manifesto-content'

export const metadata: Metadata = {
  title: 'Manifesto · Enclave',
  description:
    'A letter from the founder: why the teams that need AI most are the ones it can’t reach, what we believe about cited, permission-aware AI on infrastructure you own, and what Enclave is shipping.',
}

export default function ManifestoPage() {
  return (
    <div className="min-h-screen bg-[#FAFAFA] font-brand text-[#0A0A0A]">
      <Navigation theme="light" contained />
      <main className="relative">
        <PageGuides />
        <ManifestoContent />
      </main>
      <SiteFooter />
    </div>
  )
}
