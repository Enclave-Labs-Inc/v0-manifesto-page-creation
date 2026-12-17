'use client'

import { useEffect, useRef } from 'react'

/**
 * Fig. 01: the product's promise as a diagram. Sources inside the perimeter
 * feed the core (model and index) along fixed spokes. Stray traffic that
 * heads for the wall is turned back with an impact mark, and traffic from
 * outside strikes the outer face and never gets in.
 */

// Inner and outer faces of the wall, in unit space. Shared with the SVG.
const IN = { x0: 0.17, y0: 0.17, x1: 0.83, y1: 0.83 }
const OUT = { x0: 0.155, y0: 0.155, x1: 0.845, y1: 0.845 }
const CORE_R = 0.075

const SOURCES = [
  { label: 'Documents', a: -90 },
  { label: 'Chat', a: -30 },
  { label: 'Code', a: 30 },
  { label: 'Tickets', a: 90 },
  { label: 'Wiki', a: 150 },
  { label: 'Scans', a: 210 },
].map((s) => {
  const rad = (s.a * Math.PI) / 180
  return { ...s, x: 0.5 + Math.cos(rad) * 0.235, y: 0.5 + Math.sin(rad) * 0.235, rad }
})

type Packet = { spoke: number; t: number; dir: 1 | -1; speed: number }
type Dot = { x: number; y: number; vx: number; vy: number }
type Hit = { x: number; y: number; vertical: boolean; life: number }

export default function PerimeterFigure() {
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    let size = 0
    let dpr = 1
    let packets: Packet[] = []
    let strays: Dot[] = []
    let outside: Dot[] = []
    let hits: Hit[] = []
    let seed = 11
    const rand = () => {
      seed = (seed * 16807) % 2147483647
      return seed / 2147483647
    }

    const build = () => {
      const rect = canvas.getBoundingClientRect()
      dpr = Math.min(window.devicePixelRatio || 1, 2)
      size = rect.width
      canvas.width = Math.round(size * dpr)
      canvas.height = Math.round(size * dpr)
      seed = 11
      packets = Array.from({ length: 15 }, (_, i) => ({
        spoke: i % SOURCES.length,
        t: rand(),
        dir: rand() > 0.5 ? 1 : -1,
        speed: 0.006 + rand() * 0.004,
      }))
      strays = Array.from({ length: 9 }, () => {
        const a = rand() * Math.PI * 2
        const sp = 0.0026 + rand() * 0.0012
        return { x: 0.5 + Math.cos(a) * 0.12, y: 0.5 + Math.sin(a) * 0.12, vx: Math.cos(a) * sp, vy: Math.sin(a) * sp }
      })
      outside = Array.from({ length: 22 }, () => {
        const side = Math.floor(rand() * 4)
        const t = 0.05 + rand() * 0.9
        const m = 0.03 + rand() * 0.09
        const x = side === 0 ? t : side === 1 ? 1 - m : side === 2 ? t : m
        const y = side === 0 ? m : side === 1 ? t : side === 2 ? 1 - m : t
        // Aim loosely at the building so traffic keeps testing the wall.
        const a = Math.atan2(0.5 - y, 0.5 - x) + (rand() - 0.5) * 1.2
        const sp = 0.0014 + rand() * 0.0008
        return { x, y, vx: Math.cos(a) * sp, vy: Math.sin(a) * sp }
      })
      hits = []
    }

    const hit = (x: number, y: number, vertical: boolean) => {
      hits.push({ x, y, vertical, life: 1 })
      if (hits.length > 36) hits.shift()
    }

    const step = (dt: number) => {
      for (const p of packets) {
        p.t += p.speed * p.dir * dt
        if (p.t >= 1 || p.t <= 0) {
          p.dir = (p.dir * -1) as 1 | -1
          p.t = Math.min(1, Math.max(0, p.t))
          if (p.t === 0) p.spoke = (p.spoke + 1 + Math.floor(rand() * 3)) % SOURCES.length
        }
      }

      for (const d of strays) {
        let nx = d.x + d.vx * dt
        let ny = d.y + d.vy * dt
        if (nx < IN.x0 + 0.008 || nx > IN.x1 - 0.008) {
          hit(nx < 0.5 ? IN.x0 : IN.x1, ny, true)
          d.vx *= -1
          nx = d.x + d.vx * dt
        }
        if (ny < IN.y0 + 0.008 || ny > IN.y1 - 0.008) {
          hit(nx, ny < 0.5 ? IN.y0 : IN.y1, false)
          d.vy *= -1
          ny = d.y + d.vy * dt
        }
        d.x = nx
        d.y = ny
      }

      for (const d of outside) {
        let nx = d.x + d.vx * dt
        let ny = d.y + d.vy * dt
        if (nx < 0.01 || nx > 0.99) {
          d.vx *= -1
          nx = d.x + d.vx * dt
        }
        if (ny < 0.01 || ny > 0.99) {
          d.vy *= -1
          ny = d.y + d.vy * dt
        }
        const pad = 0.008
        const inside = (x: number, y: number) =>
          x > OUT.x0 - pad && x < OUT.x1 + pad && y > OUT.y0 - pad && y < OUT.y1 + pad
        if (inside(nx, ny)) {
          const cameFromSide = d.x <= OUT.x0 - pad || d.x >= OUT.x1 + pad
          if (cameFromSide) {
            hit(d.x < 0.5 ? OUT.x0 : OUT.x1, ny, true)
            d.vx *= -1
          } else {
            hit(nx, d.y < 0.5 ? OUT.y0 : OUT.y1, false)
            d.vy *= -1
          }
          nx = d.x + d.vx * dt
          ny = d.y + d.vy * dt
        }
        d.x = nx
        d.y = ny
      }

      for (const h of hits) h.life -= 0.03 * dt
      hits = hits.filter((h) => h.life > 0)
    }

    const draw = () => {
      const s = size
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      ctx.clearRect(0, 0, s, s)

      // Packets ride the spokes between each source and the core's edge.
      ctx.fillStyle = '#0A0A0A'
      for (const p of packets) {
        const src = SOURCES[p.spoke]
        // Run from the document's edge to the core's edge.
        const sx = src.x - Math.cos(src.rad) * 0.036
        const sy = src.y - Math.sin(src.rad) * 0.036
        const ex = 0.5 + Math.cos(src.rad) * (CORE_R + 0.006)
        const ey = 0.5 + Math.sin(src.rad) * (CORE_R + 0.006)
        const x = sx + (ex - sx) * p.t
        const y = sy + (ey - sy) * p.t
        ctx.beginPath()
        ctx.arc(x * s, y * s, 2, 0, Math.PI * 2)
        ctx.fill()
      }

      ctx.fillStyle = 'rgba(10,10,10,0.55)'
      for (const d of strays) {
        ctx.beginPath()
        ctx.arc(d.x * s, d.y * s, 1.6, 0, Math.PI * 2)
        ctx.fill()
      }

      ctx.fillStyle = 'rgba(10,10,10,0.24)'
      for (const d of outside) {
        ctx.beginPath()
        ctx.arc(d.x * s, d.y * s, 1.4, 0, Math.PI * 2)
        ctx.fill()
      }

      ctx.lineWidth = 1.5
      ctx.lineCap = 'round'
      for (const h of hits) {
        ctx.strokeStyle = `rgba(10,10,10,${(h.life * 0.85).toFixed(3)})`
        const len = 5 + (1 - h.life) * 9
        ctx.beginPath()
        if (h.vertical) {
          ctx.moveTo(h.x * s, h.y * s - len)
          ctx.lineTo(h.x * s, h.y * s + len)
        } else {
          ctx.moveTo(h.x * s - len, h.y * s)
          ctx.lineTo(h.x * s + len, h.y * s)
        }
        ctx.stroke()
      }
    }

    build()
    if (reduced) {
      draw()
      const onResize = () => {
        build()
        draw()
      }
      window.addEventListener('resize', onResize)
      return () => window.removeEventListener('resize', onResize)
    }

    let raf = 0
    let last = performance.now()
    let visible = true
    const loop = (now: number) => {
      const dt = Math.min(48, now - last) / 16.67
      last = now
      step(dt)
      draw()
      raf = requestAnimationFrame(loop)
    }
    const start = () => {
      if (raf) return
      last = performance.now()
      raf = requestAnimationFrame(loop)
    }
    const stop = () => {
      cancelAnimationFrame(raf)
      raf = 0
    }
    const io = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting
      if (visible && !document.hidden) start()
      else stop()
    })
    io.observe(canvas)
    const onVis = () => (document.hidden || !visible ? stop() : start())
    document.addEventListener('visibilitychange', onVis)
    const ro = new ResizeObserver(() => {
      build()
      draw()
    })
    ro.observe(canvas)

    return () => {
      stop()
      io.disconnect()
      ro.disconnect()
      document.removeEventListener('visibilitychange', onVis)
    }
  }, [])

  const u = (v: number) => v * 100

  return (
    <figure className="relative">
      <div className="relative aspect-square w-full border border-[#E5E5E5] bg-white">
        <svg viewBox="0 0 100 100" className="absolute inset-0 h-full w-full" aria-hidden>
          <defs>
            <pattern id="fig-hatch" width="1.2" height="1.2" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
              <line x1="0" y1="0" x2="0" y2="1.2" stroke="#0A0A0A" strokeWidth="0.22" strokeOpacity="0.32" />
            </pattern>
          </defs>

          {/* Wall drawn as a section cut: hatched between two outlines. */}
          <rect x={u(OUT.x0)} y={u(OUT.y0)} width={u(OUT.x1 - OUT.x0)} height={u(OUT.y1 - OUT.y0)} fill="url(#fig-hatch)" />
          <rect x={u(IN.x0)} y={u(IN.y0)} width={u(IN.x1 - IN.x0)} height={u(IN.y1 - IN.y0)} fill="white" />
          <rect x={u(OUT.x0)} y={u(OUT.y0)} width={u(OUT.x1 - OUT.x0)} height={u(OUT.y1 - OUT.y0)} fill="none" stroke="#0A0A0A" strokeWidth="0.25" />
          <rect x={u(IN.x0)} y={u(IN.y0)} width={u(IN.x1 - IN.x0)} height={u(IN.y1 - IN.y0)} fill="none" stroke="#0A0A0A" strokeWidth="0.3" />

          {/* Spokes */}
          {SOURCES.map((s) => (
            <line
              key={s.label}
              x1={u(s.x)}
              y1={u(s.y)}
              x2={u(0.5 + Math.cos(s.rad) * CORE_R)}
              y2={u(0.5 + Math.sin(s.rad) * CORE_R)}
              stroke="#0A0A0A"
              strokeOpacity="0.25"
              strokeWidth="0.2"
              strokeDasharray="0.7 0.7"
            />
          ))}

          {/* Core: the model and index, inside the walls. */}
          <circle cx="50" cy="50" r={u(CORE_R)} fill="white" stroke="#0A0A0A" strokeWidth="0.3" />
          <rect x="47.6" y="47.6" width="4.8" height="4.8" fill="#0A0A0A" />

          {/* Source nodes drawn as small documents. */}
          {SOURCES.map((s) => (
            <g key={s.label} transform={`translate(${u(s.x) - 2.2} ${u(s.y) - 2.8})`}>
              <rect width="4.4" height="5.6" fill="white" stroke="#0A0A0A" strokeWidth="0.3" />
              <line x1="0.9" y1="1.7" x2="3.5" y2="1.7" stroke="#0A0A0A" strokeWidth="0.25" />
              <line x1="0.9" y1="2.8" x2="3.5" y2="2.8" stroke="#0A0A0A" strokeWidth="0.25" />
              <line x1="0.9" y1="3.9" x2="2.6" y2="3.9" stroke="#0A0A0A" strokeWidth="0.25" />
            </g>
          ))}
        </svg>

        <canvas ref={canvasRef} className="absolute inset-0 h-full w-full" aria-hidden />

        {SOURCES.map((s) => {
          const lx = 0.5 + Math.cos(s.rad) * 0.235
          const ly = 0.5 + Math.sin(s.rad) * 0.235
          const below = Math.sin(s.rad) > 0.2
          const above = Math.sin(s.rad) < -0.2
          return (
            <span
              key={s.label}
              className="absolute -translate-x-1/2 whitespace-nowrap font-brand-mono text-[9px] uppercase tracking-[0.12em] text-[#666666] sm:text-[10px]"
              style={{
                left: `${lx * 100}%`,
                top: below ? `calc(${ly * 100}% + 18px)` : above ? `calc(${ly * 100}% - 30px)` : `calc(${ly * 100}% + 18px)`,
              }}
            >
              {s.label}
            </span>
          )
        })}

        <span className="absolute left-[19%] top-[19%] font-brand-mono text-[9px] uppercase tracking-[0.16em] text-[#0A0A0A] sm:text-[10px]">
          Your environment
        </span>
        <span className="absolute left-1/2 top-[59%] -translate-x-1/2 bg-white px-1.5 font-brand-mono text-[9px] uppercase tracking-[0.16em] text-[#0A0A0A] sm:text-[10px]">
          Model · Index
        </span>
        <span className="absolute right-[3%] top-[3.5%] font-brand-mono text-[9px] uppercase tracking-[0.16em] text-[#A1A1A1] sm:text-[10px]">
          Internet
        </span>
        <span className="absolute bottom-[3.5%] left-[3%] font-brand-mono text-[9px] uppercase tracking-[0.16em] text-[#A1A1A1] sm:text-[10px]">
          Vendor clouds
        </span>
      </div>
      <figcaption className="mt-3 flex items-baseline justify-between gap-4 font-brand-mono text-[10.5px] uppercase tracking-[0.14em] text-[#8F8F8F]">
        <span>
          <span className="text-[#0A0A0A]">Fig. 01</span>&nbsp;&nbsp;Everything runs inside the perimeter
        </span>
        <span className="hidden sm:inline">Nothing crosses it</span>
      </figcaption>
    </figure>
  )
}
