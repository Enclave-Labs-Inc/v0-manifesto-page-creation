import type { Metadata } from 'next'
import Link from 'next/link'
import Navigation from '@/components/site/navigation'
import SiteFooter from '@/components/home/site-footer'
import { PageGuides } from '@/components/home/frame'
import PageHeader from '@/components/home/page-header'

export const metadata: Metadata = {
  title: 'Page not found',
  description: 'This page doesn’t exist. Start from the Enclave home page, the manifesto or the releases log.',
  // A missing page has no canonical; don't inherit the home page's.
  alternates: { canonical: null },
}

const LINKS = [
  { href: '/', label: 'Home', note: 'Frontier AI for the air-gapped economy' },
  { href: '/manifesto', label: 'Manifesto', note: 'Why we’re building Enclave' },
  { href: '/releases', label: 'Releases', note: 'What we’ve shipped, with the numbers' },
]

export default function NotFound() {
  return (
    <div className="min-h-screen bg-[#FAFAFA] font-brand text-[#0A0A0A]">
      <Navigation theme="light" contained />
      <main className="relative">
        <PageGuides />
        <section className="relative">
          <div className="mx-auto max-w-[1240px] px-5 pb-20 pt-[132px] sm:px-10 sm:pb-28 sm:pt-[156px]">
            <PageHeader
              eyebrow="404 · Not found"
              title="This page isn’t here."
              muted="The rest of the site is."
              body="The link may be old or mistyped. Pick up from one of these instead."
            >
              <ul className="max-w-[560px] border-t border-[#E5E5E5]">
                {LINKS.map((link) => (
                  <li key={link.href} className="border-b border-[#E5E5E5]">
                    <Link
                      href={link.href}
                      className="group flex min-h-[60px] items-center justify-between gap-6 py-4 transition-transform duration-150 ease-out active:scale-[0.99]"
                    >
                      <span>
                        <span className="signal-link text-[15.5px] font-medium tracking-[-0.01em] text-[#0A0A0A]">
                          {link.label}
                        </span>
                        <span className="mt-0.5 block text-[13.5px] text-[#737373]">{link.note}</span>
                      </span>
                      <span aria-hidden className="text-[#737373] transition-transform duration-150 ease-out [@media(hover:hover)]:group-hover:translate-x-0.5">
                        →
                      </span>
                    </Link>
                  </li>
                ))}
              </ul>
            </PageHeader>
          </div>
        </section>
      </main>
      <SiteFooter />
    </div>
  )
}
