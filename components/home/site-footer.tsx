'use client'

import Link from 'next/link'
import { useState, type CSSProperties } from 'react'
import { ArrowUp, Check, Copy, Github, Linkedin } from 'lucide-react'
import { SITE } from '@/lib/site'
import EnclaveLogo from '@/components/site/enclave-logo'
import { useInView, usePrefersReducedMotion } from './use-in-view'

const EMAIL = 'contact@getenclave.ai'
const BOOK_DEMO = 'https://cal.com/shashank-bhardwaj-fwmii1/30min'

const COLUMNS = [
  {
    title: 'Product',
    links: [
      { label: 'Enclave', href: '/#product' },
      { label: 'Security', href: '/security' },
      { label: 'Deployment', href: '/#deployment' },
      { label: 'Watch the demo', href: '/demo' },
    ],
  },
  {
    title: 'Open source',
    links: [
      { label: 'Ontos', href: '/ontos' },
      { label: 'Ontos on GitHub', href: 'https://github.com/Enclave-Labs-Inc/Ontos' },
      { label: 'Benchmark report', href: '/releases/sovereign-search-at-scale' },
      { label: 'Releases', href: '/releases' },
    ],
  },
  {
    title: 'Company',
    links: [
      { label: 'Manifesto', href: '/manifesto' },
      { label: 'Guides', href: '/guides' },
      { label: 'Design partners', href: BOOK_DEMO },
      { label: 'Book a demo', href: BOOK_DEMO },
      { label: 'Contact', href: `mailto:${EMAIL}` },
    ],
  },
]

function XIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor" aria-hidden>
      <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
    </svg>
  )
}

const SOCIALS = [
  { label: 'Enclave Labs on LinkedIn', href: SITE.linkedin, Icon: Linkedin },
  { label: 'Enclave Labs on X', href: SITE.x, Icon: XIcon },
  { label: 'Enclave Labs on GitHub', href: SITE.github, Icon: Github },
]

/** Company profiles: the same three URLs the Organization JSON-LD lists in sameAs. */
function Socials() {
  return (
    <ul className="mt-5 flex items-center gap-2" aria-label="Enclave Labs elsewhere">
      {SOCIALS.map(({ label, href, Icon }) => (
        <li key={href}>
          <a
            href={href}
            target="_blank"
            rel="noopener noreferrer me"
            aria-label={label}
            className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[#E5E5E5] text-[#525252] transition-[transform,color,border-color] duration-150 ease-out active:scale-[0.97] [@media(hover:hover)]:hover:border-[#D4D4D4] [@media(hover:hover)]:hover:text-[#0A0A0A]"
          >
            <Icon className="h-4 w-4" strokeWidth={1.75} />
          </a>
        </li>
      ))}
    </ul>
  )
}

function CopyEmail() {
  const [copied, setCopied] = useState(false)

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(EMAIL)
      setCopied(true)
      setTimeout(() => setCopied(false), 1800)
    } catch {
      window.location.href = `mailto:${EMAIL}`
    }
  }

  // Both icons share one slot; the swap is a blurred crossfade so it reads
  // as one icon changing state rather than two icons trading places.
  const icon = (on: boolean) => ({
    opacity: on ? 1 : 0,
    transform: on ? 'scale(1)' : 'scale(0.6)',
    filter: on ? 'blur(0)' : 'blur(3px)',
  })

  return (
    <button
      type="button"
      onClick={copy}
      className="group inline-flex h-10 items-center gap-3 rounded-full border border-[#E5E5E5] bg-white pl-4 pr-1.5 text-[14px] text-[#0A0A0A] shadow-[0_1px_2px_rgb(0_0_0/0.04)] transition-[transform,border-color] duration-150 ease-out [@media(hover:hover)]:hover:border-[#D4D4D4] active:scale-[0.97]"
      aria-label={copied ? 'Email copied' : `Copy ${EMAIL}`}
    >
      {EMAIL}
      <span className="relative flex h-7 w-7 items-center justify-center rounded-full bg-[#0A0A0A] text-white">
        <Copy
          className="absolute h-3.5 w-3.5 transition-[opacity,transform,filter] duration-200 ease-out"
          style={icon(!copied)}
          strokeWidth={2}
        />
        <Check
          className="absolute h-3.5 w-3.5 transition-[opacity,transform,filter] duration-200 ease-out"
          style={icon(copied)}
          strokeWidth={2.4}
        />
      </span>
    </button>
  )
}

// The dot wordmark used to wipe up over 1.4s, so the band sat empty first. It now
// sweeps in left to right as one mask: the second mask layer is 250% wide (opaque
// 0-40%, soft edge to 60%) and slides from fully off to fully on. One composited
// property, no per-dot nodes, and the whole sweep fits in 350ms.
const VERTICAL_FADE = 'linear-gradient(180deg,#000 35%,rgb(0 0 0/0.3) 100%)'
const SWEEP = 'linear-gradient(90deg,#000 40%,transparent 60%)'

function wordmarkMask(shown: boolean, reduced: boolean): CSSProperties {
  const position = shown ? '0 0, 0% 0' : '0 0, 100% 0'
  const transition = reduced ? 'none' : 'mask-position 350ms cubic-bezier(0.23,1,0.32,1), -webkit-mask-position 350ms cubic-bezier(0.23,1,0.32,1)'
  return {
    maskImage: `${VERTICAL_FADE}, ${SWEEP}`,
    WebkitMaskImage: `${VERTICAL_FADE}, ${SWEEP}`,
    maskSize: '100% 100%, 250% 100%',
    WebkitMaskSize: '100% 100%, 250% 100%',
    maskRepeat: 'no-repeat',
    WebkitMaskRepeat: 'no-repeat',
    maskComposite: 'intersect',
    WebkitMaskComposite: 'source-in',
    maskPosition: position,
    WebkitMaskPosition: position,
    transition,
  }
}

export default function SiteFooter() {
  const [markRef, markInView] = useInView<HTMLDivElement>({ margin: '0px', threshold: 0.2 })
  const reduced = usePrefersReducedMotion()

  return (
    <footer className="relative overflow-hidden border-t border-[#E5E5E5] bg-white text-[#0A0A0A]">
      <div className="mx-auto max-w-[1240px] px-5 pt-16 sm:px-10 sm:pt-20">
        <div className="grid gap-14 md:grid-cols-[1.1fr_1.9fr] md:gap-10">
          <div>
            <Link href="/" aria-label="Enclave home" className="inline-flex transition-transform duration-150 ease-out active:scale-[0.97]">
              <EnclaveLogo theme="light" />
            </Link>
            <p className="mt-6 max-w-[30ch] text-[clamp(1.35rem,2vw,1.6rem)] font-medium leading-[1.2] tracking-[-0.025em]">
              Frontier AI for data that{' '}
              <span className="font-brand-serif font-normal italic text-[#737373]">can’t leave the building.</span>
            </p>
            <div className="mt-7">
              <CopyEmail />
            </div>
            <Socials />
          </div>

          <nav aria-label="Footer" className="grid grid-cols-2 gap-x-6 gap-y-10 sm:grid-cols-3">
            {COLUMNS.map((col) => (
              <div key={col.title}>
                <p className="font-brand-mono text-[11px] uppercase tracking-[0.18em] text-[#737373]">{col.title}</p>
                <ul className="mt-5 space-y-3">
                  {col.links.map((link) => (
                    <li key={link.label}>
                      <Link href={link.href} className="signal-link inline-block text-[14.5px] text-[#404040] transition-[color,transform] duration-150 ease-out active:scale-[0.97] [@media(hover:hover)]:hover:text-[#0A0A0A]">
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </nav>
        </div>
      </div>

      {/* The wordmark sits on the baseline of the page, cropped by the edge
          like a letterpress plate, and sweeps into view once. The legacy
          home-wordmark-wrap clip is switched off inline in favour of the mask. */}
      <div
        ref={markRef}
        data-in-view={markInView}
        className="home-wordmark-wrap relative mt-16 sm:mt-20"
        style={{ clipPath: 'none', transition: 'none' }}
      >
        <div className="mx-auto max-w-[1240px] px-5 sm:px-10">
          <p
            aria-hidden
            style={wordmarkMask(markInView || reduced, reduced)}
            className="home-wordmark -mb-[0.12em] select-none text-center font-brand text-[min(25vw,310px)] font-semibold leading-[0.82] tracking-[-0.065em]"
          >
            Enclave
          </p>
        </div>
      </div>

      <div className="relative border-t border-[#E5E5E5] bg-white">
        <div className="mx-auto flex max-w-[1240px] flex-col gap-4 px-5 py-6 font-brand-mono text-[11px] uppercase tracking-[0.14em] text-[#737373] sm:flex-row sm:items-center sm:justify-between sm:px-10">
          <p>© 2026 Enclave Labs, Inc.</p>
          <p className="hidden md:block">Runs where your data lives</p>
          <button
            type="button"
            onClick={() =>
              window.scrollTo({
                top: 0,
                behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth',
              })
            }
            className="group inline-flex w-fit items-center gap-2 uppercase transition-[color,transform] duration-150 ease-out [@media(hover:hover)]:hover:text-[#0A0A0A] active:scale-[0.97]"
          >
            Back to top
            <ArrowUp
              className="h-3.5 w-3.5 transition-transform duration-200 ease-out [@media(hover:hover)]:group-hover:-translate-y-0.5"
              strokeWidth={2}
            />
          </button>
        </div>
      </div>
    </footer>
  )
}
