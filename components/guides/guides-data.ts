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

const OWASP_LLM08_2025: Source = {
  label: 'LLM08:2025 Vector and Embedding Weaknesses',
  publisher: 'OWASP Gen AI Security Project',
  href: 'https://genai.owasp.org/llmrisk/llm082025-vector-and-embedding-weaknesses/',
}

const OPENFGA_QUERIES: Source = {
  label: 'Relationship Queries: Check, Read, Expand, ListObjects and ListUsers',
  publisher: 'OpenFGA',
  href: 'https://openfga.dev/docs/interacting/relationship-queries',
}

const OPENFGA_SEARCH_PERMS: Source = {
  label: 'Search With Permissions',
  publisher: 'OpenFGA',
  href: 'https://openfga.dev/docs/interacting/search-with-permissions',
}

const ZANZIBAR_ATC19: Source = {
  label: 'Zanzibar: Google\'s Consistent, Global Authorization System (USENIX ATC 2019)',
  publisher: 'USENIX',
  href: 'https://www.usenix.org/conference/atc19/presentation/pang',
}

const EU_AI_OMNIBUS: Source = {
  label: 'AI Omnibus enters into force (27 July 2026)',
  publisher: 'European Commission',
  href: 'https://digital-strategy.ec.europa.eu/en/news/ai-omnibus-enters-force',
}

const GDPR_ART5: Source = {
  label: 'Regulation (EU) 2016/679, Article 5, Principles relating to processing of personal data',
  publisher: 'EUR-Lex',
  href: 'https://eur-lex.europa.eu/legal-content/EN/TXT/HTML/?uri=CELEX:32016R0679',
}

const EU_AI_ACT_ART12: Source = {
  label: 'Article 12: Record-keeping',
  publisher: 'EU Artificial Intelligence Act',
  href: 'https://artificialintelligenceact.eu/article/12/',
}

const ONTOS_OPENFGA: Source = {
  label: 'OpenFGA authorization adapter (ontos/authz/openfga.py)',
  publisher: 'Enclave Labs on GitHub',
  href: 'https://github.com/Enclave-Labs-Inc/Ontos/blob/main/ontos/authz/openfga.py',
}

const ONTOS_LEXICAL: Source = {
  label: 'Lexical search (BM25), permissions and the visibility-scoped cache',
  publisher: 'Enclave Labs on GitHub',
  href: 'https://github.com/Enclave-Labs-Inc/Ontos/blob/main/docs/lexical-search.md',
}

const BSI_A5_PORTAL: Source = {
  label: 'AI Audit and Assurance Assessment Architecture (A5), Version 1.0 (December 2026)',
  publisher: 'German Federal Office for Information Security (BSI)',
  href: 'https://www.bsi.bund.de/EN/Themen/Unternehmen-und-Organisationen/Informationen-und-Empfehlungen/Kuenstliche-Intelligenz/A5/A5_node.html',
}

const I10X_BSI_A5: Source = {
  label: 'BSI A5 v1.0 AI Audit Framework: 55 OSCAL Controls and C5 Link (23 December 2026)',
  publisher: 'i10X',
  href: 'https://i10x.ai/news/bsi-a5-ai-audit-framework-55-oscal-controls-isae-3000-c5',
}

const LANGSMITH_BYOC_2026: Source = {
  label: 'LangSmith BYOC is now available on Azure and Google Cloud (19 December 2026)',
  publisher: 'StartupHub.ai',
  href: 'https://www.startuphub.ai/ai-news/artificial-intelligence/2026/langsmith-byoc-is-now-available-on-azure-and-google-cloud',
}

const PINECONE_BYOC_2026: Source = {
  label: 'Pinecone BYOC: Trusted AI Knowledge in the Customer Cloud (23 September 2026)',
  publisher: 'Pinecone',
  href: 'https://www.pinecone.io/blog/byoc-generally-available/',
}

const AWS_KMS_EXTERNAL: Source = {
  label: 'Allowing users in other accounts to use a KMS key',
  publisher: 'AWS Documentation',
  href: 'https://docs.aws.amazon.com/kms/latest/developerguide/key-policy-modifying-external-accounts.html',
}

const AWS_KMS_ACCESS: Source = {
  label: 'KMS key access and permissions',
  publisher: 'AWS Documentation',
  href: 'https://docs.aws.amazon.com/kms/latest/developerguide/control-access.html',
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

  /* ---------------------------------------------------------------- */
  {
    slug: 'permission-aware-rag-enterprise-acls',
    title: 'Permission-aware RAG at the enterprise ACL boundary',
    seoTitle: 'Permission-aware RAG at the enterprise ACL boundary',
    description:
      'Permission-aware RAG should enforce enterprise ACLs before search. How OpenFGA ListObjects, acl_ref filters, and scoped caches keep restricted facts out.',
    summary:
      'Why source ACLs have to constrain retrieval before ranking, how Ontos applies OpenFGA ListObjects inside the query, and what the retrieval benchmark did not show.',
    date: '28 Dec 2026',
    isoDate: '2026-12-28',
    shortAnswer:
      'Permission-aware RAG enforces the caller\'s source ACLs before search and graph traversal, so a restricted passage or fact never enters ranking, the model context, or the answer. Filtering the answer after retrieval is too late if the restricted text already reached the model. In Ontos, one OpenFGA ListObjects call per request returns the ACL references the verified caller can view, and the store query keeps only facts whose acl_ref is in that list.',
    sections: [
      {
        id: 'what-permission-aware-rag-means',
        heading: 'What does permission-aware RAG mean at the enterprise ACL boundary?',
        answer:
          'It means the retrieval step may return only documents and facts the caller could already open in the source system.',
        blocks: [
          {
            type: 'p',
            text: 'Enterprise search fails a security review when the index is built with one broad connector account and every employee can query the whole index. [OWASP LLM08:2025](https://genai.owasp.org/llmrisk/llm082025-vector-and-embedding-weaknesses/) describes the failure directly. Inadequate or misaligned access controls can let a model retrieve and disclose personal data, proprietary information, or other sensitive content. In a shared embedding store, embeddings from one group can be retrieved for another group\'s query.',
          },
          {
            type: 'p',
            text: 'OWASP\'s mitigation is a permission-aware store, with logical and access partitioning so different classes of users cannot read each other\'s data. It also asks for detailed logs of retrieval activity. Those two controls belong in the query path, before a passage is handed to the model.',
          },
          {
            type: 'p',
            text: 'The [Enclave security page](/security) states the product rule in the same place. Access rules sync from every connected source and filter results before search runs, not after. People only get answers from documents they could already open.',
          },
        ],
      },
      {
        id: 'why-post-retrieval-filtering-leaks',
        heading: 'Why does filtering after retrieval leak restricted context?',
        answer:
          'A filter on the displayed answer does not remove restricted text that ranking, the prompt, or a tool result already used.',
        blocks: [
          {
            type: 'p',
            text: 'OpenFGA documents one common pattern as [search, then check](https://openfga.dev/docs/interacting/search-with-permissions). The database filters and sorts first. The application then calls Batch Check and drops objects the user cannot access. OpenFGA recommends that pattern when the candidate set is small. It is a valid way to hide a result from a user interface.',
          },
          {
            type: 'p',
            text: 'It is the wrong boundary for RAG when the retrieved text is placed in the model context before the check. The model can repeat, paraphrase, or be steered toward text that a later filter removes from the screen. Ranking has the same problem in a quieter form. [Ontos lexical search](https://github.com/Enclave-Labs-Inc/Ontos/blob/main/docs/lexical-search.md) computes BM25 statistics only over facts the caller may see. If store-wide statistics were used, forbidden facts would change the scores and the order of visible results, which would reveal that those facts exist.',
          },
          {
            type: 'table',
            caption: 'Where a permission check sits, and what can still leak.',
            head: ['Check placement', 'What the query does', 'What can still leak'],
            rows: [
              [
                'After the answer is shown',
                'The model sees retrieved passages, then a filter edits the reply.',
                'Restricted text can already be in the prompt, the tool output, or a paraphrase.',
              ],
              [
                'After search, before display',
                'Search ranks the full candidate set, then Batch Check drops unauthorized hits.',
                'Scores and result order can reflect documents the caller cannot open. Dropped hits can also leave a short page.',
              ],
              [
                'Before search',
                'The query is limited to ACL references the caller can view.',
                'Restricted facts stay out of ranking, traversal, and model context.',
              ],
            ],
          },
          {
            type: 'figure',
            id: 'acl-boundary-paths',
            alt: 'Two request paths inside a customer VPC. The left path searches first and filters later. The right path resolves OpenFGA ListObjects, filters acl_ref in the query, and reuses a visibility-scoped NetworkX cache.',
            caption:
              'Left: a broken post-retrieval path. Search runs over the shared index, restricted passages can enter ranking and model context, and a later check edits what the user sees. Right: the Ontos path inside the customer VPC. The verified caller is resolved with one OpenFGA ListObjects call for the view relation. The returned acl_ref list is applied in the store query before retrieval or traversal. On NetworkX, the lexical index is cached per visibility scope, keyed by allowed ACLs, acl subject, and as_of. Neo4j does not use that cache.',
            source: 'Ontos openfga.py, Ontos lexical search docs, OpenFGA Search With Permissions',
          },
        ],
      },
      {
        id: 'how-acls-apply-before-search',
        heading: 'How should ACLs be applied before search?',
        answer:
          'Resolve the ACL references the caller can view, then constrain the database query with that list before ranking or traversal.',
        blocks: [
          {
            type: 'p',
            text: 'The [ListObjects API](https://openfga.dev/docs/interacting/relationship-queries) returns the objects of one type that a user has a given relationship with. OpenFGA lists this as Option 3 in Search With Permissions: build a list of IDs, then search. The database filter is restricted to the IDs returned. OpenFGA also warns that ListObjects gets expensive as the authorized set grows, and that relations with `and` or `but not` cost more than relations with `or`.',
          },
          {
            type: 'p',
            text: 'Ontos uses that shape on ACL references, not on every document id. In [ontos/authz/openfga.py](https://github.com/Enclave-Labs-Inc/Ontos/blob/main/ontos/authz/openfga.py), the object type is `acl`. Each fact carries an `acl_ref`, such as `acl:sensitive`. The relation checked is `view`. The adapter does not distinguish read, write, and approve. The server calls ListObjects once per request and passes the list to the store, so the filter runs in the query. The adapter comment describes that query filter as Cypher, which is the Neo4j path.',
          },
          {
            type: 'p',
            text: 'Identity has to be verified before that list means anything. In `jwt` mode, Ontos takes the principal from the token `sub` claim and the acting agent from the RFC 8693 `act.sub` claim. An `acting_on_behalf_of` argument that disagrees with the token is rejected. A lookup by id follows the same rule as search. `provenance(fact_id)` returns `null` when the fact is outside the caller\'s ACLs, the same response as a missing fact.',
          },
          {
            type: 'p',
            text: '[Zanzibar](https://www.usenix.org/conference/atc19/presentation/pang) is Google\'s authorization system for storing and evaluating access control lists across services including Drive and Calendar. Zanzibar reported a 95th-percentile latency below 10 milliseconds and availability above 99.999% over 3 years of production use. Those figures describe Google\'s authorization service. They are not Ontos measurements.',
          },
        ],
      },
      {
        id: 'visibility-scoped-cache',
        heading: 'What does a visibility-scoped cache have to remember?',
        answer:
          'A lexical cache is safe only when its key includes the caller\'s visibility, and when a write that changes visibility drops the cached scopes.',
        blocks: [
          {
            type: 'p',
            text: 'BM25 needs corpus statistics: document count, average length, and how many documents contain each term. Ontos builds those statistics only from facts visible to the caller at the requested `as_of`. A fact counts only if its own ACL allows the caller, both endpoint entities are visible, and the fact is alive at that time.',
          },
          {
            type: 'p',
            text: '[PR #137](https://github.com/Enclave-Labs-Inc/Ontos/pull/137) caches that NetworkX lexical index per visibility scope. The scope is the allowed ACL set, the ACL subject, and `as_of`. The store keeps the 8 most recently used scopes, in memory only. Any `add_fact`, `close_fact`, `supersede`, or `upsert_entity` drops every cached scope, so the next query rebuilds from current data. At 50k visible facts, the [lexical search docs](https://github.com/Enclave-Labs-Inc/Ontos/blob/main/docs/lexical-search.md) report about 0.5 s for the first query in a scope and about 15 ms for a repeat query in the same scope.',
          },
          {
            type: 'p',
            text: 'The cache is a NetworkX feature. Neo4j scores each query from the visible facts and does not keep this in-process cache, because another process can write to Neo4j and an unseen write could leave stale ACLs in memory. NetworkX is the in-memory development store. Neo4j is the default for a regulated deployment. A speedup on the development store is not a production latency claim.',
          },
          {
            type: 'figure',
            id: 'acl-reference-chart',
            alt: 'Three panels of verified numbers: Enclave retrieval on real AWS S3, the retired permission-filtering recall claim, and the Ontos NetworkX lexical cache at 50k visible facts.',
            caption:
              'Verified numbers only. Enclave retrieval benchmark: about 13 KB read per query, 13,089 bytes at 100K chunks and 13,609 bytes at 1M chunks. Warm FiQA-2018 on real AWS S3: 0.96 ms p50, 1.30 ms p90, 1.87 ms p99. Recall@20 was 0.497, versus 0.518 for the in-memory baseline. Across four permission configurations, the recall difference from filtering during search was +0.001 or smaller, and that recall claim was retired. Ontos NetworkX lexical cache at 50k visible facts: about 0.5 s on the first query in a scope, about 15 ms on a repeat query in the same scope. The cache keeps 8 scopes and is not used on Neo4j.',
            source: 'Enclave sovereign-search-at-scale; Ontos lexical search docs; Ontos PR #137',
          },
        ],
      },
      {
        id: 'what-the-benchmark-showed',
        heading: 'What did the retrieval benchmark actually show about permission filtering?',
        answer:
          'Permission filtering during search did not improve recall, so that earlier claim was retired. The filter is there to isolate data.',
        blocks: [
          {
            type: 'p',
            text: 'The [retrieval benchmark report](/releases/sovereign-search-at-scale) measured about 13 KB read from storage per query: 13,089 bytes at 100K chunks and 13,609 bytes at 1M chunks. On real AWS S3, warm FiQA-2018 latency was 0.96 ms p50, 1.30 ms p90, and 1.87 ms p99. Recall@20 was 0.497, versus 0.518 for an in-memory baseline.',
          },
          {
            type: 'p',
            text: 'The same report tested permission-aware retrieval across four configurations. The recall difference was +0.001 or smaller. Permission filtering remained correct, and the claim that it improved recall was retired. Treat pre-search ACL enforcement as a data-isolation control. Do not sell it as a ranking gain.',
          },
        ],
      },
      {
        id: 'governance-checks',
        heading: 'What should a CTO or CISO verify before approving enterprise RAG?',
        answer:
          'Verify that source ACLs constrain retrieval before the model sees a passage, and that each query leaves an audit record in the customer account.',
        blocks: [
          {
            type: 'p',
            text: 'GDPR [Article 5](https://eur-lex.europa.eu/legal-content/EN/TXT/HTML/?uri=CELEX:32016R0679) requires personal data to be limited to what is necessary for the purpose, and processed with protection against unauthorized access. Article 5(2) requires the controller to be able to demonstrate compliance. A RAG system that can retrieve another team\'s records fails that test even if the chat window later hides the text.',
          },
          {
            type: 'p',
            text: 'The EU AI Act is on a later clock for high-risk duties, and the clock is not a reason to skip access control. The [European Commission](https://digital-strategy.ec.europa.eu/en/news/ai-omnibus-enters-force) says the AI Omnibus entered into force on 27 July 2026. High-risk rules for Annex III systems apply from 2 December 2027. High-risk rules for Annex I products apply from 2 August 2028. [Article 12](https://artificialintelligenceact.eu/article/12/) requires high-risk AI systems to allow automatic recording of events over the lifetime of the system. The same page states those two application dates.',
          },
          {
            type: 'list',
            items: [
              'Confirm access rules are synced from each source and applied before search, not edited onto the answer afterward.',
              'Confirm the caller identity comes from a verified token, and that a tool argument cannot name a different user.',
              'Confirm ranking statistics, caches, and id lookups use the same visibility rule as search.',
              'Confirm a forbidden fact and a missing fact look the same to the caller.',
              'Confirm audit records for allowed and rejected queries stay in the customer account.',
              'Confirm the deployment boundary. Enclave runs in the customer AWS account today, with customer KMS keys and Enclave staff kept out of the key policy. On-premise and fully air-gapped deployment are later steps, not the current default.',
            ],
          },
        ],
      },
    ],
    faq: [
      {
        q: 'What is permission-aware RAG?',
        a: 'Permission-aware RAG limits retrieval to documents and facts the caller is already allowed to open in the source systems. The permission check runs before ranking and before the model receives context.',
      },
      {
        q: 'Why is filtering after retrieval unsafe for enterprise RAG?',
        a: 'If a restricted passage reaches ranking or the model context, a later filter on the displayed answer cannot reliably remove it. Scores and paraphrases can also reveal that restricted material exists.',
      },
      {
        q: 'How does Ontos apply OpenFGA permissions before search?',
        a: 'Ontos calls OpenFGA ListObjects once per request for the view relation and receives the ACL references the caller can view. The store query then keeps facts whose acl_ref is in that list, before retrieval or graph traversal.',
      },
      {
        q: 'Does the visibility-scoped lexical cache apply to Neo4j?',
        a: 'No. The cache is on the NetworkX store. Neo4j can have writers in other processes, so Ontos does not keep that in-process cache there.',
      },
      {
        q: 'Did permission filtering during search improve recall?',
        a: 'No. The published retrieval benchmark found a recall difference of +0.001 or smaller across four configurations, and the recall-improvement claim was retired. The filter remains in place for data isolation.',
      },
      {
        q: 'Does the EU AI Act delay remove the need for access control?',
        a: 'No. High-risk Annex III rules apply from 2 December 2027, and Annex I rules apply from 2 August 2028. GDPR duties on minimisation and protection against unauthorized access already apply to personal data in a retrieval system.',
      },
    ],
    sources: [
      OWASP_LLM08_2025,
      OPENFGA_QUERIES,
      OPENFGA_SEARCH_PERMS,
      ZANZIBAR_ATC19,
      EU_AI_OMNIBUS,
      GDPR_ART5,
      EU_AI_ACT_ART12,
      ONTOS_REPO,
      ONTOS_OPENFGA,
      ONTOS_LEXICAL,
    ],
  },

  /* ---------------------------------------------------------------- */
  {
    slug: 'byoc-ai-architecture-security',
    title: 'BYOC AI architecture: what stays in your VPC and what does not',
    seoTitle: 'BYOC AI Architecture: VPC Boundary, KMS, and Control Planes',
    description:
      'How BYOC AI splits control and data planes, why KMS key policies and inbound paths decide sovereignty, and how BSI A5 v1.0 audits cloud AI systems.',
    summary:
      'Most BYOC AI products keep your data plane in your VPC while running a vendor control plane outside it. How to audit that boundary, KMS key policies, and BSI A5 controls.',
    date: '31 Dec 2026',
    isoDate: '2026-12-31',
    shortAnswer:
      'Bring Your Own Cloud keeps raw documents and indexes inside your cloud account, but it does not guarantee isolation on its own. Security teams have to inspect four boundaries: where the control plane runs, whether the vendor has an inbound path into the account, whether vendor principals are kept out of the AWS KMS key policy, and where query audit records are stored.',
    sections: [
      {
        id: 'what-byoc-splits',
        heading: 'What does a BYOC AI deployment actually split?',
        answer:
          'A BYOC deployment separates the data plane in your VPC from a management control plane that most vendors still host in their own cloud.',
        blocks: [
          {
            type: 'p',
            text: 'In late 2026, enterprise AI vendors across the stack shipped Bring Your Own Cloud options. On 23 September 2026, [Pinecone BYOC](https://www.pinecone.io/blog/byoc-generally-available/) became generally available across AWS, Google Cloud, and Azure so the data plane runs in the customer account and region while Pinecone uses a pull-based mechanism from its control plane rather than a persistent inbound access path. On 19 December 2026, [LangSmith BYOC](https://www.startuphub.ai/ai-news/artificial-intelligence/2026/langsmith-byoc-is-now-available-on-azure-and-google-cloud) reached general availability on AWS and beta on Azure and Google Cloud, keeping traces, prompts, and datasets in the customer data plane while LangChain runs the control plane for authentication, workspace configuration, billing metadata, hashed API keys, and static UI assets.',
          },
          {
            type: 'p',
            text: 'That split clears the first objection security teams raise against multi-tenant SaaS AI. Raw files, indexes, and query logs no longer sit in a shared vendor bucket. The control plane still determines how much operational reach the vendor keeps inside your account.',
          },
          {
            type: 'list',
            items: [
              'Data plane: source documents, retrieval indexes, knowledge graphs, and model endpoints running inside your cloud account.',
              'Control plane: authentication, configuration, upgrades, telemetry, and administrative access.',
              'Identity and key boundary: the IAM roles, network paths, and KMS key policies that decide who can reach or decrypt stored data.',
            ],
          },
        ],
      },
      {
        id: 'why-bsi-a5-matters',
        heading: 'Why do new cloud AI audit standards put BYOC boundaries in scope?',
        answer:
          'Auditors now check the customer cloud controls around an AI system, alongside the vendor documentation.',
        blocks: [
          {
            type: 'p',
            text: 'On 23 December 2026, Germany published version 1.0 of the [BSI AI Audit and Assurance Assessment Architecture (A5)](https://www.bsi.bund.de/EN/Themen/Unternehmen-und-Organisationen/Informationen-und-Empfehlungen/Kuenstliche-Intelligenz/A5/A5_node.html), based on the ISAE 3000 assurance standard and modelled on the BSI C5 cloud audit methodology. According to [i10X analysis of the published OSCAL 1.2.3 catalogs](https://i10x.ai/news/bsi-a5-ai-audit-framework-55-oscal-controls-isae-3000-c5), A5 defines 55 machine-readable controls: 53 in the Horizontal Trustworthiness Core Module and 2 in the Cloud Infrastructure Operations Module.',
          },
          {
            type: 'figure',
            id: 'byoc-audit-controls-chart',
            alt: 'Horizontal bar chart of the 55 OSCAL 1.2.3 controls in BSI A5 v1.0 across core lifecycle domains and the two C5-linked cloud infrastructure controls.',
            caption:
              'BSI A5 v1.0 places 25 of 53 core controls (47.2 percent) in Governance, Compliance and Scope, 14 (26.4 percent) in Operation, Performance and Supervision, 11 (20.8 percent) in Design, Engineering and Integration, 3 single-control domains for Deployment, Verification, and Retirement, and 2 cloud infrastructure controls (GCS.2.5 and GCS.2.6) linked to BSI C5.',
            source: 'BSI A5 v1.0 portal and OSCAL 1.2.3 catalog breakdown (i10X, 23 December 2026)',
          },
          {
            type: 'p',
            text: 'The two cloud controls, GCS.2.5 and GCS.2.6, require operators to document evidence of the underlying cloud service security and prove compliance with the complementary user-entity controls in their cloud provider C5 audit reports. An enterprise deploying BYOC AI in the EU, US, or UK has to show who controls encryption keys, what paths exist into the account, and where operational monitoring and audit logs live.',
          },
        ],
      },
      {
        id: 'four-checks-for-cisos',
        heading: 'Which four controls separate vendor-managed BYOC from an isolated in-account deploy?',
        answer:
          'Security reviewers should verify KMS key-policy exclusion, no inbound vendor path, pre-search permission filtering, and customer-owned audit logs.',
        blocks: [
          {
            type: 'p',
            text: 'AWS KMS enforces access through the key policy attached to each customer-managed key. As documented in [AWS KMS key access and permissions](https://docs.aws.amazon.com/kms/latest/developerguide/control-access.html) and [cross-account key policy guidance](https://docs.aws.amazon.com/kms/latest/developerguide/key-policy-modifying-external-accounts.html), an external account cannot use a customer KMS key unless the key policy explicitly grants it permission. Keeping vendor staff and principals out of the key policy turns a policy claim into a cryptographic boundary.',
          },
          {
            type: 'figure',
            id: 'byoc-boundary-comparison',
            alt: 'Two-column comparison inside a customer cloud account: vendor-managed BYOC with an external control plane versus an isolated in-account deployment with no vendor path in and KMS key-policy exclusion.',
            caption:
              'Left: a typical vendor-managed BYOC setup where a vendor control plane manages authentication, configuration, or keys outside the VPC. Right: the Enclave posture from getenclave.ai/security, where one deployable runs inside the customer AWS account next to customer object storage, KMS keys (with Enclave staff kept out of the key policy), Postgres, and the customer-approved model, with no vendor path in.',
            source: 'Enclave Labs security page (getenclave.ai/security) and AWS KMS key policy model',
          },
          {
            type: 'table',
            caption: 'Security review checklist for BYOC AI architectures',
            head: ['Control', 'Vendor-managed BYOC', 'Isolated in-account posture (Enclave)'],
            rows: [
              [
                'Vendor path into account',
                'Vendor control plane coordinates configuration, auth, or management jobs',
                'One deployable inside your AWS account; Enclave Labs sits outside the perimeter with no path in',
              ],
              [
                'KMS encryption keys',
                'Customer-managed key where a vendor role or service may still hold decrypt rights',
                'Keys stay in your KMS; Enclave staff are kept out of your key policy',
              ],
              [
                'Model calls',
                'Routed through a vendor gateway or shared endpoint',
                'Sent only to the model your company approved in your own Amazon Bedrock, Azure OpenAI, or Vertex AI account',
              ],
              [
                'Permissions and audit logs',
                'Audit trail split between vendor control plane and customer cloud',
                'Access rules filter before search; tamper-evident audit records stay in your database and your logs',
              ],
            ],
          },
        ],
      },
      {
        id: 'how-enclave-and-ontos-run',
        heading: 'How do Enclave and Ontos enforce this boundary?',
        answer:
          'Enclave runs as one deployable inside your AWS account today, with your KMS keys and audit logs in your account, and moves along the same architecture toward on-prem and air-gapped installs.',
        blocks: [
          {
            type: 'p',
            text: 'As documented on the [Enclave security page](/security), Enclave runs inside your AWS account today next to your object storage, KMS keys, Postgres database, and the model your company approved in your own Amazon Bedrock, Azure OpenAI, or Vertex AI account. Source documents, the index, access rules, encryption keys, queries, answers, and audit logs stay in your environment. Enclave staff are kept out of your KMS key policy, and Enclave Labs has no path in. GCP and Azure support, on-prem deployment in your own data center with design partners, local models on your own GPUs, and a fully air-gapped offline install are later steps, not what ships today.',
          },
          {
            type: 'p',
            text: 'For teams building their own in-VPC knowledge graph, [Ontos](https://github.com/Enclave-Labs-Inc/Ontos) (Apache-2.0, `pip install enclave-ontos`) runs inside the customer VPC, tracks provenance and bitemporal validity on every fact, enforces permissions before search, and verifies its local audit chain with `ontos audit verify`.',
          },
        ],
      },
    ],
    faq: [
      {
        q: 'Does BYOC mean the AI vendor cannot reach my data?',
        a: 'Not automatically. A BYOC product can keep raw files in your VPC while still running a vendor control plane with access to configuration, telemetry, or encryption keys. Security teams need to check the inbound network path and the KMS key policy.',
      },
      {
        q: 'What is the difference between a BYOC control plane and data plane?',
        a: 'The data plane runs in your cloud account and holds documents, indexes, and queries. The control plane manages authentication, configuration, upgrades, and telemetry, and in many BYOC products it still runs in the vendor cloud.',
      },
      {
        q: 'How does Germany BSI A5 v1.0 affect BYOC AI deployments?',
        a: 'BSI A5 v1.0 defines 55 machine-readable OSCAL 1.2.3 controls for ISAE 3000 AI audits. Its two cloud infrastructure controls, GCS.2.5 and GCS.2.6, require operators to document cloud security evidence and prove compliance with complementary user-entity controls from BSI C5 audit reports.',
      },
      {
        q: 'Where does Enclave run today, and which model endpoints does it use?',
        a: 'Today Enclave deploys into your own AWS account and sends model calls only to the model your company approved in your own Amazon Bedrock, Azure OpenAI, or Vertex AI account. On-prem deployment, local GPUs, and fully air-gapped installs are later roadmap steps.',
      },
    ],
    sources: [
      BSI_A5_PORTAL,
      I10X_BSI_A5,
      LANGSMITH_BYOC_2026,
      PINECONE_BYOC_2026,
      AWS_KMS_EXTERNAL,
      AWS_KMS_ACCESS,
      ONTOS_REPO,
    ],
  },
]

export function getGuide(slug: string): Guide | undefined {
  return guides.find((g) => g.slug === slug)
}
