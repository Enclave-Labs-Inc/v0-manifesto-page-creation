import type { EntityType } from './entity'

type Node = { id: string; label: string; type: EntityType; x: number; y: number; hub?: boolean }
type Edge = { from: string; to: string; label: string }

// Entities from a synthetic set of SEC filings.
const nodes: Node[] = [
  { id: 'mbg', label: 'Meridian Bank Group', type: 'Company', x: 300, y: 230, hub: true },
  { id: 'hih', label: 'Halcyon Insurance', type: 'Company', x: 520, y: 110 },
  { id: 'blackpine', label: 'Blackpine LLP', type: 'Company', x: 470, y: 300 },
  { id: 'xu', label: 'Diane Xu', type: 'Person', x: 120, y: 110 },
  { id: 'krishnan', label: 'Priya Krishnan', type: 'Person', x: 90, y: 300 },
  { id: 'blake', label: 'Terrence Blake', type: 'Person', x: 260, y: 60 },
  { id: 'pd', label: 'Wholesale-Credit-PD-v3', type: 'Model', x: 330, y: 420 },
  { id: 'audit', label: 'Audit Committee', type: 'Committee', x: 120, y: 430 },
  { id: 'fed', label: 'Federal Reserve', type: 'Regulator', x: 580, y: 370 },
  { id: '8k', label: '8-K · 2025 Q1', type: 'Filing', x: 590, y: 220 },
]

export const edges: Edge[] = [
  { from: 'xu', to: 'mbg', label: 'CFO_OF' },
  { from: 'krishnan', to: 'mbg', label: 'CFO_OF' },
  { from: 'blake', to: 'mbg', label: 'CRO_OF' },
  { from: 'blackpine', to: 'mbg', label: 'AUDITS' },
  { from: 'blackpine', to: 'hih', label: 'AUDITS' },
  { from: 'mbg', to: 'pd', label: 'OPERATES' },
  { from: 'krishnan', to: 'audit', label: 'MEMBER_OF' },
  { from: 'audit', to: 'mbg', label: 'COMMITTEE_OF' },
  { from: 'fed', to: 'mbg', label: 'SUPERVISES' },
  { from: 'fed', to: 'pd', label: 'GOVERNS' },
  { from: '8k', to: 'mbg', label: 'FILED_BY' },
]

// Traversals the canvas cycles through: the question each one answers, and its edge indexes.
export const paths = [
  { q: 'Which Meridian model does the Fed govern?', edges: [5, 9] },
  { q: 'Which issuers share an auditor?', edges: [3, 4] },
  { q: 'How does the interim CFO tie to the board?', edges: [1, 6, 7] },
  { q: 'What did the Q1 8-K change?', edges: [10, 0, 1] },
]

const byId = Object.fromEntries(nodes.map((n) => [n.id, n]))
const ease = 'cubic-bezier(0.23, 1, 0.32, 1)'

// Only one traversal is ever red: the outgoing path drops to neutral instantly, and only the incoming
// one eases in. A symmetric fade would leave two paths red at once for the length of the transition.
const enter = (prop: string, on: boolean) => (on ? `${prop} 300ms ${ease}` : 'none')

export const nodeLabel = (id: string) => byId[id].label

/** The graph itself. Neutral ink throughout; only the traversal in play is drawn in signal. */
export default function GraphCanvas({ active }: { active: number }) {
  const lit = new Set(paths[active].edges)
  const litNodes = new Set(paths[active].edges.flatMap((i) => [edges[i].from, edges[i].to]))

  return (
    <svg
      viewBox="0 0 700 500"
      className="h-full w-full"
      role="img"
      aria-label="A knowledge graph of a bank, its officers, auditor, regulator and models, with one relationship path highlighted at a time"
    >
      {edges.map((e, i) => {
        const a = byId[e.from]
        const b = byId[e.to]
        const on = lit.has(i)
        return (
          <g key={i} className="ontos-edge" style={{ animationDelay: `${300 + i * 60}ms` }}>
            <line
              x1={a.x}
              y1={a.y}
              x2={b.x}
              y2={b.y}
              stroke={on ? 'var(--color-signal)' : '#D4D4D4'}
              strokeWidth={on ? 1.5 : 1}
              strokeDasharray={on ? '4 4' : undefined}
              className={on ? 'ontos-flow' : undefined}
              style={{ transition: enter('stroke', on) }}
            />
            <text
              x={(a.x + b.x) / 2}
              y={(a.y + b.y) / 2 - 7}
              textAnchor="middle"
              className="font-brand-mono"
              fontSize="9"
              letterSpacing="0.08em"
              fill="var(--color-signal-ink)"
              opacity={on ? 1 : 0}
              paintOrder="stroke"
              stroke="#FFFFFF"
              strokeWidth={4}
              style={{ transition: enter('opacity', on) }}
            >
              {e.label}
            </text>
          </g>
        )
      })}

      {nodes.map((n, i) => {
        const on = litNodes.has(n.id)
        const r = n.hub ? 7 : 5
        return (
          <g key={n.id} className="ontos-node" style={{ animationDelay: `${i * 50}ms` }}>
            <circle
              cx={n.x}
              cy={n.y}
              r={r + 7}
              fill="var(--color-signal)"
              opacity={on ? 0.12 : 0}
              style={{ transition: enter('opacity', on) }}
            />
            <circle
              cx={n.x}
              cy={n.y}
              r={r}
              fill={on ? '#0A0A0A' : '#FFFFFF'}
              stroke={on ? '#0A0A0A' : '#A1A1A1'}
              strokeWidth={1.5}
              style={{ transition: `fill 300ms ${ease}, stroke 300ms ${ease}` }}
            />
            <text
              x={n.x + r + 8}
              y={n.y + 3}
              fontSize="11.5"
              fontWeight={on ? 600 : 400}
              fill={on ? '#0A0A0A' : '#737373'}
              className="font-brand"
            >
              {n.label}
            </text>
            <text x={n.x + r + 8} y={n.y + 15} fontSize="8" letterSpacing="0.14em" className="font-brand-mono" fill="#A1A1A1">
              {n.type.toUpperCase()}
            </text>
          </g>
        )
      })}
    </svg>
  )
}
