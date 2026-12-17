import type { Metadata } from 'next'
import Navigation from '@/components/site/navigation'
import SiteFooter from '@/components/home/site-footer'
import { PageGuides } from '@/components/home/frame'
import ReleasesIndex from '@/components/releases/releases-index'

export const metadata: Metadata = {
  title: 'Releases · Enclave',
  description:
    'Milestones for Enclave, with the numbers and methodology behind each one.',
}

export default function ReleasesPage() {
  return (
    <div className="min-h-screen bg-[#FAFAFA] font-brand text-[#0A0A0A]">
      <Navigation theme="light" contained />
      <main className="relative">
        <PageGuides />
        <ReleasesIndex />
      </main>
      <SiteFooter />
    </div>
  )
}
