import type { ReactNode } from 'react'
import { TextLink } from '@/components/manifesto/sections/letter'

// Renders the two marks guide copy uses: [label](href) links and **bold** lead-ins. Anything else
// is plain text, so the copy in guides-data stays readable as prose.
const TOKEN = /\[([^\]]+)\]\(([^)]+)\)|\*\*([^*]+)\*\*/g

/** Let long identifiers wrap after _ or = instead of overflowing or splitting mid-word. */
export function breakable(text: string) {
  return text.replace(/([_=])/g, '$1\u200B')
}

export function Inline({ text }: { text: string }) {
  const out: ReactNode[] = []
  let last = 0
  for (const m of text.matchAll(TOKEN)) {
    const at = m.index ?? 0
    if (at > last) out.push(breakable(text.slice(last, at)))
    if (m[1]) {
      const href = m[2]
      out.push(
        <TextLink key={at} href={href} external={href.startsWith('http')} inline>
          {m[1]}
        </TextLink>,
      )
    } else {
      out.push(
        <strong key={at} className="font-semibold text-[#0A0A0A]">
          {m[3]}
        </strong>,
      )
    }
    last = at + m[0].length
  }
  if (last < text.length) out.push(breakable(text.slice(last)))
  return <>{out}</>
}

/** Plain text for counting and structured data: marks removed, link labels kept. */
export function plain(text: string) {
  return text.replace(TOKEN, (_, label, _href, bold) => label ?? bold)
}
