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
import JsonLd from '@/components/seo/json-ld'
import { SITE, ORG_ID } from '@/lib/site'

const TITLE = 'Enclave · Frontier AI for the air-gapped economy'
const DESCRIPTION =
  'Enclave brings frontier-grade AI to defense, finance and healthcare on infrastructure you own, even air-gapped. Every answer cited, every permission enforced.'

export const metadata: Metadata = {
  // Brand-first on the home page, so it opts out of the '%s · Enclave' template.
  title: { absolute: TITLE },
  description: DESCRIPTION,
  alternates: { canonical: '/' },
  openGraph: { url: '/', title: TITLE, description: DESCRIPTION, type: 'website', siteName: 'Enclave' },
}

const softwareApplication = {
  '@context': 'https://schema.org',
  '@type': 'SoftwareApplication',
  '@id': `${SITE.url}/#software`,
  name: 'Enclave',
  applicationCategory: 'BusinessApplication',
  operatingSystem: 'Linux; on-premises; air-gapped',
  description: DESCRIPTION,
  url: SITE.url,
  publisher: { '@id': ORG_ID },
}

export default function Home() {
  return (
    <div className="min-h-screen bg-[#FAFAFA] font-brand text-[#0A0A0A]">
      <JsonLd data={softwareApplication} />
      <Navigation overlay="hero" contained />

      <main className="relative">
        <PageGuides />
        <HomeHero />
        <Seam />
        <Industries />
        <Seam />
        <Thesis />
        <Seam />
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
