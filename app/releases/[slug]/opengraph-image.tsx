import { ImageResponse } from 'next/og'
import { getRelease, releases } from '@/components/releases/releases-data'

export const alt = 'Enclave release benchmark report'
export const size = { width: 1200, height: 630 }
export const contentType = 'image/png'

// Matches the page: only releases with a report get an image.
export const dynamicParams = false

export function generateStaticParams() {
  return releases.map((release) => ({ slug: release.slug }))
}

export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const release = getRelease(slug)
  const title = release?.title ?? 'Enclave release'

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
          {`RELEASE ${release?.version ?? ''} · ${(release?.date ?? '').toUpperCase()}`}
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 28 }}>
          <div style={{ display: 'flex', fontSize: 68, lineHeight: 1.08, letterSpacing: -2 }}>{title}</div>
          {release?.keyNumber && (
            <div style={{ display: 'flex', alignItems: 'baseline', gap: 20 }}>
              <span style={{ fontSize: 56, color: '#FFFFFF' }}>{release.keyNumber}</span>
            </div>
          )}
        </div>
        <div style={{ display: 'flex', fontSize: 24, color: '#A3A3A3' }}>Enclave Labs · getenclave.ai</div>
      </div>
    ),
    size,
  )
}
