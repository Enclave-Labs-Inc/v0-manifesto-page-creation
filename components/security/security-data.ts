// The security page is a reference for a reviewer, so every line here restates something the site
// already says (security-bento, deployment-path, faq-data). Anything the site doesn't
// state is "To be confirmed", never a guess.

export const BOOK_DEMO = 'https://cal.com/shashank-bhardwaj-fwmii1/30min'

export type Verdict = 'No' | 'Customer boundary' | 'To be confirmed'

export type DataRow = { data: string; verdict: Verdict; detail: string }

export const DATA_FLOW: DataRow[] = [
  {
    data: 'Prompts',
    verdict: 'No',
    detail: 'Handled inside the customer VPC or air-gapped data center. Phase 1 of the gateway is in build.',
  },
  {
    data: 'Model weights',
    verdict: 'No',
    detail: 'Open-weight models run on GPUs the customer owns. Weights stay inside the customer boundary.',
  },
  {
    data: 'Model calls',
    verdict: 'Customer boundary',
    detail: 'Sent to the governed OpenAI-compatible gateway, then to inference on customer GPUs. Not to an outside model API.',
  },
  {
    data: 'Retrieved passages',
    verdict: 'No',
    detail: 'When an application calls retrieval, passages stay inside the customer environment. Retrieval is one tool, not the product.',
  },
  {
    data: 'Access rules',
    verdict: 'To be confirmed',
    detail: 'Permissions and ACL are Phase 2. They are planned, not available.',
  },
  {
    data: 'Encryption keys',
    verdict: 'No',
    detail: 'Held in the customer KMS. Enclave staff are kept out of the key policy.',
  },
  {
    data: 'Answers',
    verdict: 'No',
    detail: 'Produced inside the customer environment after the gateway call.',
  },
  {
    data: 'Audit logs',
    verdict: 'No',
    detail: 'Phase 1 writes a tamper-evident audit record for every call, stored in the customer database.',
  },
  {
    data: 'Telemetry',
    verdict: 'To be confirmed',
    detail: 'Outbound telemetry from a production install is not yet documented here.',
  },
]

export type Control = { term: string; lines: string[]; tbc?: string }

export const CONTROLS: Control[] = [
  {
    term: 'Gateway',
    lines: [
      'Applications call a governed OpenAI-compatible gateway. They do not hold a direct path to GPU inference.',
      'Phase 1 of the gateway is in build.',
    ],
  },
  {
    term: 'Audit',
    lines: [
      'Phase 1 writes a tamper-evident SHA-256 hash-chained audit record for every call.',
      'If the audit write fails, the gateway withholds the response.',
      'Audit logs stay in the customer database.',
    ],
  },
  {
    term: 'Identity and permissions',
    lines: [
      'Phase 2 adds identity, model and tool authorization, and document ACLs on retrieval.',
      'Nothing in Phase 2 is available yet.',
    ],
  },
  {
    term: 'Encryption and keys',
    lines: [
      'Customer KMS keys, customer storage, customer database.',
      'Enclave staff are kept out of the key policy.',
    ],
    tbc: 'Encryption at rest and in transit: algorithms and configuration to be confirmed.',
  },
  {
    term: 'Model choice',
    lines: [
      'Target families are Qwen3, gpt-oss and DeepSeek, running on GPUs the customer owns.',
      'Models sit behind the gateway. Phase 1 is in build.',
    ],
  },
]

// Status labels are literal, matching the home page roadmap.
export const DEPLOYMENT = [
  {
    status: 'In build',
    where: 'Phase 1: Inference gateway',
    note: 'OpenAI-compatible gateway in front of models on customer GPUs. Audit record for every call.',
  },
  {
    status: 'Planned',
    where: 'Phase 2: Permissions and ACL',
    note: 'Identity, model and tool authorization, and document ACLs. Not available yet.',
  },
  {
    status: 'Planned',
    where: 'Phase 3: Production and multimodal',
    note: 'Production packaging, air-gapped install, and multimodal reading on customer GPUs. Not available yet.',
  },
]
