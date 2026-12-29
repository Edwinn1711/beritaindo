import { type ReactNode, useEffect, useRef } from 'react'
import { prefersReducedMotion } from '@/hooks/useReducedMotion'

/**
 * Lets a section slide in the first time it is scrolled into view. A section
 * that is already on screen, or a reader who prefers less motion, gets no effect.
 */
export function Reveal({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const element = ref.current
    if (!element || prefersReducedMotion()) return
    if (element.getBoundingClientRect().top < window.innerHeight) return

    element.dataset.reveal = 'waiting'
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return
        element.dataset.reveal = 'shown'
        observer.disconnect()
      },
      { rootMargin: '0px 0px -80px' },
    )
    observer.observe(element)
    return () => {
      observer.disconnect()
      delete element.dataset.reveal
    }
  }, [])

  // A section that failed to load leaves an empty box, which would double the gap.
  return (
    <div ref={ref} className="has-[>div:empty]:hidden">
      {children}
    </div>
  )
}
