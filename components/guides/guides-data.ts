// Copy for the /guides pages. Every claim about Enclave or Ontos restates what the rest of the site
// already says (components/aeo/faq-data.ts, components/home/*, components/manifesto/data.ts,
// components/ontos/*); general statements stay non-numeric or cite a primary source listed under
// `sources`. The visible FAQ and the FAQPage JSON-LD both read `faq`, so they can't drift apart.
//
// Inline links use [label](href) inside paragraph and list text. FAQ answers carry no links, so the
// JSON-LD text is exactly what the page shows.

export type Block =
  | { type: 'p'; text: string }
  | { type: 'list'; items: string[] }
  | { type: 'quote'; text: string; cite: string }
  | { type: 'table'; caption: string; head: string[]; rows: string[][] }
  | { type: 'figure'; id: string; alt: string; caption: string; source: string }

export type GuideSection = {
  id: string
  /** The H2, phrased the way people ask it. */
  heading: string
  /** The one-sentence answer the section opens with. */
  answer: string
  blocks: Block[]
}

export type Source = { label: string; publisher: string; href: string }

export type Guide = {
  slug: string
  title: string
  /** Shorter title for the <title> tag when `title` would push it past ~60 characters. */
  seoTitle?: string
  /** Search-result description, 150–160 characters. */
  description: string
  /** Shown in the index and as the OG subtitle. */
  summary: string
  date: string
  isoDate: string
  shortAnswer: string
  sections: GuideSection[]
  faq: { q: string; a: string }[]
  sources: Source[]
}

export const GUIDE_AUTHOR = { name: 'Shashank Bhardwaj', role: 'Founder, Enclave Labs' }

const PUBLISHED = { date: '19 Dec 2026', isoDate: '2026-12-19' }

const NIST_AIR_GAP: Source = {
  label: 'Glossary: air gap (definition from CNSSI 4009-2022, from IETF RFC 4949)',
  publisher: 'NIST Computer Security Resource Center',
  href: 'https://csrc.nist.gov/glossary/term/air_gap',
}

const NIST_CLOUD: Source = {
  label: 'SP 800-145, The NIST Definition of Cloud Computing (September 2011)',
  publisher: 'NIST',
  href: 'https://csrc.nist.gov/pubs/sp/800/145/final',
}

const RAG_PAPER: Source = {
  label: 'Lewis et al., Retrieval-Augmented Generation for Knowledge-Intensive NLP Tasks (NeurIPS 2020)',
  publisher: 'arXiv',
  href: 'https://arxiv.org/abs/2005.11401',
}

const W3C_PROV: Source = {
  label: 'PROV-Overview: An Overview of the PROV Family of Documents (30 April 2013)',
  publisher: 'W3C',
  href: 'https://www.w3.org/TR/prov-overview/',
}

const ONTOS_REPO: Source = {
  label: 'Ontos source code, documentation and license (Apache-2.0)',
  publisher: 'Enclave Labs on GitHub',
  href: 'https://github.com/Enclave-Labs-Inc/Ontos',
}

const WIZ_MCP_2026: Source = {
  label: 'Model Context Protocol Security: A Practical Guide for 2026 (updated 21 December 2026)',
  publisher: 'Wiz',
  href: 'https://www.wiz.io/academy/ai-security/model-context-protocol-security',
}

const MCP_AUTHZ_SPEC: Source = {
  label: 'Authorization Security Considerations (specification 2026-07-28)',
  publisher: 'Model Context Protocol',
  href: 'https://modelcontextprotocol.io/specification/2026-07-28/basic/authorization/security-considerations',
}

const MAGELLAN_MCP_V270: Source = {
  label: '32 security fixes for the MCP reference servers: check what your agents run (9 December 2026)',
  publisher: 'Magellan Security',
  href: 'https://www.magellansec.com/blog/mcp-reference-servers-need-patching',
}

const I10X_MCP_MEMORY_CVES: Source = {
  label: 'Four critical mcp-memory-service flaws expose AI memory without login (23 December 2026)',
  publisher: 'i10X',
  href: 'https://i10x.ai/news/mcp-memory-service-four-critical-flaws-expose-ai-memory',
}

export const guides: Guide[] = [
  /* ---------------------------------------------------------------- */
  {
    slug: 'air-gapped-llms',
    title: 'Running LLMs in air-gapped environments',
    description:
      'What air-gapped means for AI, what has to run inside the perimeter (model, parsing, index, permissions, audit), the hard parts, and how Enclave approaches it.',
    summary:
      'What has to run inside the perimeter, the parts that usually stall a project, and the questions to ask any vendor.',
    ...PUBLISHED,
    shortAnswer:
      'To run a large language model in an air-gapped environment, everything that touches your data has to run inside the perimeter: the model, document parsing, the retrieval index, permissions and the audit log. Nothing can depend on a cloud API, a license server or an update check. The model itself is usually the easy part; the plumbing around it is where most projects stall.',
    sections: [
      {
        id: 'what-air-gapped-means',
        heading: 'What does air-gapped mean?',
        answer:
          'An air-gapped system has no network connection to the outside world, and data crosses the boundary only by hand, under human control.',
        blocks: [
          {
            type: 'quote',
            text: 'An interface between two systems at which (a) they are not connected physically and (b) any logical connection is not automated (i.e., data is transferred through the interface only manually, under human control).',
            cite: 'CNSSI 4009-2022, via the NIST glossary',
          },
          {
            type: 'p',
            text: 'In practice the word gets used loosely. A deployment inside your own cloud account is private, but it isn’t air-gapped: it still runs on a provider’s network. Hardware in your own data center is closer. A fully disconnected install, where nothing reaches the internet at all, is the strict meaning. Before comparing tools, it’s worth asking which of the three a team actually needs, because the engineering is very different at each step.',
          },
        ],
      },
      {
        id: 'why-regulated-teams-need-it',
        heading: 'Why do regulated teams need air-gapped AI?',
        answer:
          'Because their most important knowledge sits on networks kept apart from the internet on purpose, and sending it to an AI API isn’t allowed.',
        blocks: [
          {
            type: 'p',
            text: 'Defense contractors, banks and hospitals hold some of the most carefully built knowledge anywhere, and they have every reason to want AI that can read it. They also work under rules, good ones, that say the data can’t go to someone else’s servers. For them it isn’t a procurement question. It’s a hard stop.',
          },
          {
            type: 'p',
            text: 'So the teams where a wrong answer is expensive and an unsourced one is useless often get the least from AI. Loosening the rules isn’t the answer. The AI has to come to the data, and earn its place there.',
          },
        ],
      },
      {
        id: 'what-runs-locally',
        heading: 'What has to run locally?',
        answer:
          'Every component that reads, stores or reasons over your documents has to run inside the perimeter, along with everything that installs and updates it.',
        blocks: [
          {
            type: 'table',
            caption: 'Components of an air-gapped LLM system',
            head: ['Component', 'What it does', 'What breaks if it calls out'],
            rows: [
              ['Model', 'Generates the answer from retrieved passages', 'Prompts and documents leave the network'],
              ['Document parsing', 'Turns scans, PDFs and handwriting into text', 'Whole pages go to a third-party OCR service'],
              ['Retrieval index', 'Finds the passages relevant to a question', 'A copy of your corpus lives somewhere else'],
              ['Permissions', 'Decides which documents each person may see', 'Access depends on an identity service outside'],
              ['Audit log', 'Records every question and the answer it got', 'The evidence trail sits with a vendor'],
              ['Install and updates', 'Gets software and model weights onto the machines', 'Every upgrade needs an internet connection'],
            ],
          },
          {
            type: 'p',
            text: 'Retrieval-augmented generation, where the model answers from passages fetched out of your own documents, is the usual pattern. It means the index and the parser matter as much as the model: they are the parts that hold your data.',
          },
        ],
      },
      {
        id: 'hard-parts',
        heading: 'What are the hard parts?',
        answer:
          'The model is rarely the blocker; installation, updates, identity and trustworthy citations are.',
        blocks: [
          {
            type: 'list',
            items: [
              '**Model updates.** Models change every quarter. In a disconnected network, new weights arrive as a reviewed artifact carried across the gap. Keeping the index, permissions and audit trail independent of the model means you can switch models without rebuilding everything else.',
              '**Offline install.** Every container, package, dependency and set of weights has to ship in one bundle. A single license check or package download at install time breaks the whole thing.',
              '**Permissions without cloud identity.** There is no hosted identity provider to ask. Access rules have to come from the source systems the organization already runs, and they have to filter results before search runs, not after.',
              '**Citations.** Nobody inside the perimeter can cross-check an answer against the web. Each claim has to link to the exact passage it came from, and the system has to say so when the evidence is thin.',
              '**Document parsing.** Regulated archives are full of scans, stamps and handwriting. If the only good parser is a cloud API, those documents stay a blind spot.',
            ],
          },
        ],
      },
      {
        id: 'how-enclave-approaches-it',
        heading: 'How does Enclave approach air-gapped AI?',
        answer:
          'Enclave deploys into your own AWS account today, runs on hardware you own next, and is being built toward a fully disconnected install where nothing phones home.',
        blocks: [
          {
            type: 'p',
            text: 'Today Enclave deploys into your AWS account: your object storage, your KMS keys, your database and your audit logs, with no Enclave service inside the perimeter and Enclave staff kept out of your key policy. You point it at the model your company has already approved in Amazon Bedrock, Azure OpenAI or Vertex AI, running in your own account. The details are on the [security page](/security).',
          },
          {
            type: 'p',
            text: 'Next is the same single deployable on hardware you own, with on-prem sources like SharePoint Server, file shares and Confluence Data Center. After that, the goal is fully disconnected: local models, local document parsing, an offline install bundle, and nothing that phones home. Enclave Scribe, our self-hosted document model for scans, stamps, handwriting and multilingual text, is in training, so paper records stop being a blind spot.',
          },
          {
            type: 'p',
            text: 'Every answer links to the line it came from, permissions sync from each source and filter results before search, and every question, human or agent, gets a tamper-evident audit record. The retrieval engine keeps its index in your own object storage, with memory only as a cache; the [benchmark report](/releases/sovereign-search-at-scale) shows how it performs on real object storage, including what we got wrong. Ontos, our open-source knowledge graph, already ingests with local PDF parsing and a local model by default, with no network calls.',
          },
        ],
      },
      {
        id: 'questions-to-ask',
        heading: 'What should you ask an AI vendor about air-gapped deployment?',
        answer:
          'Ask where each component runs, what it calls out to, and what still works when the network is gone.',
        blocks: [
          {
            type: 'list',
            items: [
              'Where do the model, the parser and the index run, and who operates each one?',
              'Does anything need internet access at install time, at runtime or for licensing?',
              'How do new model weights and software updates get across the gap?',
              'Where do permissions come from, and are they applied before or after search?',
              'Can every answer be traced to a source passage, and who holds the audit log?',
              'What is available today, and what is on the roadmap?',
            ],
          },
          {
            type: 'p',
            text: 'If you want to see how Enclave answers these on your own documents, [book a demo](/demo).',
          },
        ],
      },
    ],
    faq: [
      {
        q: 'Can you run an LLM without internet access?',
        a: 'Yes, if the model weights and everything around them run on your own machines. The model, document parsing, retrieval index, permissions and audit log all have to work offline, and software and model updates have to be carried across the gap by hand.',
      },
      {
        q: 'Is a private cloud deployment the same as air-gapped?',
        a: 'No. A deployment in your own cloud account keeps data under your keys and in your storage, but it still runs on a provider’s network. Air-gapped, in the strict sense, means no network connection to the outside, with data crossing only by hand.',
      },
      {
        q: 'How do you update a model in an air-gapped network?',
        a: 'New weights are brought across the gap as a reviewed artifact, the same way other software is. It helps when the index, permissions and audit trail don’t depend on the model, so switching models doesn’t mean rebuilding everything else.',
      },
      {
        q: 'How do permissions work without cloud identity?',
        a: 'Access rules come from the source systems the organization already runs inside the perimeter. They should filter results before search runs, so people only get answers from documents they could already open.',
      },
      {
        q: 'Can Enclave run fully air-gapped today?',
        a: 'That is where it is going. Today Enclave deploys into your own AWS account, with no Enclave service inside the perimeter. Running on hardware you own comes next, and we are building toward a fully disconnected install: local models, local document parsing, an offline install bundle and nothing that phones home.',
      },
    ],
    sources: [NIST_AIR_GAP, RAG_PAPER],
  },

  /* ---------------------------------------------------------------- */
  {
    slug: 'enclave-vs-cloud-ai-assistants',
    title: 'Enclave vs cloud AI assistants for regulated industries',
    seoTitle: 'Enclave vs cloud AI assistants for regulated teams',
    description:
      'An honest comparison of Enclave and typical cloud AI assistants: where data and the index live, who holds the keys, permissions, citations, audit and setup.',
    summary:
      'Where the data lives, who holds the keys, how permissions and citations work, and where a cloud assistant is the simpler choice.',
    ...PUBLISHED,
    shortAnswer:
      'A typical cloud AI assistant runs on the vendor’s infrastructure, so your documents or an index of them live in the vendor’s cloud. Enclave runs inside your own environment, with the index, keys and audit logs in your account. Cloud assistants are faster to set up; Enclave is built for teams whose rules say the data can’t leave.',
    sections: [
      {
        id: 'comparison',
        heading: 'How do Enclave and cloud AI assistants compare?',
        answer:
          'The main difference is where the system runs: a cloud assistant runs in the vendor’s environment, Enclave runs in yours.',
        blocks: [
          {
            type: 'p',
            text: 'The right column describes the software-as-a-service category in general, where you use the provider’s application on the provider’s infrastructure without managing that infrastructure yourself. Individual products vary, and some offer options that narrow the gaps below, so check the specifics of any vendor you’re considering.',
          },
          {
            type: 'table',
            caption: 'Enclave compared with a typical cloud AI assistant',
            head: ['Criteria', 'Enclave', 'Typical cloud AI assistant (SaaS)'],
            rows: [
              ['Where data and the index live', 'Your own object storage, in your account', 'The vendor’s cloud'],
              ['Who holds the keys', 'You, in your KMS; Enclave staff are kept out of your key policy', 'Usually the vendor; some offer customer-managed keys'],
              ['Permission enforcement', 'Synced from each source and applied before search runs', 'Varies by product; often synced from connected tools'],
              ['Citations', 'Every claim links to the exact passage; thin evidence is flagged', 'Varies; many link to sources, at different depths'],
              ['Audit trail', 'Tamper-evident record of every question, in your database and logs', 'Held by the vendor, viewed or exported from an admin console'],
              ['Model choice', 'The model you approved in Bedrock, Azure OpenAI or Vertex AI', 'Usually chosen by the vendor'],
              ['Deployment', 'Your AWS account today; your hardware next; fully disconnected is the goal', 'Sign up and connect sources; nothing to run'],
              ['Setup speed', 'Slower: it runs in your account and your security team reviews it', 'Fast: no infrastructure to run'],
              ['Best for', 'Data that isn’t allowed to leave your environment', 'Data that may sit in a vendor’s cloud'],
            ],
          },
        ],
      },
      {
        id: 'where-data-lives',
        heading: 'Where does your data live?',
        answer:
          'With a cloud assistant, your content or an index of it lives in the vendor’s cloud; with Enclave, the index stays in your own object storage.',
        blocks: [
          {
            type: 'p',
            text: 'Any assistant that answers from your documents has to read and index them somewhere. In the SaaS model that is the provider’s infrastructure, under the provider’s operations team. Enclave keeps the index in your own object storage, with your keys, your database and your logs, and nothing is copied into someone else’s cloud. For many teams the SaaS arrangement is fine under contract. For a defense contractor, a bank or a hospital whose rules say the data can’t leave, it isn’t.',
          },
        ],
      },
      {
        id: 'permissions',
        heading: 'How are permissions enforced?',
        answer:
          'Enclave applies each source’s access rules before search runs, so nobody gets an answer from a document they couldn’t already open.',
        blocks: [
          {
            type: 'p',
            text: 'There are two broad approaches. One filters results after retrieval, which works until a filter is missed. The other applies permissions before search, so restricted documents never enter the candidate set. Enclave does the second, and when a source is skipped because someone can’t access it, the answer says so. Cloud assistants differ here product by product, which makes it one of the first questions worth asking.',
          },
        ],
      },
      {
        id: 'citations-and-audit',
        heading: 'Can you check the answers and audit the questions?',
        answer:
          'In Enclave every claim links to the line it came from, and every question, human or agent, is written to a tamper-evident audit record you hold.',
        blocks: [
          {
            type: 'p',
            text: 'Where an answer can’t be checked, it can’t be acted on. Enclave answers are cited and confidence-scored, and when the evidence is thin it says so instead of guessing. The audit record lives in your own database and logs, so your compliance team doesn’t need a vendor to produce it. Many cloud assistants also cite sources and keep logs; the difference is mainly who holds the record. See the [security page](/security) for how the pieces fit.',
          },
        ],
      },
      {
        id: 'model-choice',
        heading: 'Which model does each one use?',
        answer:
          'Enclave uses the model your company already trusts, running in your own account; a cloud assistant usually uses the model its vendor picked.',
        blocks: [
          {
            type: 'p',
            text: 'Point Enclave at the model you have approved in Amazon Bedrock, Azure OpenAI or Vertex AI, and switch when the next one ships. Local models on your own GPUs are next. Models change every quarter; the index, permissions and audit trail underneath them shouldn’t have to.',
          },
        ],
      },
      {
        id: 'when-saas-wins',
        heading: 'When is a cloud AI assistant the better choice?',
        answer:
          'If your data is allowed to sit in a vendor’s cloud and you want something working quickly, a cloud assistant is the simpler choice.',
        blocks: [
          {
            type: 'p',
            text: 'SaaS is genuinely easier to start with. There is no infrastructure to deploy, the vendor handles upgrades and scaling, and connecting sources is usually quick. For teams whose documents aren’t regulated, or whose rules allow a vetted vendor to host them, that speed is worth a lot. Enclave asks more of you at the start: it runs in your account, and your security team will want to review it. That trade is worth it only when the data can’t leave.',
          },
        ],
      },
      {
        id: 'how-to-decide',
        heading: 'How should a regulated team decide?',
        answer: 'Start from what your rules allow, then compare on evidence rather than adjectives.',
        blocks: [
          {
            type: 'list',
            items: [
              'Can this data be processed on a vendor’s infrastructure at all, under your rules and contracts?',
              'Who holds the encryption keys, and can the vendor’s staff reach your data?',
              'Are permissions applied before search, and does the answer say when a source was skipped?',
              'Does every answer link to the exact passage it came from?',
              'Who holds the audit record, and can you produce it without the vendor?',
              'Can you choose and change the model?',
            ],
          },
          {
            type: 'p',
            text: 'If the answer to the first question is no, see how Enclave runs in your environment: [book a demo](/demo).',
          },
        ],
      },
    ],
    faq: [
      {
        q: 'Are cloud AI assistants safe for regulated data?',
        a: 'It depends on your rules and contracts. Some regulated data may be processed by a vetted vendor under agreement; some may not leave your environment at all. Check what your obligations allow before comparing features.',
      },
      {
        q: 'Does Enclave send our data to Enclave Labs?',
        a: 'No. Enclave runs inside your environment. The index lives in your own object storage, with your keys, your database and your logs, and nothing is copied into someone else’s cloud. Enclave staff are kept out of your key policy.',
      },
      {
        q: 'Can Enclave use the same models as cloud assistants?',
        a: 'Enclave uses the model your company has already approved in Amazon Bedrock, Azure OpenAI or Vertex AI, running in your own account, and you can switch when the next one ships. Local models on your own GPUs are next.',
      },
      {
        q: 'Is Enclave harder to set up than a cloud assistant?',
        a: 'Yes, somewhat. A cloud assistant needs nothing deployed. Enclave deploys into your own AWS account, and your security team will want to review it. That extra step is what keeps the data, keys and audit logs in your hands.',
      },
      {
        q: 'How does Enclave enforce permissions?',
        a: 'Access rules sync from every connected source and filter results before search runs, not after. People only get answers from documents they could already open, and when a source is skipped because someone can’t access it, the answer says so.',
      },
    ],
    sources: [NIST_CLOUD],
  },

  /* ---------------------------------------------------------------- */
  {
    slug: 'knowledge-graph-vs-vector-rag',
    title: 'Knowledge graphs vs vector search for RAG',
    description:
      'When vector similarity search is enough for RAG, when typed relationships and provenance matter, and how Ontos, an open-source knowledge graph, fits in.',
    summary:
      'When similarity search is enough, when typed relationships and provenance matter, and how an open-source graph fits in.',
    ...PUBLISHED,
    shortAnswer:
      'Vector search finds passages that mean something similar to the question, which is enough when the answer sits in one or two passages. A knowledge graph stores typed entities and the relationships between them, which you need when the answer depends on how things connect, who owns what, or what was true on a given date. Many systems use both.',
    sections: [
      {
        id: 'what-vector-search-does',
        heading: 'What does vector search do in RAG?',
        answer:
          'Vector search turns text into embeddings and returns the passages closest in meaning to the question, which the model then answers from.',
        blocks: [
          {
            type: 'p',
            text: 'Retrieval-augmented generation pairs a language model with a retriever, so answers draw on your documents rather than only on what the model memorized in training. The usual retriever is a vector index: each chunk of text becomes an embedding, and a question is matched to the chunks nearest to it. It needs no schema, handles paraphrase well and is quick to set up.',
          },
        ],
      },
      {
        id: 'when-similarity-is-enough',
        heading: 'When is similarity search enough?',
        answer:
          'Similarity search is enough when the answer is written down in one place and the question uses language close to it.',
        blocks: [
          {
            type: 'list',
            items: [
              'Looking up a policy, a procedure or a definition.',
              'Summarizing what a particular document says.',
              'Finding the passage that discusses a topic, even when it uses different words.',
              'Questions where the newest document is always the right one.',
            ],
          },
        ],
      },
      {
        id: 'where-it-falls-short',
        heading: 'Where does similarity search fall short?',
        answer:
          'It falls short when the answer isn’t in any single passage but in how facts across many documents connect.',
        blocks: [
          {
            type: 'p',
            text: 'Ask “who owns the vendor risk review?” and the answer may depend on an org chart in one system and a handover message in another. Ask “which issuers share an auditor?” and no single passage holds the answer; it lives in relationships spread across filings. Ask “who was CFO on this date?” and two documents may disagree, because one replaced the other. Similar text isn’t the same as a connected fact, and a passage retrieved for sounding relevant can be out of date.',
          },
        ],
      },
      {
        id: 'what-a-graph-adds',
        heading: 'What does a knowledge graph add?',
        answer:
          'A knowledge graph stores typed entities and relationships, so you can follow connections, keep the source of every fact, and ask what was true on a date.',
        blocks: [
          {
            type: 'p',
            text: 'Instead of chunks of text, a graph holds things like people, companies and roles, with named relationships between them. That makes multi-step questions a matter of following edges rather than hoping the right passages land in the same context window. Two further properties matter in regulated work. Provenance means each fact records where it came from, so it can be checked. History means a changed fact is closed rather than overwritten, so earlier states stay queryable.',
          },
          {
            type: 'table',
            caption: 'Vector search compared with a knowledge graph for retrieval',
            head: ['Criteria', 'Vector search', 'Knowledge graph'],
            rows: [
              ['What it stores', 'Chunks of text as embeddings', 'Typed entities and relationships'],
              ['Good at', 'Finding passages similar in meaning', 'Following connections across documents'],
              ['Multi-step questions', 'Depends on the right chunks being retrieved together', 'Answered by traversing relationships'],
              ['Provenance', 'The chunk it came from', 'The source behind each fact'],
              ['Facts that change', 'Old and new passages both match', 'Old fact closed, history kept'],
              ['Setup', 'Quick; no schema needed', 'Needs an extraction step to build the graph'],
            ],
          },
        ],
      },
      {
        id: 'how-ontos-fits',
        heading: 'How does Ontos fit?',
        answer:
          'Ontos is Enclave Labs’ open-source knowledge graph: it turns documents into typed entities and relationships, keeps the source and history behind every fact, and is queried over REST or MCP.',
        blocks: [
          {
            type: 'p',
            text: 'Give Ontos your documents and it finds the connections. Names resolve across sources, so relationships form on their own. Every fact keeps its source: the document, the line and the extractor behind each relationship. Nothing is overwritten; when a newer document changes a fact, the old one is closed, not lost, so you can ask what was true on any date. Each query is written to a tamper-evident audit chain.',
          },
          {
            type: 'p',
            text: 'Ontos is released under Apache-2.0 and installs with pip install enclave-ontos. Any MCP client, such as Claude Code or Cursor, can point at your endpoint, or your own apps and agents can call the REST API. A hosted version is in private alpha; you can [join the waitlist](/ontos).',
          },
        ],
      },
      {
        id: 'use-both',
        heading: 'Should you use vector search, a knowledge graph or both?',
        answer:
          'Use both when you can: vector search to find what documents say, and a graph for how things connect.',
        blocks: [
          {
            type: 'p',
            text: 'That split is how the Enclave stack is built. The retrieval engine handles what documents say, keeping its index in your own object storage; Ontos handles how things connect. Keeping them separate means each can be tested and replaced on its own: you can inspect the graph without trusting the model, and benchmark retrieval by itself, as we did in our [retrieval benchmark report](/releases/sovereign-search-at-scale). If your questions are mostly lookups, start with vector search and add a graph when ownership, dependencies or dates start to matter.',
          },
        ],
      },
    ],
    faq: [
      {
        q: 'Is a knowledge graph better than vector search for RAG?',
        a: 'Neither is better in general. Vector search is quicker to set up and handles lookups well. A knowledge graph is better when answers depend on relationships across documents, on the source of each fact, or on what was true on a given date.',
      },
      {
        q: 'When should I add a knowledge graph to a RAG system?',
        a: 'Add one when questions start depending on who owns what, what depends on what, or how facts changed over time, and when you need to show where each fact came from.',
      },
      {
        q: 'What is provenance in a knowledge graph?',
        a: 'Provenance is the record of where a fact came from. In Ontos every fact keeps its source: the document, the line and the extractor behind each relationship.',
      },
      {
        q: 'Is Ontos open source?',
        a: 'Yes. The Ontos engine is open source under the Apache-2.0 license, published at github.com/Enclave-Labs-Inc/Ontos and installable with pip install enclave-ontos, so anyone can read the code and check the guarantees.',
      },
      {
        q: 'How do I query Ontos?',
        a: 'Over REST or MCP. Point any MCP client, such as Claude Code or Cursor, at your endpoint, or call the REST API from your own apps and agents.',
      },
    ],
    sources: [RAG_PAPER, W3C_PROV, ONTOS_REPO],
  },

  /* ---------------------------------------------------------------- */
  {
    slug: 'securing-mcp-servers-enterprise-ai',
    title: 'Securing MCP servers for enterprise AI',
    seoTitle: 'Securing MCP servers for enterprise AI',
    description:
      'How to secure Model Context Protocol servers in enterprise AI: authentication, RFC 8693 delegation, pre-search ACLs, and audit logging inside your VPC.',
    summary:
      'Why MCP deployments fail security review, the controls that close the gaps, and how Enclave and Ontos enforce identity, permissions, and audit logging.',
    date: '24 Dec 2026',
    isoDate: '2026-12-24',
    shortAnswer:
      'Securing Model Context Protocol servers in enterprise AI requires four controls enforced at the server boundary: bind policies that block unauthenticated network exposure, OAuth 2.1 or JWT verification with identity-provider delegation, pre-search permission filtering tied to source ACLs, and central audit logging for both allowed and rejected calls. Wiring checks into individual transports or relying on a shared service account leaves every connected system exposed.',
    sections: [
      {
        id: 'why-mcp-fails-security-review',
        heading: 'Why are MCP servers failing enterprise security reviews?',
        answer:
          'Most early MCP servers were written for local developer laptops, so teams deploy them into shared cloud environments without central authentication, network isolation, or per-user authorization.',
        blocks: [
          {
            type: 'p',
            text: 'Adoption outpaced security controls in 2026. According to [Wiz](https://www.wiz.io/academy/ai-security/model-context-protocol-security), MCP servers appear in at least 80% of observed cloud environments, and 5% of those environments run at least one internet-facing MCP server.',
          },
          {
            type: 'figure',
            id: 'mcp-reference-chart',
            alt: 'Three-panel chart of verified December 2026 MCP exposure and disclosure counts from Wiz, Magellan Security, and i10X.',
            caption:
              'Verified December 2026 counts only. Wiz (updated 21 December 2026): MCP servers in at least 80% of observed cloud environments, and 5% of those environments run at least one internet-facing MCP server. Magellan Security (9 December 2026): MCP reference servers v2.7.0 shipped 32 advisories — 5 critical (all in mcp-server-git), 11 high, 9 medium, 7 low; mcp-server-git accounted for 20 of the 32. i10X (22–23 December 2026): seven NVD CVEs for mcp-memory-service, including four CVSS 9.4 critical flaws such as CVE-2026-157276 (unauthenticated SSE) and CVE-2026-157277 (open OAuth DCR), plus three other CVEs in the same batch.',
            source: 'Wiz; Magellan Security; i10X',
          },
          {
            type: 'p',
            text: 'Recent disclosures show what happens when transport wrappers replace central security boundaries. On 5 December 2026, the MCP project shipped reference servers v2.7.0 with 32 security fixes (20 of the 32 advisories, including all 5 critical ones, were in mcp-server-git), documented by [Magellan Security](https://www.magellansec.com/blog/mcp-reference-servers-need-patching). On 22 December 2026, seven NVD CVEs were published for mcp-memory-service, including four CVSS 9.4 authentication flaws such as CVE-2026-157276 (unauthenticated SSE transport) and CVE-2026-157277 (open OAuth dynamic client registration), reported by [i10X](https://i10x.ai/news/mcp-memory-service-four-critical-flaws-expose-ai-memory).',
          },
          {
            type: 'p',
            text: 'The pattern across both incidents is the same. Teams attached authentication to individual endpoints or left local defaults open on network interfaces, while connecting the server to internal data with an over-privileged token.',
          },
        ],
      },
      {
        id: 'five-failure-modes',
        heading: 'Which failure modes should security teams audit first?',
        answer:
          'Security teams should audit network bind defaults, token delegation, tool-level authorization, upstream connector permissions, and audit coverage before allowing any MCP server near internal data.',
        blocks: [
          {
            type: 'table',
            caption: 'Common MCP deployment failure modes and the required control for each.',
            head: ['Failure mode', 'What breaks in practice', 'Required control'],
            rows: [
              [
                'Unauthenticated network bind',
                'A server meant for localhost binds to 0.0.0.0 or a reachable VPC port without login checks.',
                'Refuse non-loopback binds whenever authentication is disabled.',
              ],
              [
                'Asserted user identity',
                'An agent passes a user ID as a plain tool argument, allowing confused-deputy access to another employee\'s records.',
                'Verify a bearer JWT from the customer IdP and derive delegation from the RFC 8693 act.sub claim.',
              ],
              [
                'Shared service-account indexing',
                'One admin OAuth token crawls Slack, Drive, Confluence, or Jira into a shared index that returns restricted passages to any caller.',
                'Enforce source permissions before search or graph traversal so unauthorized rows never enter model context.',
              ],
              [
                'Transport-only auth wrappers',
                'Auth runs on one HTTP route while SSE, stdio, or in-process calls bypass the check.',
                'Enforce verification in both transport middleware and every tool handler, and log rejections at both layers.',
              ],
              [
                'Missing rejection audit logs',
                'Only successful tool calls are logged, leaving probing and failed delegation attempts invisible to CloudTrail or SIEM pipelines.',
                'Emit structured audit records for every query, including 401 and 403 rejections.',
              ],
            ],
          },
        ],
      },
      {
        id: 'identity-and-delegation',
        heading: 'How should identity and delegation work between an agent and an MCP server?',
        answer:
          'The MCP server must verify a cryptographic token minted by your identity provider and reject any tool argument that claims a different user.',
        blocks: [
          {
            type: 'p',
            text: 'The [MCP 2026-07-28 authorization specification](https://modelcontextprotocol.io/specification/2026-07-28/basic/authorization/security-considerations) requires OAuth 2.1 communication security, issuer validation, and credentials bound to the issuing authorization server. In an enterprise deployment, that stops a client from forwarding a generic token or spoofing who it represents.',
          },
          {
            type: 'p',
            text: 'In [Ontos](https://github.com/Enclave-Labs-Inc/Ontos), Enclave Labs\' open-source knowledge-graph runtime, caller authentication supports two strict modes controlled by ONTOS_AUTH_MODE:',
          },
          {
            type: 'list',
            items: [
              'In none mode, Ontos refuses any non-loopback network bind unless an operator explicitly sets ONTOS_ALLOW_UNAUTHENTICATED_BIND=1. Local development stays safe by default.',
              'In jwt mode, every HTTP request must carry a bearer JWT verified against a customer-configured issuer using a pinned public key or issuer JWKS over HTTPS. The user principal comes from the sub claim, and the acting agent comes from the RFC 8693 act.sub claim. If a caller supplies an acting_on_behalf_of argument that disagrees with the verified token, Ontos rejects the request.',
              'Rejected requests are audited twice: transport middleware logs HTTP 401 and 403 rejections, and per-tool checks log missing tokens on in-process transports.',
            ],
          },
          {
            type: 'figure',
            id: 'mcp-vpc-boundary',
            alt: 'Request path inside the customer VPC: agent bearer JWT, transport boundary, per-tool auth guard, pre-search ACL enforcement, and customer KMS plus audit.',
            caption:
              'Verified Enclave and Ontos controls inside the customer VPC. The agent presents a bearer JWT whose sub claim is the user principal and whose RFC 8693 act.sub claim is the acting agent. ONTOS_AUTH_MODE=none blocks non-loopback binds; jwt mode verifies issuer and audience with a pinned PEM or HTTPS JWKS. AuthRejectionAuditMiddleware logs 401/403. The per-tool guard rejects mismatched acting_on_behalf_of arguments and audits missing tokens on in-process transports. Pre-search enforcement makes one OpenFGA ListObjects call per request and filters acl_ref in Cypher before retrieval or graph traversal. Customer-managed KMS keys exclude Enclave principals; audit records stay in the customer account.',
            source: 'Ontos architecture docs and Enclave security page',
          },
        ],
      },
      {
        id: 'permissions-before-search',
        heading: 'Why must permissions run before search and graph traversal?',
        answer:
          'Post-retrieval filtering leaks restricted context into ranking, prompts, or tool outputs, whereas pre-search enforcement removes unauthorized documents and facts before the query executes.',
        blocks: [
          {
            type: 'p',
            text: 'Filtering answers after an LLM generates them does not protect sensitive records. If a restricted passage enters the context window, prompt injection or indirect phrasing can still extract it.',
          },
          {
            type: 'p',
            text: 'In Ontos\'s production authorization adapter for OpenFGA, every fact carries an acl_ref string. On each request, the server calls OpenFGA ListObjects once to resolve every ACL the verified caller can view, then passes that list into the database query so filtering executes inside Cypher with no per-edge RPC overhead. In Enclave\'s broader AWS deployment, permissions are enforced before search, data stays inside your VPC, and Enclave principals are excluded from your KMS key policy.',
          },
          {
            type: 'p',
            text: 'Enforcing permissions at query time is a security boundary, not a ranking optimization. In our [retrieval benchmark report](/releases/sovereign-search-at-scale), we retired an earlier claim that permission filtering during search improved recall after measurements showed no recall gain. Its purpose is strict data isolation.',
          },
        ],
      },
      {
        id: 'deployment-checklist',
        heading: 'What should a CISO verify before approving an MCP deployment?',
        answer:
          'Before approving an MCP server for internal data, a CISO should verify network residency, key ownership, central JWT verification, pre-search ACL enforcement, and removable deployment.',
        blocks: [
          {
            type: 'list',
            items: [
              'Confirm the server runs inside your own VPC or on-premise perimeter with no outbound dependency on a vendor cloud.',
              'Confirm encryption keys stay in your KMS with vendor principals excluded from the key policy.',
              'Confirm the server rejects non-loopback unauthenticated binds and validates JWT issuer, audience, and RFC 8693 delegation claims centrally.',
              'Confirm every connector maps source ACLs into pre-search filters rather than indexing behind one shared admin token.',
              'Confirm both successful queries and auth rejections write to your existing audit log or CloudTrail.',
            ],
          },
        ],
      },
    ],
    faq: [
      {
        q: 'Why is an unauthenticated MCP server dangerous inside a private VPC?',
        a: 'Any compromised workload, lateral-movement script, or misconfigured internal agent inside the VPC can call every exposed tool without login checks. If the MCP server holds a shared connector token, the caller inherits access to every connected repository, channel, or drive.',
      },
      {
        q: 'How does RFC 8693 delegation stop confused-deputy attacks in MCP?',
        a: 'RFC 8693 token exchange puts the end user in the sub claim and the acting agent in the act.sub claim inside a signed JWT from your identity provider. The MCP server reads identity from the verified token and rejects any tool argument that claims a different user.',
      },
      {
        q: 'Should permissions be checked before or after retrieval?',
        a: 'Permissions must be checked before retrieval and graph traversal. Pre-search filtering guarantees unauthorized passages and graph facts never reach the model context window.',
      },
      {
        q: 'How does Ontos enforce MCP permissions and audit logs?',
        a: 'Ontos enforces loopback-only binds when authentication is off, verifies bearer JWTs with RFC 8693 delegation in jwt mode, resolves viewable ACLs per request through OpenFGA ListObjects inside Cypher queries, and logs both allowed queries and 401 or 403 rejections.',
      },
      {
        q: 'Does Enclave require sending enterprise data to an external cloud?',
        a: 'No. Enclave deploys inside your own AWS account, uses your KMS keys with Enclave principals excluded from the key policy, and supports paths to on-premise and air-gapped environments.',
      },
    ],
    sources: [WIZ_MCP_2026, MCP_AUTHZ_SPEC, MAGELLAN_MCP_V270, I10X_MCP_MEMORY_CVES, ONTOS_REPO],
  },
]

export function getGuide(slug: string): Guide | undefined {
  return guides.find((g) => g.slug === slug)
}
