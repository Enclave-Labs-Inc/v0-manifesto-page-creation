import type { Metadata } from 'next'
import { Analytics } from '@vercel/analytics/next'
import { geist, geistMono, instrumentSerif } from './fonts'
import JsonLd from '@/components/seo/json-ld'
import PageTransition from '@/components/PageTransition'
import { SITE, siteJsonLdGraph } from '@/lib/site'
import './globals.css'

// Icons come from app/icon.png and app/apple-icon.png; the share image from app/opengraph-image.tsx.
export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: {
    default: 'Enclave · Frontier AI for the air-gapped economy',
    template: '%s · Enclave',
  },
  description: SITE.description,
  applicationName: SITE.name,
  authors: [{ name: SITE.legalName, url: SITE.url }],
  creator: SITE.legalName,
  publisher: SITE.legalName,
  alternates: { canonical: '/' },
  openGraph: {
    type: 'website',
    siteName: SITE.name,
    locale: 'en_US',
    url: '/',
  },
  twitter: { card: 'summary_large_image' },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className={`${geist.variable} ${geistMono.variable} ${instrumentSerif.variable}`}>
      <head>
        <link rel="alternate" type="text/plain" href="/llms.txt" title="llms.txt" />
      </head>
      <body className="bg-[#FAFAFA] text-[#0A0A0A] antialiased font-brand">
        <JsonLd data={siteJsonLdGraph} />
        <PageTransition>{children}</PageTransition>
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
