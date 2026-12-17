import { SECTIONS, shipping } from '../data'
import { LetterSection, TextLink, prose } from './letter'

/** A plain dated logbook: one hairline-separated row per item. */
export default function Shipping() {
  return (
    <LetterSection {...SECTIONS.shipping}>
      <p className={prose}>Where each piece stands as of this letter, good and unfinished alike.</p>
      <ul className="mt-10 border-b border-[#E5E5E5]">
        {shipping.map((s) => (
          <li
            key={s.title}
            className="grid gap-x-8 gap-y-2 border-t border-[#E5E5E5] py-6 sm:grid-cols-[132px_1fr]"
          >
            <p className="flex gap-3 font-brand-mono text-[11px] uppercase leading-[1.9] tracking-[0.16em] sm:flex-col sm:gap-0.5">
              <span className="text-[#0A0A0A]">{s.when}</span>
              <span className="text-[#737373]">{s.state}</span>
            </p>
            <div>
              <h3 className="text-[17px] font-semibold leading-[1.4] tracking-[-0.01em] text-[#0A0A0A]">
                {s.title}
              </h3>
              <p className="mt-1.5 text-[15px] leading-[1.65] text-[#404040] sm:text-[16px]">
                {s.body}
              </p>
              {s.link && (
                <p className="mt-2.5 text-[15px]">
                  <TextLink href={s.link.href} external={s.link.external}>
                    {s.link.label} →
                  </TextLink>
                </p>
              )}
            </div>
          </li>
        ))}
      </ul>
    </LetterSection>
  )
}
