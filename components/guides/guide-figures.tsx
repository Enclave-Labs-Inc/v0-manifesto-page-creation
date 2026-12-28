import type { ReactNode } from 'react'

const ink = '#0A0A0A'
const signal = '#E0312B'

function breakableLabel(text: string) {
  return text
    .replace(/([_=])/g, '$1\u200B')
    .replace(/([a-z])([A-Z])/g, '$1\u200B$2')
}

function Panel({
  kicker,
  title,
  children,
}: {
  kicker: string
  title: string
  children: ReactNode
}) {
  return (
    <div className="flex h-full flex-col border border-[#E5E5E5] bg-white p-4 sm:p-5">
      <p className="font-brand-mono text-[10.5px] uppercase tracking-[0.16em] text-[#666666]">{kicker}</p>
      <h3 className="mt-2 text-[15px] font-medium leading-[1.35] tracking-[-0.015em] text-[#0A0A0A]">{title}</h3>
      <div className="mt-4 flex-1">{children}</div>
    </div>
  )
}

function Track({ value, max, fill }: { value: number; max: number; fill: string }) {
  const width = Math.max(0, Math.min(100, (value / max) * 100))
  return (
    <svg viewBox="0 0 100 6" width="100%" height="6" preserveAspectRatio="none" className="block h-1.5 w-full" aria-hidden>
      <rect x="0" y="0" width="100" height="6" fill="#F0F0F0" />
      <rect x="0" y="0" width={width} height="6" fill={fill} />
    </svg>
  )
}

function Arrow({ down = false }: { down?: boolean }) {
  return (
    <svg
      viewBox="0 0 24 12"
      className={`h-3 w-6 shrink-0 text-[#A3A3A3] ${down ? 'rotate-90' : ''}`}
      aria-hidden
    >
      <path d="M0 6 H18" stroke="currentColor" strokeWidth="1.25" fill="none" />
      <path d="M16 2.5 L22 6 L16 9.5" stroke="currentColor" strokeWidth="1.25" fill="none" />
    </svg>
  )
}

/** Verified December 2026 MCP exposure and disclosure counts. Tracks plot only the cited figures. */
export function McpReferenceChart() {
  const severity = [
    { label: 'Critical', value: 5, fill: signal, note: 'all 5 in mcp-server-git' },
    { label: 'High', value: 11, fill: ink, note: null },
    { label: 'Medium', value: 9, fill: '#404040', note: null },
    { label: 'Low', value: 7, fill: '#737373', note: null },
  ] as const

  return (
    <div className="grid gap-3 md:grid-cols-3">
      <Panel kicker="Wiz · 21 Dec 2026" title="Enterprise MCP exposure">
        <dl className="space-y-5">
          <div>
            <dt className="font-brand-mono text-[11px] uppercase tracking-[0.12em] text-[#737373]">
              Observed cloud environments
            </dt>
            <dd className="mt-1 font-brand text-[2rem] font-semibold leading-none tracking-[-0.04em] text-[#0A0A0A]">
              ≥ 80%
            </dd>
            <p className="mt-2 text-[13px] leading-[1.45] text-[#525252]">run MCP servers</p>
            <div className="mt-2">
              <Track value={80} max={100} fill={ink} />
            </div>
          </div>
          <div>
            <dt className="font-brand-mono text-[11px] uppercase tracking-[0.12em] text-[#737373]">
              Same observed environments
            </dt>
            <dd className="mt-1 font-brand text-[2rem] font-semibold leading-none tracking-[-0.04em] text-[#0A0A0A]">
              5%
            </dd>
            <p className="mt-2 text-[13px] leading-[1.45] text-[#525252]">
              run at least one internet-facing MCP server
            </p>
            <div className="mt-2">
              <Track value={5} max={100} fill={signal} />
            </div>
          </div>
        </dl>
      </Panel>

      <Panel kicker="Magellan Security · 9 Dec 2026" title="Reference servers v2.7.0">
        <p className="mb-4 text-[13px] leading-[1.45] text-[#525252]">32 advisories total</p>
        <ul className="space-y-3">
          {severity.map((row) => (
            <li key={row.label}>
              <div className="mb-1 flex items-baseline justify-between gap-3 text-[13px]">
                <span className="text-[#0A0A0A]">{row.label}</span>
                <span className="font-brand-mono tabular-nums text-[#0A0A0A]">{row.value}</span>
              </div>
              <Track value={row.value} max={11} fill={row.fill} />
              {row.note ? <p className="mt-1 text-[12px] leading-[1.4] text-[#737373]">{row.note}</p> : null}
            </li>
          ))}
        </ul>
        <p className="mt-4 border-t border-[#E5E5E5] pt-3 text-[12.5px] leading-[1.45] text-[#404040]">
          <span className="font-medium text-[#0A0A0A]">mcp-server-git</span> accounted for 20 of the 32
          advisories.
        </p>
      </Panel>

      <Panel kicker="i10X · 22–23 Dec 2026" title="mcp-memory-service NVD batch">
        <p className="mb-4 text-[13px] leading-[1.45] text-[#525252]">7 CVEs total</p>
        <div className="grid grid-cols-2 gap-3">
          <div className="border border-[#E5E5E5] bg-[#FAFAFA] p-3">
            <p className="font-brand text-[1.75rem] font-semibold leading-none tracking-[-0.04em] text-[#0A0A0A]">
              4
            </p>
            <p className="mt-2 text-[12.5px] leading-[1.4] text-[#525252]">Critical, CVSS 9.4</p>
          </div>
          <div className="border border-[#E5E5E5] bg-[#FAFAFA] p-3">
            <p className="font-brand text-[1.75rem] font-semibold leading-none tracking-[-0.04em] text-[#0A0A0A]">
              3
            </p>
            <p className="mt-2 text-[12.5px] leading-[1.4] text-[#525252]">other CVEs in the same batch</p>
          </div>
        </div>
        <ul className="mt-4 space-y-2 text-[12.5px] leading-[1.45] text-[#404040]">
          <li>
            <span className="font-brand-mono text-[#0A0A0A]">CVE-2026-157276</span>
            <span className="text-[#737373]"> · unauthenticated SSE</span>
          </li>
          <li>
            <span className="font-brand-mono text-[#0A0A0A]">CVE-2026-157277</span>
            <span className="text-[#737373]"> · open OAuth DCR</span>
          </li>
        </ul>
      </Panel>
    </div>
  )
}

const STAGES = [
  {
    n: '01',
    title: 'Agent / Client',
    lines: ['Sends a bearer JWT.', 'sub = user principal.', 'RFC 8693 act.sub = acting agent.'],
  },
  {
    n: '02',
    title: 'Network and transport boundary',
    lines: [
      'ONTOS_AUTH_MODE=none blocks non-loopback binds.',
      'jwt mode verifies issuer and audience via pinned PEM or HTTPS JWKS.',
      'AuthRejectionAuditMiddleware logs 401/403.',
    ],
  },
  {
    n: '03',
    title: 'Per-tool auth guard',
    lines: [
      'Rejects mismatched acting_on_behalf_of arguments.',
      'Audits missing tokens on in-process transports.',
    ],
  },
  {
    n: '04',
    title: 'Pre-search ACL enforcement',
    lines: [
      'One bulk OpenFGA ListObjects call per request.',
      'Cypher filters acl_ref before retrieval or graph traversal.',
      'Unauthorized facts never enter LLM context.',
    ],
  },
  {
    n: '05',
    title: 'Customer KMS and audit',
    lines: [
      'Customer-managed KMS keys; Enclave principals excluded.',
      'Structured audit logs stay in the customer account.',
    ],
  },
] as const

function Stage({ n, title, lines }: { n: string; title: string; lines: readonly string[] }) {
  return (
    <div className="min-w-0 border border-[#E5E5E5] bg-white p-3.5">
      <p className="font-brand-mono text-[10.5px] uppercase tracking-[0.16em] text-[#666666]">{n}</p>
      <p className="mt-1.5 break-words text-[14px] font-medium leading-[1.3] tracking-[-0.015em] text-[#0A0A0A]">{title}</p>
      <ul className="mt-2 space-y-1.5">
        {lines.map((item) => (
          <li key={item} className="break-words text-[12.5px] leading-[1.45] text-[#525252]">
            {breakableLabel(item)}
          </li>
        ))}
      </ul>
    </div>
  )
}

/**
 * Request path inside the customer VPC. Desktop reads left to right in two rows so labels stay
 * inside the 680px guide column; small screens stack the same five stages.
 */
export function McpVpcBoundary() {
  return (
    <div className="border border-dashed border-signal bg-[#FAFAFA] p-3 sm:p-4">
      <div className="mb-3 flex items-center gap-2.5">
        <span aria-hidden className="h-[6px] w-[6px] bg-signal" />
        <p className="font-brand-mono text-[10.5px] uppercase tracking-[0.16em] text-[#666666]">Customer VPC</p>
      </div>

      <div className="hidden md:block">
        <div className="grid grid-cols-[1fr_auto_1fr_auto_1fr] items-stretch gap-2">
          <Stage {...STAGES[0]} />
          <div className="flex items-center">
            <Arrow />
          </div>
          <Stage {...STAGES[1]} />
          <div className="flex items-center">
            <Arrow />
          </div>
          <Stage {...STAGES[2]} />
        </div>
        <div className="flex justify-center py-2">
          <Arrow down />
        </div>
        <div className="grid grid-cols-[1fr_auto_1fr] items-stretch gap-2">
          <Stage {...STAGES[3]} />
          <div className="flex items-center">
            <Arrow />
          </div>
          <Stage {...STAGES[4]} />
        </div>
      </div>

      <ol className="space-y-2 md:hidden">
        {STAGES.map((stage, i) => (
          <li key={stage.n}>
            <Stage {...stage} />
            {i < STAGES.length - 1 ? (
              <div className="flex justify-center py-1">
                <Arrow down />
              </div>
            ) : null}
          </li>
        ))}
      </ol>
    </div>
  )
}

/** Verified retrieval-benchmark and Ontos lexical-cache figures. Tracks plot only the cited values. */
export function AclReferenceChart() {
  return (
    <div className="grid gap-3 md:grid-cols-3">
      <Panel kicker="Enclave benchmark, 27 May 2026" title="Storage read per query">
        <p className="font-brand text-[2rem] font-semibold leading-none tracking-[-0.04em] text-[#0A0A0A]">~13 KB</p>
        <dl className="mt-4 space-y-3">
          <div>
            <dt className="flex items-baseline justify-between gap-3 text-[13px] leading-[1.4]">
              <span className="min-w-0 break-words text-[#0A0A0A]">13,089 bytes at 100K chunks</span>
            </dt>
            <div className="mt-1.5">
              <Track value={13089} max={13609} fill={ink} />
            </div>
          </div>
          <div>
            <dt className="flex items-baseline justify-between gap-3 text-[13px] leading-[1.4]">
              <span className="min-w-0 break-words text-[#0A0A0A]">13,609 bytes at 1M chunks</span>
            </dt>
            <div className="mt-1.5">
              <Track value={13609} max={13609} fill={ink} />
            </div>
          </div>
        </dl>
        <p className="mt-4 border-t border-[#E5E5E5] pt-3 text-[12.5px] leading-[1.45] text-[#404040]">
          Ten times more data increased storage I/O by 1.04x.
        </p>
      </Panel>

      <Panel kicker="FiQA-2018 on real AWS S3" title="Warm latency and recall">
        <ul className="space-y-3">
          {[
            { label: '0.96 ms p50', value: 0.96 },
            { label: '1.30 ms p90', value: 1.3 },
            { label: '1.87 ms p99', value: 1.87 },
          ].map((row) => (
            <li key={row.label}>
              <div className="mb-1 flex items-baseline justify-between gap-3 text-[13px]">
                <span className="min-w-0 break-words text-[#0A0A0A]">{row.label}</span>
              </div>
              <Track value={row.value} max={1.87} fill={ink} />
            </li>
          ))}
        </ul>
        <div className="mt-4 space-y-2">
          <div className="flex items-baseline justify-between gap-3 border border-[#E5E5E5] bg-[#FAFAFA] px-2.5 py-2">
            <p className="font-brand text-[1.35rem] font-semibold leading-none tracking-[-0.04em] text-[#0A0A0A]">
              0.497
            </p>
            <p className="whitespace-nowrap text-[12px] leading-[1.4] text-[#525252]">Recall@20</p>
          </div>
          <div className="flex items-baseline justify-between gap-3 border border-[#E5E5E5] bg-[#FAFAFA] px-2.5 py-2">
            <p className="font-brand text-[1.35rem] font-semibold leading-none tracking-[-0.04em] text-[#0A0A0A]">
              0.518
            </p>
            <p className="whitespace-nowrap text-[12px] leading-[1.4] text-[#525252]">in-memory</p>
          </div>
        </div>
        <p className="mt-4 border-t border-[#E5E5E5] pt-3 text-[12.5px] leading-[1.45] text-[#E0312B]">
          Permission filtering during search: recall difference +0.001 or smaller. Claim retired.
        </p>
      </Panel>

      <Panel kicker="Ontos NetworkX, 50k visible facts" title="Lexical cache per visibility scope">
        <dl className="space-y-4">
          <div>
            <dt className="font-brand-mono text-[11px] uppercase tracking-[0.12em] text-[#737373]">
              First query in a scope
            </dt>
            <dd className="mt-1 font-brand text-[1.75rem] font-semibold leading-none tracking-[-0.04em] text-[#0A0A0A]">
              about 0.5 s
            </dd>
          </div>
          <div>
            <dt className="font-brand-mono text-[11px] uppercase tracking-[0.12em] text-[#737373]">
              Repeat query in the same scope
            </dt>
            <dd className="mt-1 font-brand text-[1.75rem] font-semibold leading-none tracking-[-0.04em] text-[#0A0A0A]">
              about 15 ms
            </dd>
          </div>
        </dl>
        <ul className="mt-4 space-y-1.5 border-t border-[#E5E5E5] pt-3 text-[12.5px] leading-[1.45] text-[#404040]">
          <li className="break-words">Scope key: allowed ACLs, ACL subject, as_of.</li>
          <li>LRU of 8 scopes.</li>
          <li>Neo4j is not cached.</li>
        </ul>
      </Panel>
    </div>
  )
}

const BROKEN_PATH = [
  {
    n: '01',
    title: 'Shared index',
    lines: ['Search runs across passages indexed by a broad connector account.'],
  },
  {
    n: '02',
    title: 'Rank and prompt',
    lines: ['Restricted passages can enter scores and model context.'],
  },
  {
    n: '03',
    title: 'Late check',
    lines: ['A filter edits the displayed answer after the model has already seen the text.'],
  },
] as const

const ONTOS_PATH = [
  {
    n: '01',
    title: 'Verified caller',
    lines: ['In jwt mode, sub is the user and RFC 8693 act.sub is the acting agent.'],
  },
  {
    n: '02',
    title: 'OpenFGA ListObjects',
    lines: ['One call per request. Relation view. Object type acl. Returns the acl_ref values the caller can view.'],
  },
  {
    n: '03',
    title: 'Query filter',
    lines: ['Keeps facts whose acl_ref is in that list, before retrieval or traversal (Cypher on the Neo4j path).'],
  },
  {
    n: '04',
    title: 'Visibility-scoped cache',
    lines: [
      'NetworkX only. Keyed by allowed ACLs, ACL subject, and as_of. Any fact write clears every scope. Neo4j does not use this cache.',
    ],
  },
  {
    n: '05',
    title: 'Audit',
    lines: ['Writes an audit record. A forbidden fact id returns the same null as a missing fact.'],
  },
] as const

function PathColumn({
  heading,
  stages,
  caption,
  captionTone = 'muted',
}: {
  heading: string
  stages: readonly { n: string; title: string; lines: readonly string[] }[]
  caption?: string
  captionTone?: 'signal' | 'muted'
}) {
  return (
    <div className="min-w-0">
      <p className="mb-2 break-words text-[13px] font-medium leading-[1.35] tracking-[-0.015em] text-[#0A0A0A]">
        {heading}
      </p>
      <ol className="space-y-2">
        {stages.map((stage, i) => (
          <li key={stage.n}>
            <Stage {...stage} />
            {i < stages.length - 1 ? (
              <div className="flex justify-center py-1">
                <Arrow down />
              </div>
            ) : null}
          </li>
        ))}
      </ol>
      {caption ? (
        <p
          className={`mt-3 break-words text-[12.5px] leading-[1.45] ${
            captionTone === 'signal' ? 'text-[#E0312B]' : 'text-[#525252]'
          }`}
        >
          {caption}
        </p>
      ) : null}
    </div>
  )
}

/**
 * Two request paths inside the customer VPC. Desktop reads as two columns; small screens stack
 * the broken post-retrieval path, then the Ontos path that enforces ACLs before search.
 */
export function AclBoundaryPaths() {
  return (
    <div className="border border-dashed border-signal bg-[#FAFAFA] p-3 sm:p-4">
      <div className="mb-3 flex items-center gap-2.5">
        <span aria-hidden className="h-[6px] w-[6px] bg-signal" />
        <p className="font-brand-mono text-[10.5px] uppercase tracking-[0.16em] text-[#666666]">Customer VPC</p>
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        <PathColumn
          heading="Broken: filter after retrieval"
          stages={BROKEN_PATH}
          caption="Restricted text can already be in context."
          captionTone="signal"
        />
        <PathColumn heading="Ontos: enforce before search" stages={ONTOS_PATH} />
      </div>
    </div>
  )
}

const BYOC_AUDIT_ROWS = [
  {
    label: 'Governance, Compliance and Scope (GCS)',
    value: 25,
    note: '47.2% of core',
    fill: ink,
  },
  {
    label: 'Operation, Performance and Supervision (OPS)',
    value: 14,
    note: '26.4%',
    fill: ink,
  },
  {
    label: 'Design, Engineering and Integration (DEI)',
    value: 11,
    note: '20.8%',
    fill: ink,
  },
  {
    label: 'Deployment, Verification, Retirement (DEP, VAV, RET)',
    value: 3,
    note: '1 each',
    fill: ink,
  },
  {
    label: 'Cloud Infrastructure Module (GCS.2.5, GCS.2.6)',
    value: 2,
    note: 'C5 link',
    fill: signal,
  },
] as const

/** Verified BSI A5 v1.0 OSCAL 1.2.3 control distribution. Tracks scale against the largest domain. */
export function ByocAuditControlsChart() {
  return (
    <Panel kicker="BSI A5 v1.0, 23 December 2026" title="55 machine-readable OSCAL 1.2.3 controls">
      <ul className="space-y-3.5">
        {BYOC_AUDIT_ROWS.map((row) => (
          <li key={row.label}>
            <div className="mb-1 flex items-start justify-between gap-3 text-[13px]">
              <span className="min-w-0 break-words leading-[1.4] text-[#0A0A0A]">{row.label}</span>
              <span className="shrink-0 font-brand-mono tabular-nums text-[#0A0A0A]">{row.value}</span>
            </div>
            <p className="mb-1.5 text-[12px] leading-[1.4] text-[#737373]">{row.note}</p>
            <Track value={row.value} max={25} fill={row.fill} />
          </li>
        ))}
      </ul>
      <p className="mt-4 border-t border-[#E5E5E5] pt-3 text-[12.5px] leading-[1.45] text-[#404040]">
        GCS.2.5 and GCS.2.6 link AI audits directly to BSI C5 user-entity controls.
      </p>
    </Panel>
  )
}

const VENDOR_BYOC_PATH = [
  {
    n: '01',
    title: 'Vendor control plane',
    lines: ['Hosted outside your VPC for auth, config, and upgrades.'],
  },
  {
    n: '02',
    title: 'Inbound or pull link',
    lines: ['Connects vendor control plane to your cloud data plane.'],
  },
  {
    n: '03',
    title: 'Shared key or log split',
    lines: ['KMS access or audit logs may span vendor and customer accounts.'],
  },
] as const

const ENCLAVE_BYOC_PATH = [
  {
    n: '01',
    title: 'One deployable in your AWS account',
    lines: ['Runs next to your object storage and Postgres database.'],
  },
  {
    n: '02',
    title: 'Customer KMS keys',
    lines: ['Enclave staff are kept out of your key policy.'],
  },
  {
    n: '03',
    title: 'Approved model in your account',
    lines: ['Amazon Bedrock, Azure OpenAI, or Vertex AI.'],
  },
  {
    n: '04',
    title: 'Pre-search ACLs and local audit',
    lines: ['Tamper-evident audit logs stay in your account; Enclave Labs has no path in.'],
  },
] as const

/**
 * Two BYOC postures inside the customer AWS account. Desktop reads as two columns; small screens
 * stack vendor-managed BYOC, then the isolated in-account Enclave path.
 */
export function ByocBoundaryComparison() {
  return (
    <div className="border border-dashed border-signal bg-[#FAFAFA] p-3 sm:p-4">
      <div className="mb-3 flex items-center gap-2.5">
        <span aria-hidden className="h-[6px] w-[6px] bg-signal" />
        <p className="font-brand-mono text-[10.5px] uppercase tracking-[0.16em] text-[#666666]">
          Customer AWS Account
        </p>
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        <PathColumn
          heading="Vendor-managed BYOC"
          stages={VENDOR_BYOC_PATH}
          caption="Control plane sits outside your boundary."
          captionTone="signal"
        />
        <PathColumn heading="Isolated in-account: Enclave" stages={ENCLAVE_BYOC_PATH} />
      </div>
    </div>
  )
}

export function GuideFigureVisual({ id }: { id: string }) {
  switch (id) {
    case 'mcp-reference-chart':
      return <McpReferenceChart />
    case 'mcp-vpc-boundary':
      return <McpVpcBoundary />
    case 'acl-reference-chart':
      return <AclReferenceChart />
    case 'acl-boundary-paths':
      return <AclBoundaryPaths />
    case 'byoc-audit-controls-chart':
      return <ByocAuditControlsChart />
    case 'byoc-boundary-comparison':
      return <ByocBoundaryComparison />
    default:
      return null
  }
}
