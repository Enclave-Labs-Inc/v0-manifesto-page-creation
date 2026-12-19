import { ImageResponse } from 'next/og'
import { getGuide, guides } from '@/components/guides/guides-data'

export const alt = 'Enclave guide'
export const size = { width: 1200, height: 630 }
export const contentType = 'image/png'

export const dynamicParams = false

export function generateStaticParams() {
  return guides.map((guide) => ({ slug: guide.slug }))
}

// Same dark card as the manifesto and release images: eyebrow with the red mark, headline, footer.
export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const guide = getGuide(slug)
  const title = guide?.title ?? 'Enclave guide'

  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          padding: '72px 80px',
          background: 'linear-gradient(135deg, #0A0A0A 0%, #1C2A2A 100%)',
          color: '#FFFFFF',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: 16, fontSize: 24, letterSpacing: 4, color: '#A3A3A3' }}>
          <div style={{ width: 14, height: 14, background: '#E0312B' }} />
          {`GUIDE · ${(guide?.date ?? '').toUpperCase()}`}
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 24 }}>
          <div style={{ display: 'flex', fontSize: 68, lineHeight: 1.08, letterSpacing: -2 }}>{title}</div>
          {guide && (
            <div style={{ display: 'flex', fontSize: 28, lineHeight: 1.4, color: '#8A9494', maxWidth: 960 }}>
              {guide.summary}
            </div>
          )}
        </div>
        <div style={{ display: 'flex', fontSize: 24, color: '#A3A3A3' }}>Enclave Labs · getenclave.ai</div>
      </div>
    ),
    size,
  )
}
