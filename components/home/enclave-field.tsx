'use client'

import { useEffect, useRef } from 'react'

type FieldProps = {
  className?: string
  /** Vertical position of the disk's center, as a fraction of height. */
  centerY?: number
  /** How flat the disk reads. 1 is a circle seen from above. */
  tilt?: number
  /** ink: black points on paper. light: white points on a dark ground. */
  tone?: 'ink' | 'light'
}

/**
 * An abstract top-down view of an enclave: concentric rings of points
 * orbiting slowly, bright inside the boundary and fading to nothing outside
 * it. Monochrome by design; the only signal is light versus dark.
 */
export default function EnclaveField({ className = '', centerY = 0.62, tilt = 0.32, tone = 'ink' }: FieldProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    // Ink reads heavier than light on its ground, so it runs at lower alpha.
    const rgb = tone === 'ink' ? '10,10,10' : '237,237,237'
    const strength = tone === 'ink' ? 0.8 : 1
    let width = 0
    let height = 0
    let dpr = 1
    let points: { r: number; a: number; speed: number; size: number }[] = []
    let boundary = 0

    const build = () => {
      const rect = canvas.getBoundingClientRect()
      dpr = Math.min(window.devicePixelRatio || 1, 2)
      width = rect.width
      height = rect.height
      canvas.width = Math.round(width * dpr)
      canvas.height = Math.round(height * dpr)

      boundary = Math.min(width * 0.34, 460)
      const maxR = Math.hypot(width, height) * 0.62
      const ringGap = width < 640 ? 18 : 22
      points = []
      let ring = 0
      for (let r = 26; r < maxR; r += ringGap, ring++) {
        const spacing = r < boundary ? 11 : 15
        const count = Math.max(6, Math.floor((Math.PI * 2 * r) / spacing))
        const offset = (ring * 0.618) % 1
        // Alternate ring direction so the field shears gently, like a lens.
        const dir = ring % 2 === 0 ? 1 : -1
        const speed = (dir * 0.018 * (boundary / 2)) / Math.max(r, 60)
        for (let i = 0; i < count; i++) {
          points.push({
            r,
            a: ((i + offset) / count) * Math.PI * 2,
            speed,
            size: r < boundary ? 1.3 : 1.1,
          })
        }
      }
    }

    const draw = (dt: number) => {
      const cx = width / 2
      const cy = height * centerY
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      ctx.clearRect(0, 0, width, height)

      if (tone === 'light') {
        // Light pooled at the core of the enclave.
        const glow = ctx.createRadialGradient(cx, cy, 0, cx, cy, boundary * 1.3)
        glow.addColorStop(0, 'rgba(255,255,255,0.10)')
        glow.addColorStop(1, 'rgba(255,255,255,0)')
        ctx.fillStyle = glow
        ctx.fillRect(0, 0, width, height)
      }

      for (const p of points) {
        p.a += p.speed * dt
        const x = cx + p.r * Math.cos(p.a)
        const y = cy + p.r * Math.sin(p.a) * tilt
        if (x < -4 || x > width + 4 || y < -4 || y > height + 4) continue

        // Far side of the disk recedes; near side comes forward.
        const depth = 0.55 + 0.45 * Math.sin(p.a)
        let alpha: number
        if (p.r <= boundary) {
          alpha = 0.3 + 0.5 * (p.r / boundary)
        } else {
          const fall = (p.r - boundary) / (boundary * 1.6)
          alpha = Math.max(0, 0.48 * (1 - fall))
        }
        alpha *= depth * strength
        if (alpha < 0.02) continue
        ctx.fillStyle = `rgba(${rgb},${alpha.toFixed(3)})`
        const s = p.size * (0.8 + 0.4 * depth)
        ctx.fillRect(x - s / 2, y - s / 2, s, s)
      }

      // The perimeter itself: one crisp ring, brightest on the near edge.
      const ring = ctx.createLinearGradient(0, cy - boundary * tilt, 0, cy + boundary * tilt)
      ring.addColorStop(0, `rgba(${rgb},${(0.1 * strength).toFixed(3)})`)
      ring.addColorStop(1, `rgba(${rgb},${(0.6 * strength).toFixed(3)})`)
      ctx.strokeStyle = ring
      ctx.lineWidth = 1
      ctx.beginPath()
      ctx.ellipse(cx, cy, boundary, boundary * tilt, 0, 0, Math.PI * 2)
      ctx.stroke()
    }

    build()
    draw(0)
    if (reduced) {
      const onResize = () => {
        build()
        draw(0)
      }
      window.addEventListener('resize', onResize)
      return () => window.removeEventListener('resize', onResize)
    }

    let raf = 0
    let last = performance.now()
    let visible = true
    const loop = (now: number) => {
      const dt = Math.min(64, now - last) / 16.67
      last = now
      draw(dt)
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

    const io = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting
      if (visible && !document.hidden) start()
      else stop()
    })
    io.observe(canvas)
    const onVisibility = () => (document.hidden || !visible ? stop() : start())
    document.addEventListener('visibilitychange', onVisibility)
    const ro = new ResizeObserver(() => {
      build()
      draw(0)
    })
    ro.observe(canvas)

    return () => {
      stop()
      io.disconnect()
      ro.disconnect()
      document.removeEventListener('visibilitychange', onVisibility)
    }
  }, [centerY, tilt, tone])

  return <canvas ref={canvasRef} aria-hidden className={`pointer-events-none ${className}`} />
}
