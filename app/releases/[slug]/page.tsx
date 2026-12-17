import type { ComponentType } from 'react'
import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import Navigation from '@/components/site/navigation'
import SiteFooter from '@/components/home/site-footer'
import { PageGuides } from '@/components/home/frame'
import ReleasesContent from '@/components/releases/releases-content'
import { getRelease, releases } from '@/components/releases/releases-data'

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
  return {
    title: `${release.title} · Enclave`,
    description: release.description,
  }
}

export default async function ReleaseDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>
}) {
  const { slug } = await params
  const release = getRelease(slug)
  const Report = release && Object.hasOwn(REPORTS, release.slug) ? REPORTS[release.slug] : undefined
  if (!Report) notFound()

  return (
    <div className="min-h-screen bg-[#FAFAFA] font-brand text-[#0A0A0A]">
      <Navigation theme="light" contained />
      <main className="relative">
        <PageGuides />
        <Report />
      </main>
      <SiteFooter />
    </div>
  )
}
