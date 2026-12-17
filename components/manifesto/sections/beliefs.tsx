import { SECTIONS, beliefs } from '../data'
import { LetterSection, NoteRef, prose } from './letter'

/** Six beliefs as serif pull statements, each with its reasoning and what it rules out. */
export default function Beliefs() {
  return (
    <LetterSection {...SECTIONS.beliefs}>
      <p className={prose}>
        Six things we believe, and for each one, what it stops us from building.
      </p>
      <ol className="mt-14 space-y-16 sm:space-y-20">
        {beliefs.map((b) => (
          <li key={b.statement}>
            <p className="text-pretty font-brand-serif text-[clamp(1.75rem,3.2vw,2.25rem)] leading-[1.15] tracking-[-0.015em] text-[#0A0A0A]">
              {b.statement}
            </p>
            <p className={`mt-5 ${prose}`}>
              {b.reasoning}
              {b.note && <NoteRef n={b.note} />}
            </p>
            <p className="mt-4 text-[15px] leading-[1.65] text-[#525252] sm:text-[16px]">
              <span className="font-medium text-[#0A0A0A]">What this rules out:</span> {b.rulesOut}
            </p>
          </li>
        ))}
      </ol>
    </LetterSection>
  )
}
