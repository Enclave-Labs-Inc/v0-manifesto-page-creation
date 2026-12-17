import { ImageResponse } from 'next/og'
import { OPENING } from '@/components/manifesto/data'

export const alt = 'Enclave manifesto: the teams that need AI most are the ones it can’t reach.'
export const size = { width: 1200, height: 630 }
export const contentType = 'image/png'

// Dark card shared in spirit with the other route images: eyebrow, headline, red mark, footer.
export default function Image() {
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
          MANIFESTO · A LETTER FROM THE FOUNDER
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', fontSize: 68, lineHeight: 1.08, letterSpacing: -2 }}>
          <span>{OPENING.title}</span>
          <span style={{ color: '#8A9494' }}>{OPENING.muted}</span>
        </div>
        <div style={{ display: 'flex', fontSize: 24, color: '#A3A3A3' }}>Enclave Labs · getenclave.ai</div>
      </div>
    ),
    size,
  )
}
