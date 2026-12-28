import { useEffect, useRef } from 'react'

type Props = { value: number; suffix?: string; display?: string }

/**
 * Renders the final number in the HTML (so crawlers and no-JS visitors see it),
 * then plays a quick count-up the first time it scrolls into view.
 */
export default function CountUp({ value, suffix = '', display }: Props) {
  const ref = useRef<HTMLSpanElement>(null)

  useEffect(() => {
    const el = ref.current
    if (!el || display || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    let frame = 0
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return
        observer.disconnect()
        const start = performance.now()
        const duration = 1100
        const tick = (now: number) => {
          const t = Math.min((now - start) / duration, 1)
          const eased = 1 - Math.pow(1 - t, 3)
          el.textContent = `${Math.round(value * eased)}${suffix}`
          if (t < 1) frame = requestAnimationFrame(tick)
        }
        frame = requestAnimationFrame(tick)
      },
      { threshold: 0.6 },
    )
    observer.observe(el)
    return () => {
      observer.disconnect()
      cancelAnimationFrame(frame)
    }
  }, [value, suffix, display])

  return (
    <span ref={ref} className="tabular-nums">
      {display ?? `${value}${suffix}`}
    </span>
  )
}
