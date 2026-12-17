import type { Metadata } from 'next'
import Navigation from '@/components/site/navigation'
import SiteFooter from '@/components/home/site-footer'
import { PageGuides } from '@/components/home/frame'
import ManifestoContent from '@/components/manifesto/manifesto-content'
import { FOUNDER, LINKEDIN_URL, OPENING } from '@/components/manifesto/data'
import JsonLd from '@/components/seo/json-ld'
import { SITE, ORG_ID, FOUNDER_ID } from '@/lib/site'

const TITLE = 'Manifesto'
const DESCRIPTION =
  'A letter from Enclave’s founder on why the teams that need AI most can’t reach it, what we believe about cited, permission-aware AI, and what we’re shipping.'
const URL = `${SITE.url}/manifesto`
// First commit of the letter as published (git log --diff-filter=A on sections/opening.tsx).
const PUBLISHED = '2026-12-17T19:26:22+05:30'

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: '/manifesto' },
  openGraph: {
    url: '/manifesto',
    title: `${TITLE} · Enclave`,
    description: DESCRIPTION,
    type: 'article',
    siteName: 'Enclave',
    publishedTime: PUBLISHED,
    authors: [LINKEDIN_URL],
  },
}

const article = {
  '@context': 'https://schema.org',
  '@type': 'Article',
  headline: `${OPENING.title} ${OPENING.muted}`,
  description: DESCRIPTION,
  datePublished: PUBLISHED,
  dateModified: PUBLISHED,
  author: { '@type': 'Person', '@id': FOUNDER_ID, name: FOUNDER, url: LINKEDIN_URL },
  publisher: { '@id': ORG_ID },
  mainEntityOfPage: URL,
  url: URL,
  image: `${URL}/opengraph-image`,
}

export default function ManifestoPage() {
  return (
    <div className="min-h-screen bg-[#FAFAFA] font-brand text-[#0A0A0A]">
      <JsonLd data={article} />
      <Navigation theme="light" contained />
      <main className="relative">
        <PageGuides />
        <ManifestoContent />
      </main>
      <SiteFooter />
    </div>
  )
}
