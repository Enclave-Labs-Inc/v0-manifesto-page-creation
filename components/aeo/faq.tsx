import { ChevronDown } from 'lucide-react'
import Reveal, { SectionHeading } from '@/components/home/reveal'
import JsonLd from '@/components/seo/json-ld'
import { ORG_ID } from '@/lib/site'
import type { FaqItem } from './faq-data'

/**
 * A plain question list in the home section language: mono eyebrow, sans headline, hairline rows.
 * Built on <details> so every answer is in the server HTML even while collapsed, and it opens
 * without JavaScript. Height animates where the browser can interpolate to `auto`
 * (::details-content + interpolate-size); elsewhere it simply snaps open, which is fine.
 */
export default function Faq({
  id,
  eyebrow = 'Questions',
  title,
  muted,
  items,
  surface = 'white',
}: {
  id: string
  eyebrow?: string
  title: string
  muted?: string
  items: FaqItem[]
  surface?: 'white' | 'paper'
}) {
  const schema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    publisher: { '@id': ORG_ID },
    mainEntity: items.map((item) => ({
      '@type': 'Question',
      name: item.q,
      acceptedAnswer: { '@type': 'Answer', text: item.a },
    })),
  }

  return (
    <section
      id={id}
      className={`scroll-mt-20 py-28 text-[#0A0A0A] sm:py-36 ${surface === 'white' ? 'bg-white' : 'bg-[#FAFAFA]'}`}
    >
      <JsonLd data={schema} />
      <div className="mx-auto grid max-w-[1240px] gap-12 px-5 sm:px-10 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-16">
        <SectionHeading eyebrow={eyebrow} title={title} muted={muted} />

        <Reveal delay={120}>
          <div className="border-t border-[#E5E5E5]">
            {items.map((item, i) => (
              <details
                key={item.q}
                // The first answer starts open: it carries the definition, so it should read without a click.
                open={i === 0}
                className="group border-b border-[#E5E5E5] [interpolate-size:allow-keywords] [&::details-content]:h-0 [&::details-content]:overflow-clip [&::details-content]:transition-[height,content-visibility] [&::details-content]:[transition-behavior:allow-discrete] [&::details-content]:duration-200 [&::details-content]:ease-[cubic-bezier(0.23,1,0.32,1)] open:[&::details-content]:h-auto motion-reduce:[&::details-content]:transition-none"
              >
                <summary className="flex cursor-pointer list-none items-start justify-between gap-6 rounded-[6px] py-5 text-left [&::-webkit-details-marker]:hidden">
                  <h3 className="text-[17px] font-medium leading-[1.4] tracking-[-0.015em] text-[#0A0A0A] sm:text-[18px]">
                    {item.q}
                  </h3>
                  <ChevronDown
                    aria-hidden
                    strokeWidth={1.75}
                    className="mt-[3px] h-4 w-4 shrink-0 text-[#737373] transition-transform duration-200 ease-[cubic-bezier(0.23,1,0.32,1)] group-open:rotate-180 motion-reduce:transition-none"
                  />
                </summary>
                <p className="max-w-[60ch] pb-6 pr-10 text-[16px] leading-[1.65] text-[#525252]">{item.a}</p>
              </details>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  )
}
