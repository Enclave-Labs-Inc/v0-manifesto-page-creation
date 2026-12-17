import type { Metadata } from 'next'
import Navigation from '@/components/site/navigation'
import SiteFooter from '@/components/home/site-footer'
import { PageGuides } from '@/components/home/frame'
import ReleasesIndex from '@/components/releases/releases-index'
import { releases } from '@/components/releases/releases-data'
import JsonLd from '@/components/seo/json-ld'
import { SITE, ORG_ID } from '@/lib/site'

const TITLE = 'Releases'
const DESCRIPTION =
  'Enclave release notes and benchmark reports, with the numbers and full methodology behind each milestone: storage I/O, latency and retrieval quality.'

// No route image here, and a page-level openGraph drops the inherited one, so point at the root card.
export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: '/releases' },
  openGraph: {
    url: '/releases',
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
  name: 'Enclave releases',
  description: DESCRIPTION,
  url: `${SITE.url}/releases`,
  publisher: { '@id': ORG_ID },
  mainEntity: {
    '@type': 'ItemList',
    itemListElement: releases.map((release, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      url: `${SITE.url}/releases/${release.slug}`,
      name: release.title,
    })),
  },
}

export default function ReleasesPage() {
  return (
    <div className="min-h-screen bg-[#FAFAFA] font-brand text-[#0A0A0A]">
      <JsonLd data={collection} />
      <Navigation theme="light" contained />
      <main className="relative">
        <PageGuides />
        <ReleasesIndex />
      </main>
      <SiteFooter />
    </div>
  )
}
