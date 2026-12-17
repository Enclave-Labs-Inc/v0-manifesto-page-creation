// Copy for the /manifesto page, written as a letter from the founder. Every section reads from here
// so wording stays in one place. Approved positioning: frontier AI for the air-gapped economy.
// Phrases owned by other pages (do not reintroduce): "company brain", "enterprise search",
// "behind/inside your walls", "Trust is earned with numbers", "Measure in public" as a heading.
// Benchmark numbers live in the release report; the letter links to it through a note instead.

export const LETTER_DATE = 'December 2026'
export const FOUNDER = 'Shashank Bhardwaj'

export const CAL_URL = 'https://cal.com/shashank-bhardwaj-fwmii1/30min'
export const ONTOS_GITHUB = 'https://github.com/Enclave-Labs-Inc/Ontos'
export const BENCHMARK_REPORT = '/releases/sovereign-search-at-scale'
export const LINKEDIN_URL = 'https://www.linkedin.com/in/shashank-bhardwaj-1a92b9213/'
export const X_URL = 'https://x.com/theghost1623'

/** The letter's five sections, in order. Section headings and the margin rail both read from here. */
export const SECTIONS = {
  problem: { id: 'problem', numeral: 'I', name: 'The problem' },
  beliefs: { id: 'beliefs', numeral: 'II', name: 'What we believe' },
  building: { id: 'building', numeral: 'III', name: 'What we’re building' },
  shipping: { id: 'shipping', numeral: 'IV', name: 'What we’re shipping' },
  join: { id: 'join', numeral: 'V', name: 'Build it with us' },
} as const

/**
 * Reading time for the letter body (opening through "Thank you for reading", excluding the
 * signature and notes): 1,105 words counted from this file and the section components, at 230 wpm
 * = 4.8, rounded to 5. Recount if the copy changes materially.
 */
export const READ_MINUTES = 5

export const OPENING = {
  title: 'The teams that need AI most',
  muted: 'are the ones it can’t reach.',
  body: 'We started Enclave because of a pattern we couldn’t stop seeing. Defense contractors, banks and hospitals hold some of the most carefully built knowledge anywhere, and they have every reason to want AI that can read it. They also have rules, good ones, that say it can’t be sent to someone else’s servers. So the tools everyone else adopted in a year never arrived for them. This letter is about why we think that has to change, what we believe, and what we’re building.',
}

export const problem = [
  'Most organizations run on documents, threads, tickets, code and records spread across dozens of tools. The knowledge is there, but finding it means knowing where to look and who to ask. Keyword search matches words and misses how things connect. AI assistants answer fluently, but rarely show where an answer came from, and they need a copy of your data in someone else’s cloud.',
  'For most companies that’s an inconvenience. For a defense contractor, a bank or a hospital, it’s a hard stop. Their most important knowledge sits on networks kept apart from the internet on purpose, under rules that exist for good reasons. Sending it to an AI API isn’t a procurement question. It simply isn’t allowed.',
  'So the organizations whose work carries the highest stakes, where a wrong answer is expensive and an unsourced one is useless, get the least from AI. We don’t think the answer is to loosen the rules. We think the AI has to come to the data, and earn its place there.',
]

export type Belief = {
  statement: string
  reasoning: string
  rulesOut: string
  /** Footnote number attached to the end of the reasoning, when a note backs the claim. */
  note?: number
}

export const beliefs: Belief[] = [
  {
    statement: 'An answer without a source is a guess.',
    reasoning:
      'Every answer should point back to the document, message or record it came from, and say how sure it is. Where our customers work, an answer you can’t check is an answer you can’t act on, however confident it sounds.',
    rulesOut: 'answers that can’t name where they came from, and confidence we can’t show.',
  },
  {
    statement: 'Permissions travel with the data.',
    reasoning:
      'Nobody should see something they couldn’t already open. Access rules come from the source systems the organization already runs, not from a second copy that someone has to keep in sync by hand.',
    rulesOut: 'a separate permission model to maintain, and an index that shows more than the person asking may see.',
  },
  {
    statement: 'Connections matter as much as documents.',
    reasoning:
      'Knowing what a document says is half the job. The other half is knowing who owns what, what depends on what, and what was true on a given date. That takes a graph with history, not just an index of text.',
    rulesOut: 'treating an organization’s knowledge as a pile of text to be matched by keyword.',
  },
  {
    statement: 'Your knowledge stays on infrastructure you own.',
    reasoning:
      'Storage, keys, indexes and audit logs stay in your account. That shouldn’t be a premium tier. For the organizations we build for, it’s the only way AI gets through the door at all.',
    rulesOut: 'any version of Enclave that needs a copy of your data on our servers to work.',
  },
  {
    statement: 'Use the model you already trust.',
    reasoning:
      'Models change every quarter. The knowledge layer underneath them shouldn’t have to. You should be able to change the model and keep the index, the graph, the permissions and the audit trail.',
    rulesOut: 'tying you to a single model provider, whoever it is.',
  },
  {
    statement: 'Publish the results, including the bad ones.',
    reasoning:
      'We put our benchmarks in the open, with the bugs we found and the claims we had to retire along the way. If a number doesn’t hold up, you should hear it from us first.',
    rulesOut: 'claims we haven’t measured, and reports that only show the good runs.',
    note: 1,
  },
]

export type Ship = {
  state: 'Shipped' | 'Private alpha' | 'Building' | 'In training' | 'Next'
  when: string
  title: string
  body: string
  link?: { label: string; href: string; external?: boolean }
}

export const shipping: Ship[] = [
  {
    state: 'Shipped',
    when: 'May 2026',
    title: 'Retrieval engine benchmark, v0.0.1',
    body: 'Tested at scale on real object storage, and written up with the cache bug we caught and the permission claim we retired.',
    link: { label: 'Read the report', href: BENCHMARK_REPORT },
  },
  {
    state: 'Shipped',
    when: 'Open source',
    title: 'Ontos, the knowledge-graph layer',
    body: 'Released under Apache-2.0 and installable with pip install enclave-ontos.',
    link: { label: 'View on GitHub', href: ONTOS_GITHUB, external: true },
  },
  {
    state: 'Private alpha',
    when: 'Now',
    title: 'The hosted knowledge-graph platform',
    body: 'Ontos as a managed service: create a project, upload documents, and query the graph over REST or MCP.',
    link: { label: 'Join the waitlist', href: '/ontos' },
  },
  {
    state: 'Building',
    when: 'Now',
    title: 'Enclave v1.0',
    body: 'Drive, Slack and GitHub connectors, deployment into your AWS account, an app for asking, and an admin console for connectors, audit and tuning.',
  },
  {
    state: 'In training',
    when: 'Now',
    title: 'Enclave Scribe',
    body: 'Built for Enclave first, then released on its own once it clears the benchmark targets we’ve set for it. We’ll publish the numbers either way.',
  },
  {
    state: 'Next',
    when: 'After v1.0',
    title: 'More sources, more clouds',
    body: 'Confluence, Jira, Notion, Salesforce, SharePoint and Teams; GCP and Azure; and fully local models.',
  },
]

export type Note = {
  id: number
  text: string
  link: { label: string; href: string; external?: boolean }
}

export const notes: Note[] = [
  {
    id: 1,
    text: 'Retrieval engine benchmark, v0.0.1: the method, the results, the cache bug we caught and the permission claim we retired.',
    link: { label: 'Read the report', href: BENCHMARK_REPORT },
  },
  {
    id: 2,
    text: 'Ontos source code, documentation and license (Apache-2.0).',
    link: { label: 'github.com/Enclave-Labs-Inc/Ontos', href: ONTOS_GITHUB, external: true },
  },
]
