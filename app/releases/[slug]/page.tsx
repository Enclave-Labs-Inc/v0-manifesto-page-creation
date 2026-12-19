import type { ComponentType } from 'react'
import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import Navigation from '@/components/site/navigation'
import SiteFooter from '@/components/home/site-footer'
import { PageGuides } from '@/components/home/frame'
import ReleasesContent from '@/components/releases/releases-content'
import { getRelease, releases, type ReleaseMeta } from '@/components/releases/releases-data'
import { FOUNDER, LINKEDIN_URL } from '@/components/manifesto/data'
import JsonLd from '@/components/seo/json-ld'
import { SITE, ORG_ID, FOUNDER_ID } from '@/lib/site'

// Each slug renders its own report. A release listed in releases-data without an entry here
// 404s instead of silently showing another release's numbers.
const REPORTS: Record<string, ComponentType> = {
  'sovereign-search-at-scale': ReleasesContent,
}

export const dynamicParams = false

export function generateStaticParams() {
  return releases
    .filter((release) => Object.hasOwn(REPORTS, release.slug))
    .map((release) => ({ slug: release.slug }))
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>
}): Promise<Metadata> {
  const { slug } = await params
  const release = getRelease(slug)
  if (!release) return {}
  const path = `/releases/${release.slug}`
  return {
    title: release.title,
    description: release.metaDescription,
    alternates: { canonical: path },
    openGraph: {
      url: path,
      title: `${release.title} · Enclave`,
      description: release.metaDescription,
      type: 'article',
      siteName: 'Enclave',
      publishedTime: release.isoDate,
      modifiedTime: release.isoDate,
      authors: [LINKEDIN_URL],
    },
  }
}

function releaseJsonLd(release: ReleaseMeta) {
  const url = `${SITE.url}/releases/${release.slug}`
  return [
    {
      '@context': 'https://schema.org',
      '@type': 'TechArticle',
      headline: release.title,
      description: release.metaDescription,
      datePublished: release.isoDate,
      dateModified: release.isoDate,
      author: { '@type': 'Person', '@id': FOUNDER_ID, name: FOUNDER, url: LINKEDIN_URL },
      publisher: { '@id': ORG_ID },
      mainEntityOfPage: url,
      url,
      image: `${url}/opengraph-image`,
    },
    {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Releases', item: `${SITE.url}/releases` },
        { '@type': 'ListItem', position: 2, name: release.title, item: url },
      ],
    },
  ]
}

export default async function ReleaseDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>
}) {
  const { slug } = await params
  const release = getRelease(slug)
  const Report = release && Object.hasOwn(REPORTS, release.slug) ? REPORTS[release.slug] : undefined
  if (!release || !Report) notFound()

  return (
    <div className="min-h-screen bg-[#FAFAFA] font-brand text-[#0A0A0A]">
      <JsonLd data={releaseJsonLd(release)} />
      <Navigation theme="light" contained />
      <main className="relative">
        <PageGuides />
        <Report />
      </main>
      <SiteFooter />
    </div>
  )
}
