import type { Metadata } from 'next'
import Navigation from '@/components/site/navigation'
import SiteFooter from '@/components/home/site-footer'
import { PageGuides } from '@/components/home/frame'
import GuidesIndex from '@/components/guides/guides-index'
import { guides } from '@/components/guides/guides-data'
import JsonLd from '@/components/seo/json-ld'
import { SITE, ORG_ID } from '@/lib/site'

const TITLE = 'Guides'
const DESCRIPTION =
  'Guides from Enclave Labs on running AI where data can’t leave: air-gapped LLMs, Enclave vs cloud AI assistants, and knowledge graphs vs vector search for RAG.'

// No route image here, and a page-level openGraph drops the inherited one, so point at the root card.
export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: '/guides' },
  openGraph: {
    url: '/guides',
    title: `${TITLE} · Enclave`,
    description: DESCRIPTION,
    type: 'website',
    siteName: 'Enclave',
    images: [{ url: '/opengraph-image', width: 1200, height: 630 }],
  },
}

const collection = {
  '@context': 'https://schema.org',
  '@type': 'CollectionPage',
  name: 'Enclave guides',
  description: DESCRIPTION,
  url: `${SITE.url}/guides`,
  publisher: { '@id': ORG_ID },
  mainEntity: {
    '@type': 'ItemList',
    itemListElement: guides.map((guide, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      url: `${SITE.url}/guides/${guide.slug}`,
      name: guide.title,
    })),
  },
}

export default function GuidesPage() {
  return (
    <div className="min-h-screen bg-[#FAFAFA] font-brand text-[#0A0A0A]">
      <JsonLd data={collection} />
      <Navigation theme="light" contained />
      <main className="relative">
        <PageGuides />
        <GuidesIndex />
      </main>
      <SiteFooter />
    </div>
  )
}
