import type { Metadata } from 'next'
import Navigation from '@/components/site/navigation'
import SiteFooter from '@/components/home/site-footer'
import { PageGuides } from '@/components/home/frame'
import DemoContent from '@/components/demo/demo-content'
import JsonLd from '@/components/seo/json-ld'
import { SITE, ORG_ID } from '@/lib/site'

const TITLE = 'Product demo'
const DESCRIPTION =
  'Watch an Enclave application walkthrough in 86 seconds: connect sources, ask in plain language, trace claims to passages, and write an audit log. Retrieval is one tool on the platform.'

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: '/demo' },
  openGraph: {
    url: '/demo',
    title: `${TITLE} · Enclave`,
    description: DESCRIPTION,
    type: 'video.other',
    siteName: 'Enclave',
    videos: [{ url: `${SITE.url}/enclave-product-demo.mp4`, type: 'video/mp4' }],
  },
}

const video = {
  '@context': 'https://schema.org',
  '@type': 'VideoObject',
  name: 'Enclave product demo',
  description: DESCRIPTION,
  thumbnailUrl: `${SITE.url}/demo-poster.jpg`,
  // First commit of the video file (git log --diff-filter=A on public/enclave-product-demo.mp4).
  uploadDate: '2026-10-03T14:23:13+05:30',
  contentUrl: `${SITE.url}/enclave-product-demo.mp4`,
  duration: 'PT1M26S',
  publisher: { '@id': ORG_ID },
}

export default function DemoPage() {
  return (
    <div className="min-h-screen bg-[#FAFAFA] font-brand text-[#0A0A0A]">
      <JsonLd data={video} />
      <Navigation theme="light" contained />
      <main className="relative">
        <PageGuides />
        <DemoContent />
      </main>
      <SiteFooter />
    </div>
  )
}
