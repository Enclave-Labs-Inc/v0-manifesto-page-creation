'use client'

import { useEffect, useState, type MouseEvent } from 'react'
import { FOUNDER, READ_MINUTES, SECTIONS } from '../data'

const items = Object.values(SECTIONS)

/** Row height of each link; the active dot is translated by whole rows. */
const ROW = 32

const ease = 'ease-[cubic-bezier(0.23,1,0.32,1)]'

/**
 * Sticky margin rail for lg+: the five sections, with a red dot on the one being read, then the
 * byline and reading time. The current section is the one crossing a thin line ~35% down the
 * viewport; between sections (or after V) the last one stays current. Before I, nothing is.
 */
export default function ManifestoRail() {
  const [active, setActive] = useState<number | null>(null)

  useEffect(() => {
    const els = items
      .map((s) => document.getElementById(s.id))
      .filter((el): el is HTMLElement => el !== null)
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (!e.isIntersecting) continue
          const i = items.findIndex((s) => s.id === e.target.id)
          if (i !== -1) setActive(i)
        }
      },
      { rootMargin: '-35% 0px -64% 0px' },
    )
    els.forEach((el) => io.observe(el))
    return () => io.disconnect()
  }, [])

  const go = (e: MouseEvent<HTMLAnchorElement>, id: string) => {
    const el = document.getElementById(id)
    if (!el) return
    e.preventDefault()
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    el.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'start' })
    history.replaceState(null, '', `#${id}`)
  }

  return (
    <aside className="sticky top-[120px] mt-24 hidden w-[220px] self-start justify-self-end sm:mt-32 lg:block">
      <nav aria-label="Sections of the letter" className="relative">
        <span
          aria-hidden
          className={`absolute left-0 top-0 h-[6px] w-[6px] rounded-full bg-signal transition-[transform,opacity] duration-200 ${ease} motion-reduce:transition-none`}
          style={{
            transform: `translateY(${(active ?? 0) * ROW + (ROW - 6) / 2}px)`,
            opacity: active === null ? 0 : 1,
          }}
        />
        <ul>
          {items.map((s, i) => (
            <li key={s.id}>
              <a
                href={`#${s.id}`}
                onClick={(e) => go(e, s.id)}
                aria-current={active === i ? 'location' : undefined}
                className={`flex h-8 origin-left items-center gap-3 pl-4 text-[13px] transition-[color,transform] duration-150 ${ease} active:scale-[0.97] ${
                  active === i
                    ? 'text-[#0A0A0A]'
                    : 'text-[#737373] [@media(hover:hover)]:hover:text-[#0A0A0A]'
                }`}
              >
                <span className="w-7 shrink-0 font-brand-mono text-[11px] tracking-[0.08em]">
                  {s.numeral}
                </span>
                <span className="truncate">{s.name}</span>
              </a>
            </li>
          ))}
        </ul>
      </nav>

      <div className="mt-6 border-t border-[#E5E5E5] pl-4 pt-5">
        <p className="text-[13px] text-[#0A0A0A]">{FOUNDER}</p>
        <p className="mt-1 font-brand-mono text-[11px] uppercase tracking-[0.22em] text-[#737373]">
          {READ_MINUTES} min read
        </p>
      </div>
    </aside>
  )
}
