'use client'

import { useEffect, useRef, useState } from 'react'

/**
 * Tracks whether an element is on screen. With `once` (the default) it
 * latches true the first time, which is what entrance reveals want. Loops
 * pass `once: false` so they can pause while scrolled away.
 */
export function useInView<T extends Element>({
  once = true,
  margin = '0px 0px -8% 0px',
  threshold = 0,
}: { once?: boolean; margin?: string; threshold?: number } = {}) {
  const ref = useRef<T>(null)
  const [inView, setInView] = useState(false)

  useEffect(() => {
    const node = ref.current
    if (!node) return

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true)
          if (once) observer.disconnect()
        } else if (!once) {
          setInView(false)
        }
      },
      { rootMargin: margin, threshold },
    )
    observer.observe(node)
    return () => observer.disconnect()
  }, [once, margin, threshold])

  return [ref, inView] as const
}

export function usePrefersReducedMotion() {
  const [reduced, setReduced] = useState(false)

  useEffect(() => {
    const query = window.matchMedia('(prefers-reduced-motion: reduce)')
    const update = () => setReduced(query.matches)
    update()
    query.addEventListener('change', update)
    return () => query.removeEventListener('change', update)
  }, [])

  return reduced
}
