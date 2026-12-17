import type { Metadata } from 'next'
import Navigation from '@/components/site/navigation'
import SiteFooter from '@/components/home/site-footer'
import { PageGuides, Seam } from '@/components/home/frame'
import OntosHero from '@/components/ontos/ontos-hero'
import Connections from '@/components/ontos/connections'
import AskDemo from '@/components/ontos/ask-demo'
import Guarantees from '@/components/ontos/guarantees'
import Developers from '@/components/ontos/developers'
import Waitlist from '@/components/ontos/waitlist'

export const metadata: Metadata = {
  title: 'Ontos · Enclave',
  description:
    'A managed knowledge-graph platform: give it your documents and it finds the connections, with provenance, history and an audit record behind every answer. Join the waitlist.',
}

export default function OntosPage() {
  return (
    <div className="min-h-screen bg-[#FAFAFA] font-brand text-[#0A0A0A]">
      <Navigation theme="light" contained />
      <main className="relative">
        <PageGuides />
        <OntosHero />
        <Seam />
        <Connections />
        <Seam />
        <AskDemo />
        <Seam />
        <Guarantees />
        <Seam />
        <Developers />
        <Seam />
        <Waitlist />
      </main>
      <SiteFooter />
    </div>
  )
}
