'use client'

import { useState } from 'react'
import { Check, Copy } from 'lucide-react'
import Reveal, { SectionHeading } from '@/components/home/reveal'

// Code as segments so the endpoint you point at can stand apart. It is lifted a step lighter, not
// red: on a code block red reads as a syntax error, so the snippet stays monochrome.
type Seg = string | { hl: string }

const tabs: { id: string; label: string; file: string; code: Seg[] }[] = [
  {
    id: 'mcp',
    label: 'MCP',
    file: '.mcp.json',
    code: [
      `{
  "mcpServers": {
    "knowledge-graph": {
      "type": "http",
      "url": "`,
      { hl: 'https://<your-endpoint>/mcp' },
      `",
      "headers": { "Authorization": "Bearer <api-key>" }
    }
  }
}`,
    ],
  },
  {
    id: 'rest',
    label: 'REST',
    file: 'terminal',
    code: [
      'curl ',
      { hl: 'https://<your-endpoint>/v1/ask' },
      ` \\
  -H "Authorization: Bearer $API_KEY" \\
  -H "Content-Type: application/json" \\
  -d '{"question": "Which issuers share an auditor?"}'`,
    ],
  },
]

const steps = ['Create a project', 'Drop in documents', 'Point your agent or app at it']
const clients = ['Claude Code', 'Cursor', 'Any MCP client']

const plain = (code: Seg[]) => code.map((s) => (typeof s === 'string' ? s : s.hl)).join('')

export default function Developers() {
  const [tab, setTab] = useState(0)
  const [copied, setCopied] = useState(false)
  const t = tabs[tab]

  function copy() {
    navigator.clipboard?.writeText(plain(t.code)).then(() => {
      setCopied(true)
      window.setTimeout(() => setCopied(false), 1600)
    })
  }

  return (
    <section className="bg-[#FAFAFA] py-28 text-[#0A0A0A] sm:py-36">
      <div className="mx-auto grid max-w-[1240px] gap-14 px-5 sm:px-10 lg:grid-cols-[0.9fr_1.1fr] lg:items-center lg:gap-16">
        <div className="min-w-0">
          <SectionHeading eyebrow="For developers" title="An endpoint and a key." muted="Nothing to run." />

          <Reveal delay={120}>
            <ol className="mt-10 flex flex-col divide-y divide-[#E5E5E5] border-y border-[#E5E5E5]">
              {steps.map((s, i) => (
                <li key={s} className="flex items-center gap-5 py-3.5 text-[15.5px] text-[#525252]">
                  <span className="font-brand-mono text-[11px] text-[#737373]">0{i + 1}</span>
                  {s}
                </li>
              ))}
            </ol>
          </Reveal>

          <Reveal delay={180}>
            <div className="mt-8 flex flex-wrap items-center gap-2">
              <span className="mr-1 text-[13px] text-[#737373]">Works with</span>
              {clients.map((c) => (
                <span
                  key={c}
                  className="inline-flex h-7 items-center rounded-full border border-[#E5E5E5] bg-white px-3 font-brand-mono text-[11px] text-[#525252]"
                >
                  {c}
                </span>
              ))}
            </div>
          </Reveal>
        </div>

        <Reveal delay={120} className="min-w-0">
          <div className="on-dark overflow-hidden rounded-[16px] border border-[#0A0A0A] bg-[#0A0A0A] text-[#EDEDED] shadow-[0_1px_2px_rgb(0_0_0/0.04),0_40px_100px_-50px_rgb(10_20_30/0.5)]">
            <div className="flex items-center justify-between gap-4 border-b border-white/10 px-3 py-2.5">
              <div className="flex gap-1" role="tablist" aria-label="Connection method">
                {tabs.map((x, i) => (
                  <button
                    key={x.id}
                    type="button"
                    role="tab"
                    aria-selected={i === tab}
                    onClick={() => setTab(i)}
                    className={`h-7 rounded-full px-3 font-brand-mono text-[11px] uppercase tracking-[0.12em] transition-[transform,background-color,color] duration-150 ease-out active:scale-[0.97] ${
                      i === tab ? 'bg-white/10 text-white' : 'text-[#8F8F8F] [@media(hover:hover)]:hover:text-[#EDEDED]'
                    }`}
                  >
                    {x.label}
                  </button>
                ))}
              </div>
              <div className="flex items-center gap-2">
                <span className="hidden font-brand-mono text-[11px] text-[#737373] sm:inline">{t.file}</span>
                <button
                  type="button"
                  onClick={copy}
                  aria-label={copied ? 'Copied' : 'Copy code'}
                  className="relative inline-flex h-8 w-8 items-center justify-center rounded-full text-[#8F8F8F] transition-[transform,background-color,color] duration-150 ease-out active:scale-[0.97] [@media(hover:hover)]:hover:bg-white/10 [@media(hover:hover)]:hover:text-[#EDEDED]"
                >
                  <Copy
                    className={`absolute h-3.5 w-3.5 transition-[opacity,transform,filter] duration-200 ease-out ${copied ? 'scale-75 opacity-0 blur-[2px]' : ''}`}
                  />
                  <Check
                    className={`absolute h-3.5 w-3.5 transition-[opacity,transform,filter] duration-200 ease-out ${copied ? '' : 'scale-75 opacity-0 blur-[2px]'}`}
                  />
                </button>
              </div>
            </div>
            <pre
              key={t.id}
              className="ontos-swap min-h-[230px] overflow-x-auto px-6 pb-8 pt-5 font-brand-mono text-[12px] leading-[1.8] sm:text-[13px]"
            >
              {t.code.map((s, i) =>
                typeof s === 'string' ? (
                  <span key={i}>{s}</span>
                ) : (
                  <span key={i} className="text-[#D4D4D4]">
                    {s.hl}
                  </span>
                ),
              )}
            </pre>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
