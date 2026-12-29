import { type RefObject, useEffect, useState } from 'react'

/** Turns true once the element is within `margin` of the screen, and stays true. */
export function useNearViewport(ref: RefObject<Element | null>, margin = '600px'): boolean {
  const [isNear, setIsNear] = useState(false)

  useEffect(() => {
    if (!ref.current || isNear) return
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setIsNear(true)
      },
      { rootMargin: `${margin} 0px` },
    )
    observer.observe(ref.current)
    return () => observer.disconnect()
  }, [ref, margin, isNear])

  return isNear
}
