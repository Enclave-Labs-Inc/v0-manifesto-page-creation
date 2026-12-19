// The security page is a reference for a reviewer, so every line here restates something the site
// already says (security-bento, deployment-path, faq-data, manifesto data). Anything the site doesn't
// state is "To be confirmed", never a guess.

export const BOOK_DEMO = 'https://cal.com/shashank-bhardwaj-fwmii1/30min'

export type Verdict = 'No' | 'Your cloud account' | 'To be confirmed'

export type DataRow = { data: string; verdict: Verdict; detail: string }

export const DATA_FLOW: DataRow[] = [
  {
    data: 'Source documents',
    verdict: 'No',
    detail: 'Read from your connected sources and indexed inside your environment. Nothing is copied into someone else’s cloud.',
  },
  {
    data: 'Index',
    verdict: 'No',
    detail: 'Lives in your own object storage, with memory only as a cache.',
  },
  {
    data: 'Embeddings',
    verdict: 'To be confirmed',
    detail: 'Where embeddings are generated in production is not yet documented here.',
  },
  {
    data: 'Access rules',
    verdict: 'No',
    detail: 'Synced from each source into your own database.',
  },
  {
    data: 'Encryption keys',
    verdict: 'No',
    detail: 'Held in your KMS. Enclave staff are kept out of your key policy.',
  },
  {
    data: 'Queries',
    verdict: 'No',
    detail: 'Handled inside your environment, and each one is written to your audit record.',
  },
  {
    data: 'Answers',
    verdict: 'No',
    detail: 'Produced inside your environment, with every claim linked to the passage it came from.',
  },
  {
    data: 'Audit logs',
    verdict: 'No',
    detail: 'Written to your database and your logs.',
  },
  {
    data: 'Model calls',
    verdict: 'Your cloud account',
    detail: 'Sent only to the model your company approved, running in your own Amazon Bedrock, Azure OpenAI or Vertex AI account.',
  },
  {
    data: 'Telemetry',
    verdict: 'To be confirmed',
    detail: 'Not yet documented here. “Nothing that phones home” is part of the air-gapped install Enclave is building toward.',
  },
]

export type Control = { term: string; lines: string[]; tbc?: string }

export const CONTROLS: Control[] = [
  {
    term: 'Identity & permissions',
    lines: [
      'Access rules sync from every connected source and filter results before search runs, not after.',
      'People only get answers from documents they could already open. When a source is skipped because someone can’t access it, the answer says so.',
      'No second permission model to maintain by hand.',
    ],
  },
  {
    term: 'Encryption & keys',
    lines: [
      'Your KMS keys, your object storage, your database.',
      'Enclave staff are kept out of your key policy.',
    ],
    tbc: 'Encryption at rest and in transit: algorithms and configuration to be confirmed.',
  },
  {
    term: 'Audit',
    lines: [
      'A tamper-evident audit record for every question, human or agent.',
      'Audit logs stay in your account.',
    ],
  },
  {
    term: 'Cited answers',
    lines: [
      'Each claim links to the line it came from.',
      'When the evidence is thin, Enclave says so instead of guessing.',
    ],
  },
  {
    term: 'Model choice',
    lines: [
      'Point Enclave at the model your company has approved: Amazon Bedrock, Azure OpenAI or Vertex AI, in your own account.',
      'Change the model and keep the index, the permissions and the audit trail.',
      'Local models on your own GPUs are next.',
    ],
  },
]

// Status labels are literal, matching the home page's deployment path.
export const DEPLOYMENT = [
  { status: 'Now', where: 'Your AWS account', note: 'No Enclave service inside the perimeter. GCP and Azure next.' },
  { status: 'Next', where: 'Your data center', note: 'The same single deployable on hardware you own, with design partners.' },
  {
    status: 'Building toward',
    where: 'Air-gapped',
    note: 'Fully disconnected: local models, local document parsing, an offline install bundle, and nothing that phones home.',
  },
]

// TODO(founder): replace with real status
export const COMPLIANCE = ['SOC 2', 'ISO 27001', 'HIPAA', 'ITAR / CMMC', 'FedRAMP']
