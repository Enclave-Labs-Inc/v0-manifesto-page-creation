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

export function GuideFigureVisual({ id }: { id: string }) {
  switch (id) {
    case 'mcp-reference-chart':
      return <McpReferenceChart />
    case 'mcp-vpc-boundary':
      return <McpVpcBoundary />
    default:
      return null
  }
}
