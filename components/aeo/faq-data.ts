// Questions people ask about Enclave and Ontos, answered only with what the rest of the site already
// states. The visible FAQ and its FAQPage JSON-LD both read these strings, so they can't drift apart.
// Answers stay under 60 words and lead with the direct answer.

export type FaqItem = { q: string; a: string }

export const HOME_FAQ: FaqItem[] = [
  {
    q: 'What is Enclave?',
    a: 'Enclave, by Enclave Labs, is a sovereign inference platform. Frontier open-weight models run on GPUs the customer owns, inside a VPC or an air-gapped data center. A governed OpenAI-compatible gateway sits in front. Applications run on top. Retrieval is one tool, not the product.',
  },
  {
    q: 'Where do the models run?',
    a: 'On the customer\'s own GPUs, inside their VPC or an air-gapped data center. Enclave does not operate those GPUs. Phase 1, the inference gateway, is in build. Partner sandbox validation comes later.',
  },
  {
    q: 'Does our data leave our network?',
    a: 'The architecture keeps prompts, model weights and audit records inside the customer boundary. Enclave Labs has no path into that environment. Phase 1 is still in build, so this is the design target for design-partner work.',
  },
  {
    q: 'What does the gateway record?',
    a: 'Phase 1 writes a tamper-evident audit record for every call. The record is a SHA-256 hash chain. If the audit write fails, the gateway withholds the response rather than returning an unaudited answer.',
  },
  {
    q: 'Which models does Enclave use?',
    a: 'Frontier open-weight families: Qwen3, gpt-oss and DeepSeek. They are meant to run on the customer\'s GPUs behind the gateway. Phase 1 is in build.',
  },
  {
    q: 'What is available today?',
    a: 'Phase 1, the inference gateway, is in build. Phase 2 covers permissions and ACL. Phase 3 covers the production and multimodal stack. Nothing beyond Phase 1 is available.',
  },
  {
    q: 'What is Ontos?',
    a: 'Ontos is Enclave Labs\' open-source knowledge graph, released under Apache-2.0. Install with pip install enclave-ontos. Source is at github.com/Enclave-Labs-Inc/Ontos. It is a tool and knowledge-graph layer in the stack, not the product.',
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
