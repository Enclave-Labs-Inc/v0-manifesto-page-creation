import { CAL_URL, ONTOS_GITHUB, SECTIONS } from '../data'
import { LetterSection, TextLink, prose } from './letter'

/** Who we're looking for, folded into the letter as one short passage. */
export default function Join() {
  return (
    <LetterSection {...SECTIONS.join}>
      <div className={`space-y-6 ${prose}`}>
        <p>
          We’re early, and we’d rather build this with the people who need it than guess at what
          they need. If your team’s most important knowledge can’t leave its network and you want
          answers you can check, we’re looking for{' '}
          <TextLink href={CAL_URL} external inline>
            design partners
          </TextLink>
          : you’d get early access and a direct line to the people building it. If you’re a
          developer who wants a knowledge graph for your apps or agents without running the
          infrastructure, the hosted Ontos platform is in{' '}
          <TextLink href="/ontos" inline>private alpha</TextLink>. And if you care about provenance,
          permissions and auditability in AI, the open-source layers are{' '}
          <TextLink href={ONTOS_GITHUB} external inline>
            where you can help shape it
          </TextLink>
          .
        </p>
        <p>Thank you for reading.</p>
      </div>
    </LetterSection>
  )
}
