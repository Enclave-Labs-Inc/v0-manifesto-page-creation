import type { Metadata } from 'next'
import Navigation from '@/components/site/navigation'
import HomeHero from '@/components/home/hero'
import Industries from '@/components/home/industries'
import Thesis from '@/components/home/thesis'
import SecurityBento from '@/components/home/security-bento'
import Stack from '@/components/home/stack'
import DeploymentPath from '@/components/home/deployment-path'
import Proof from '@/components/home/proof'
import ClosingCta from '@/components/home/closing-cta'
import SiteFooter from '@/components/home/site-footer'
import { PageGuides, Seam } from '@/components/home/frame'

export const metadata: Metadata = {
  title: 'Enclave · Frontier AI for the air-gapped economy',
  description:
    'The most valuable data never reaches the cloud. Enclave brings frontier-grade AI to defense, finance and healthcare on infrastructure you own, all the way to fully air-gapped. Every answer cited, every permission enforced.',
}

export default function Home() {
  return (
    <div className="min-h-screen bg-[#FAFAFA] font-brand text-[#0A0A0A]">
      <Navigation theme="light" contained />

      <main className="relative">
        <PageGuides />
        <HomeHero />
        <Seam />
        <Industries />
        <Seam />
        <Thesis />
        <SecurityBento />
        <Seam />
        <Stack />
        <Seam />
        <DeploymentPath />
        <Seam />
        <Proof />
        <Seam />
        <ClosingCta />
      </main>

      <SiteFooter />
    </div>
  )
}
