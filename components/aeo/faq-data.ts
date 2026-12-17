// Questions people ask about Enclave and Ontos, answered only with what the rest of the site already
// states. The visible FAQ and its FAQPage JSON-LD both read these strings, so they can't drift apart.
// Answers stay under 60 words and lead with the direct answer.

export type FaqItem = { q: string; a: string }

export const HOME_FAQ: FaqItem[] = [
  {
    q: 'What is Enclave?',
    a: 'Enclave, by Enclave Labs, is frontier AI for the air-gapped economy: it answers questions over your documents, threads and records on infrastructure you own. Every answer is cited back to the exact passage, permissions from your source systems are enforced before search, and every query is written to an audit record.',
  },
  {
    q: 'Can Enclave run fully air-gapped?',
    a: 'That is where it is going. Today Enclave deploys into your own AWS account, with no Enclave service inside the perimeter. Running on hardware you own comes next, and we are building toward a fully disconnected install: local models, local document parsing, an offline install bundle and nothing that phones home.',
  },
  {
    q: 'Does our data leave our network?',
    a: 'No. Enclave runs inside your environment. The index lives in your own object storage, with your keys, your database and your logs, and nothing is copied into someone else’s cloud. Enclave staff are kept out of your key policy.',
  },
  {
    q: 'How are permissions enforced?',
    a: 'Access rules sync from every connected source and filter results before search runs, not after. People only get answers from documents they could already open, and when a source is skipped because someone can’t access it, the answer says so.',
  },
  {
    q: 'Which models does Enclave use?',
    a: 'The one your company already trusts. Point Enclave at the model you have approved in Amazon Bedrock, Azure OpenAI or Vertex AI, running in your own account, and switch when the next one ships. Local models on your own GPUs are next.',
  },
  {
    q: 'What is Ontos?',
    a: 'Ontos is Enclave Labs’ open-source knowledge graph, released under Apache-2.0. It turns documents into typed entities and relationships, keeps the source and history behind every fact, and can be queried over REST or MCP. A hosted version is in private alpha.',
  },
]

export const ONTOS_FAQ: FaqItem[] = [
  {
    q: 'What is Ontos?',
    a: 'Ontos is an open-source knowledge graph from Enclave Labs. Give it your documents and it finds the connections: typed entities and relationships, each with the source it came from and its history, queryable over REST or MCP by your apps and agents.',
  },
  {
    q: 'Is Ontos open source?',
    a: 'Yes. The Ontos engine is open source under the Apache-2.0 license, published at github.com/Enclave-Labs-Inc/Ontos and installable with pip install enclave-ontos, so anyone can read the code and check the guarantees.',
  },
  {
    q: 'How does Ontos keep provenance?',
    a: 'Every fact keeps its source: the document, the line and the extractor behind each relationship. Nothing is overwritten. When a newer document changes a fact, the old one is closed, not lost, so you can ask what was true on any date.',
  },
  {
    q: 'How do I query Ontos?',
    a: 'Over REST or MCP. Point any MCP client, such as Claude Code or Cursor, at your endpoint, or call the REST API from your own apps and agents.',
  },
  {
    q: 'Is there a hosted version of Ontos?',
    a: 'Yes, in private alpha. The hosted platform runs Ontos as a managed service: create a project, upload documents, and query the graph over REST or MCP. We’re onboarding teams in small groups from the waitlist.',
  },
]
