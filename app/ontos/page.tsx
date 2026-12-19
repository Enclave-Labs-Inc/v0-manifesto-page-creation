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
import JsonLd from '@/components/seo/json-ld'
import { SITE, ORG_ID } from '@/lib/site'

const TITLE = 'Ontos, the open-source knowledge graph'
const DESCRIPTION =
  'Ontos is an open-source (Apache-2.0) knowledge graph for apps and agents by Enclave Labs. Give it documents; it finds the connections and cites every source.'
const GITHUB = SITE.ontosRepo

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: '/ontos' },
  openGraph: { url: '/ontos', title: `${TITLE} · Enclave`, description: DESCRIPTION, type: 'website', siteName: 'Enclave' },
}

const software = {
  '@context': 'https://schema.org',
  '@type': 'SoftwareApplication',
  '@id': `${SITE.url}/ontos#software`,
  name: 'Ontos',
  applicationCategory: 'DeveloperApplication',
  description: DESCRIPTION,
  url: `${SITE.url}/ontos`,
  license: 'https://www.apache.org/licenses/LICENSE-2.0',
  sameAs: [GITHUB],
  publisher: { '@id': ORG_ID },
  author: { '@id': ORG_ID },
  subjectOf: {
    '@type': 'SoftwareSourceCode',
    codeRepository: GITHUB,
    license: 'https://www.apache.org/licenses/LICENSE-2.0',
  },
}

export default function OntosPage() {
  return (
    <div className="min-h-screen bg-[#FAFAFA] font-brand text-[#0A0A0A]">
      <JsonLd data={software} />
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
