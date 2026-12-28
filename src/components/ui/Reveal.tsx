import { useEffect, useRef, type CSSProperties, type ElementType, type ReactNode } from 'react'
import { getRevealObserver } from '../../hooks/useReveal'

type RevealProps = {
  as?: ElementType
  delay?: number
  className?: string
  children: ReactNode
}

/** Fades + lifts its children into view once, using CSS transitions only. */
export default function Reveal({ as: Tag = 'div', delay = 0, className = '', children }: RevealProps) {
  const ref = useRef<HTMLElement>(null)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    const observer = getRevealObserver()
    observer.observe(el)
    return () => observer.unobserve(el)
  }, [])

  const style = delay ? ({ '--reveal-delay': `${delay}ms` } as CSSProperties) : undefined

  return (
    <Tag ref={ref} className={`reveal ${className}`} style={style}>
      {children}
    </Tag>
  )
}
