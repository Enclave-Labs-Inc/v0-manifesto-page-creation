import type { Metadata } from 'next'
import Navigation from '@/components/site/navigation'
import SiteFooter from '@/components/home/site-footer'
import { PageGuides } from '@/components/home/frame'
import SecurityContent from '@/components/security/security-content'
import JsonLd from '@/components/seo/json-ld'
import { SITE, ORG_ID, WEBSITE_ID } from '@/lib/site'

const TITLE = 'Security'
const DESCRIPTION =
  'What stays inside the customer boundary with Enclave, how inference runs on GPUs the customer owns, the gateway and audit controls, and how to report a vulnerability.'

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: '/security' },
  openGraph: {
    url: '/security',
    title: `${TITLE} · Enclave`,
    description: DESCRIPTION,
    type: 'website',
    siteName: 'Enclave',
  },
}

const page = {
  '@context': 'https://schema.org',
  '@type': 'WebPage',
  '@id': `${SITE.url}/security#webpage`,
  url: `${SITE.url}/security`,
  name: `${TITLE} · Enclave`,
  description: DESCRIPTION,
  inLanguage: 'en-US',
  isPartOf: { '@id': WEBSITE_ID },
  about: { '@id': ORG_ID },
  publisher: { '@id': ORG_ID },
}

export default function SecurityPage() {
  return (
    <div className="min-h-screen bg-[#FAFAFA] font-brand text-[#0A0A0A]">
      <JsonLd data={page} />
      <Navigation theme="light" contained />
      <main className="relative">
        <PageGuides />
        <SecurityContent />
      </main>
      <SiteFooter />
    </div>
  )
}
