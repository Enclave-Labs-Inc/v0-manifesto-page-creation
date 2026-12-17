import { Linkedin } from 'lucide-react'
import Reveal from '@/components/home/reveal'
import { CAL_URL, FOUNDER, LETTER_DATE, LINKEDIN_URL, ONTOS_GITHUB, X_URL, notes } from '../data'
import { TextLink } from './letter'

function XIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor" aria-hidden>
      <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
    </svg>
  )
}

const social =
  'inline-flex h-9 w-9 items-center justify-center rounded-full border border-[#E5E5E5] text-[#525252] transition-[color,border-color,transform] duration-200 ease-out active:scale-[0.97] [@media(hover:hover)]:hover:border-[#D4D4D4] [@media(hover:hover)]:hover:text-[#0A0A0A]'

/** Signature, one quiet line of next steps, and the Notes the footnote markers point to. */
export default function Signature() {
  return (
    <>
      <Reveal className="mt-16">
        <div className="border-t border-[#E5E5E5] pt-10">
          <p className="font-brand-serif text-[30px] italic leading-none tracking-[-0.01em] text-[#0A0A0A]">
            {FOUNDER}
          </p>
          <p className="mt-3 text-[15px] text-[#525252]">Founder, with the Enclave team</p>
          <p className="mt-1 font-brand-mono text-[11px] uppercase tracking-[0.22em] text-[#737373]">
            <time dateTime="2026-12">{LETTER_DATE}</time>
          </p>
          <div className="mt-6 flex items-center gap-2.5">
            <a
              href={LINKEDIN_URL}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`${FOUNDER} on LinkedIn`}
              className={social}
            >
              <Linkedin className="h-4 w-4" strokeWidth={1.5} />
            </a>
            <a
              href={X_URL}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`${FOUNDER} on X`}
              className={social}
            >
              <XIcon className="h-[14px] w-[14px]" />
            </a>
          </div>
        </div>
      </Reveal>

      <Reveal className="mt-12">
        <p className="flex flex-wrap items-center gap-x-3 gap-y-2 text-[15px] text-[#525252]">
          <TextLink href={CAL_URL} external>
            Talk to us
          </TextLink>
          <span aria-hidden className="text-[#A3A3A3]">·</span>
          <TextLink href="/ontos">Join the Ontos waitlist</TextLink>
          <span aria-hidden className="text-[#A3A3A3]">·</span>
          <TextLink href={ONTOS_GITHUB} external>
            Contribute on GitHub
          </TextLink>
        </p>
      </Reveal>

      <aside aria-labelledby="notes-title" className="mt-20 border-t border-[#E5E5E5] pt-8">
        <h2
          id="notes-title"
          className="font-brand-mono text-[11px] uppercase tracking-[0.22em] text-[#666666]"
        >
          Notes
        </h2>
        <ol className="mt-5 space-y-3 text-[14px] leading-[1.65] text-[#525252]">
          {notes.map((n) => (
            <li key={n.id} id={`note-${n.id}`} className="flex scroll-mt-28 gap-3">
              <span className="w-4 shrink-0 font-brand-mono text-[12px] leading-[1.9] text-signal-ink">
                {n.id}
              </span>
              <span>
                {n.text}{' '}
                <TextLink href={n.link.href} external={n.link.external} inline>
                  {n.link.label}
                </TextLink>{' '}
                <a
                  href={`#note-ref-${n.id}-a`}
                  aria-label={`Back to the text for note ${n.id}`}
                  className="text-[#A3A3A3] transition-colors duration-200 ease-out [@media(hover:hover)]:hover:text-[#0A0A0A]"
                >
                  ↩
                </a>
              </span>
            </li>
          ))}
        </ol>
      </aside>
    </>
  )
}
