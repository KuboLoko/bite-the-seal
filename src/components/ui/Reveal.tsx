import { motion, useReducedMotion, type Variants } from 'framer-motion'
import type { ReactNode } from 'react'

interface RevealProps {
  children: ReactNode
  className?: string
  /** Stagger delay in seconds. Use sparingly, only for genuinely sequenced content. */
  delay?: number
  /** Vertical travel distance in px. Kept small: motion should be felt, not seen. */
  distance?: number
  as?: 'div' | 'li'
}

/**
 * The site's single fade+rise reveal pattern. Every section reuses this
 * instead of hand-rolling motion, so the scroll rhythm stays consistent.
 * Skips the transform entirely under prefers-reduced-motion.
 */
export function Reveal({ children, className, delay = 0, distance = 18, as = 'div' }: RevealProps) {
  const shouldReduceMotion = useReducedMotion()

  const variants: Variants = {
    hidden: { opacity: 0, y: shouldReduceMotion ? 0 : distance },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: shouldReduceMotion ? 0.01 : 0.7, delay, ease: [0.22, 1, 0.36, 1] },
    },
  }

  const Component = motion[as]

  return (
    <Component
      className={className}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: '-80px' }}
      variants={variants}
    >
      {children}
    </Component>
  )
}
