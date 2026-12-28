'use client'

import { useRef, useState, type ReactNode } from 'react'
import { usePathname } from 'next/navigation'
import { motion, useReducedMotion } from 'motion/react'

/** Soft cinematic ease-out: long settle, no bounce. */
const EASE: [number, number, number, number] = [0.16, 1, 0.3, 1]
const DURATION_S = 0.45
const SLIDE_PX = 8

/**
 * Route-change enter: a 450ms opacity fade plus an 8px rise. The first paint
 * is left alone so the homepage hero entrance is not stacked on a page fade.
 *
 * `transform` on this wrapper would make it the containing block for
 * `position: fixed` nav and `position: sticky` rails. After the slide lands,
 * the transform is cleared so those elements stay viewport-relative.
 */
export default function PageTransition({ children }: { children: ReactNode }) {
  const pathname = usePathname()
  const reduceMotion = useReducedMotion()
  const nodeRef = useRef<HTMLDivElement>(null)
  const [prevPath, setPrevPath] = useState(pathname)
  const [settled, setSettled] = useState(true)

  if (pathname !== prevPath) {
    setPrevPath(pathname)
    setSettled(reduceMotion === true)
  }

  const skipMotion = reduceMotion === true || settled

  const clearTransform = () => {
    const node = nodeRef.current
    if (node) node.style.transform = 'none'
    setSettled(true)
  }

  return (
    <motion.div
      key={pathname}
      ref={nodeRef}
      initial={skipMotion ? false : { opacity: 0, y: SLIDE_PX }}
      animate={{ opacity: 1, y: 0 }}
      transition={
        skipMotion
          ? { duration: 0 }
          : { duration: DURATION_S, ease: EASE }
      }
      transformTemplate={(_, generated) => (settled || reduceMotion === true ? 'none' : generated)}
      onAnimationComplete={clearTransform}
    >
      {children}
    </motion.div>
  )
}
