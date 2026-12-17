import type { Metadata } from 'next'
import Navigation from '@/components/site/navigation'
import SiteFooter from '@/components/home/site-footer'
import { PageGuides } from '@/components/home/frame'
import DemoContent from '@/components/demo/demo-content'

export const metadata: Metadata = {
  title: 'Demo · Enclave',
  description:
    'A walkthrough of Enclave answering real questions: connect sources, ask in plain language, and follow every claim back to the exact passage, with permissions checked before search.',
}

export default function DemoPage() {
  return (
    <div className="min-h-screen bg-[#FAFAFA] font-brand text-[#0A0A0A]">
      <Navigation theme="light" contained />
      <main className="relative">
        <PageGuides />
        <DemoContent />
      </main>
      <SiteFooter />
    </div>
  )
}
