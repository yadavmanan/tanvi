import { useEffect, useRef, useState } from 'react'
import './stats-section.css'

interface Stat {
  value: number
  suffix?: string
  label: string
}

function Counter({ value, suffix = '' }: { value: number; suffix?: string }) {
  const [display, setDisplay] = useState(0)
  const ref = useRef<HTMLSpanElement>(null)
  const started = useRef(false)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (prefersReduced) {
      setDisplay(value)
      return
    }
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !started.current) {
          started.current = true
          const duration = 1000
          const start = performance.now()
          function tick(now: number) {
            const progress = Math.min((now - start) / duration, 1)
            setDisplay(Math.round(progress * value))
            if (progress < 1) requestAnimationFrame(tick)
          }
          requestAnimationFrame(tick)
        }
      },
      { threshold: 0.4 }
    )
    observer.observe(el)
    return () => observer.disconnect()
  }, [value])

  return (
    <span ref={ref} className="stat-value">
      {display}
      {suffix}
    </span>
  )
}

export function StatsSection({ stats }: { stats: Stat[] }) {
  return (
    <div className="stats-grid">
      {stats.map((stat, i) => (
        <div className="stat-card" key={i}>
          <Counter value={stat.value} suffix={stat.suffix} />
          <span className="stat-label">{stat.label}</span>
        </div>
      ))}
    </div>
  )
}
