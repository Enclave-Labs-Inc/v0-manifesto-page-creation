import { ImageResponse } from 'next/og'

// The default share card for every route without its own. ImageResponse's built-in font is
// Geist, the brand sans, so no font file is fetched or bundled.
export const alt = 'Enclave Labs: Frontier AI, behind your walls.'
export const size = { width: 1200, height: 630 }
export const contentType = 'image/png'

export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          padding: '80px 88px',
          background: '#0A0A0A',
          color: '#FFFFFF',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: 18 }}>
          <div style={{ width: 22, height: 22, background: '#E0312B' }} />
          <div style={{ fontSize: 30, letterSpacing: '-0.01em', color: '#E5E5E5' }}>Enclave</div>
        </div>
        <div
          style={{
            display: 'flex',
            flexDirection: 'column',
            fontSize: 96,
            lineHeight: 1.04,
            letterSpacing: '-0.035em',
          }}
        >
          <div style={{ display: 'flex' }}>Frontier AI,</div>
          <div style={{ display: 'flex' }}>behind your walls.</div>
        </div>
        <div style={{ display: 'flex', fontSize: 28, color: '#A3A3A3', letterSpacing: '0.01em' }}>
          Enclave Labs · getenclave.ai
        </div>
      </div>
    ),
    size,
  )
}
