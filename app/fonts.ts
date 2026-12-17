import localFont from 'next/font/local'
import { Geist, Geist_Mono, Instrument_Serif, Inter_Tight, JetBrains_Mono } from 'next/font/google'

export const liberationSans = localFont({
  src: [
    {
      path: './fonts/LiberationSans-Regular.ttf',
      weight: '400',
      style: 'normal',
    },
    {
      path: './fonts/LiberationSans-Bold.ttf',
      weight: '700',
      style: 'normal',
    },
  ],
  variable: '--font-liberation-sans',
  display: 'swap',
})

export const interTight = Inter_Tight({
  subsets: ['latin'],
  weight: ['500', '600', '700'],
  variable: '--font-display',
  display: 'swap',
})

export const jetbrainsMono = JetBrains_Mono({
  subsets: ['latin'],
  weight: ['400', '500'],
  variable: '--font-jetbrains-mono',
  display: 'swap',
})

// Home brand type: Geist for precision, Instrument Serif italic as the one
// expressive voice for contrast lines.
export const geist = Geist({
  subsets: ['latin'],
  variable: '--font-geist',
  display: 'swap',
})

export const geistMono = Geist_Mono({
  subsets: ['latin'],
  variable: '--font-geist-mono',
  display: 'swap',
})

export const instrumentSerif = Instrument_Serif({
  subsets: ['latin'],
  weight: '400',
  style: ['normal', 'italic'],
  variable: '--font-instrument-serif',
  display: 'swap',
})
