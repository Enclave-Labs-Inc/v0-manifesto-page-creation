import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import Navigation from '@/components/site/navigation'
import SiteFooter from '@/components/home/site-footer'
import { PageGuides } from '@/components/home/frame'
import GuideArticle from '@/components/guides/guide-article'
import { GUIDE_AUTHOR, getGuide, guides, type Guide } from '@/components/guides/guides-data'
import { plain } from '@/components/guides/inline'
import { LINKEDIN_URL } from '@/components/manifesto/data'
import JsonLd from '@/components/seo/json-ld'
import { SITE, ORG_ID, FOUNDER_ID } from '@/lib/site'

export const dynamicParams = false

export function generateStaticParams() {
  return guides.map((guide) => ({ slug: guide.slug }))
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>
}): Promise<Metadata> {
  const { slug } = await params
  const guide = getGuide(slug)
  if (!guide) return {}
  const path = `/guides/${guide.slug}`
  return {
    title: guide.seoTitle ?? guide.title,
    description: guide.description,
    alternates: { canonical: path },
    openGraph: {
      url: path,
      title: `${guide.seoTitle ?? guide.title} · Enclave`,
      description: guide.description,
      type: 'article',
      siteName: 'Enclave',
      publishedTime: guide.isoDate,
      modifiedTime: guide.isoDate,
      authors: [LINKEDIN_URL],
    },
  }
}

/** Words a reader sees in the body: short answer, sections and FAQ. */
function wordCount(guide: Guide) {
  const text = [
    guide.shortAnswer,
    ...guide.sections.flatMap((s) => [
      s.heading,
      s.answer,
      ...s.blocks.flatMap((b) =>
        b.type === 'list'
          ? b.items
          : b.type === 'table'
            ? [...b.head, ...b.rows.flat()]
            : b.type === 'figure'
              ? [b.alt, b.caption, b.source]
              : [b.text],
      ),
    ]),
    ...guide.faq.flatMap((f) => [f.q, f.a]),
  ]
  return plain(text.join(' ')).split(/\s+/).filter(Boolean).length
}

function guideJsonLd(guide: Guide) {
  const url = `${SITE.url}/guides/${guide.slug}`
  return [
    {
      '@context': 'https://schema.org',
      '@type': 'Article',
      headline: guide.title,
      description: guide.description,
      datePublished: guide.isoDate,
      dateModified: guide.isoDate,
      wordCount: wordCount(guide),
      author: { '@type': 'Person', '@id': FOUNDER_ID, name: GUIDE_AUTHOR.name, url: LINKEDIN_URL },
      publisher: { '@id': ORG_ID },
      mainEntityOfPage: url,
      url,
      image: `${url}/opengraph-image`,
      citation: guide.sources.map((s) => s.href),
    },
    {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Guides', item: `${SITE.url}/guides` },
        { '@type': 'ListItem', position: 2, name: guide.title, item: url },
      ],
    },
    {
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      mainEntity: guide.faq.map((f) => ({
        '@type': 'Question',
        name: f.q,
        acceptedAnswer: { '@type': 'Answer', text: f.a },
      })),
    },
  ]
}

export default async function GuidePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const guide = getGuide(slug)
  if (!guide) notFound()

  return (
    <div className="min-h-screen bg-[#FAFAFA] font-brand text-[#0A0A0A]">
      {guideJsonLd(guide).map((data, i) => (
        <JsonLd key={i} data={data} />
      ))}
      <Navigation theme="light" contained />
      <main className="relative">
        <PageGuides />
        <GuideArticle guide={guide} />
      </main>
      <SiteFooter />
    </div>
  )
}
