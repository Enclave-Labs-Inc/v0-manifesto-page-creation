import { SECTIONS } from '../data'
import { LetterSection, NoteRef, TextLink, prose } from './letter'

const Name = ({ children }: { children: string }) => (
  <span className="font-semibold text-[#0A0A0A]">{children}</span>
)

/** The four layers told as prose, and why they stay separate. */
export default function Building() {
  return (
    <LetterSection {...SECTIONS.building}>
      <div className={`space-y-6 ${prose}`}>
        <p>Enclave is four pieces, and we keep them apart on purpose.</p>
        <p>
          <Name>Enclave</Name> is the part people use: one place to ask what the organization knows,
          with cited, confidence-scored answers across Google Drive, Slack and GitHub, filtered by
          each person’s existing access. Underneath it, <Name>the retrieval engine</Name> handles
          what documents say. It’s a Rust shard store that keeps the index in your own object
          storage and treats memory only as a cache, so the index never leaves your account.
          <NoteRef n={1} from="b" />
        </p>
        <p>
          <Name>Ontos</Name> handles how things connect. It’s a knowledge graph of typed entities and
          relationships, where every fact keeps its source and its history and every query leaves
          an audit record, and it’s open source.
          <NoteRef n={2} /> <Name>Enclave Scribe</Name> reads the documents everything else
          depends on. It’s a self-hosted model that turns scans, PDFs, decks, handwriting and
          multilingual text into structured text without sending pages to a third-party API, and
          it’s still in training.
        </p>
        <p>
          Why four pieces instead of one? Because the people we build for have to be able to check
          what they run. Each layer has one job and a boundary you can see, so each can be audited
          and replaced on its own. You can inspect the graph without trusting the model, test
          retrieval by itself, and swap any one piece without rebuilding the rest. It’s also why
          Ontos already stands alone, and why Scribe will too once it earns it.
        </p>
      </div>
      <p className="mt-8 text-[15px] sm:text-[16px]">
        <TextLink href="/#product">See how they fit together →</TextLink>
      </p>
    </LetterSection>
  )
}
