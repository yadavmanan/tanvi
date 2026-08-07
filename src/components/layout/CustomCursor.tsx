import { useEffect, useRef } from 'react'
import './custom-cursor.css'

export function CustomCursor() {
  const cursorRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const root = document.documentElement
    const body = document.body
    const cursor = cursorRef.current

    if (!cursor) {
      return
    }

    const media = window.matchMedia('(hover: hover) and (pointer: fine)')
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)')

    if (!media.matches || reducedMotion.matches) {
      return
    }

    let visible = false

    const updateCursor = (event: PointerEvent) => {
      cursor.style.setProperty('--cursor-x', `${event.clientX}px`)
      cursor.style.setProperty('--cursor-y', `${event.clientY}px`)
      visible = true
      cursor.style.setProperty('--cursor-opacity', visible ? '1' : '0')
    }

    const hideCursor = () => {
      visible = false
      cursor.style.setProperty('--cursor-opacity', '0')
    }

    body.classList.add('has-custom-cursor')
    root.classList.add('has-custom-cursor')
    cursor.style.setProperty('--cursor-x', `${window.innerWidth / 2}px`)
    cursor.style.setProperty('--cursor-y', `${window.innerHeight / 2}px`)
    cursor.style.setProperty('--cursor-opacity', '0')

    window.addEventListener('pointermove', updateCursor, { passive: true })
    window.addEventListener('pointerleave', hideCursor)
    window.addEventListener('blur', hideCursor)

    return () => {
      window.removeEventListener('pointermove', updateCursor)
      window.removeEventListener('pointerleave', hideCursor)
      window.removeEventListener('blur', hideCursor)
      body.classList.remove('has-custom-cursor')
      root.classList.remove('has-custom-cursor')
    }
  }, [])

  return (
    <div ref={cursorRef} className="custom-cursor" aria-hidden="true">
      <svg className="custom-cursor-icon" viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" focusable="false" aria-hidden="true">
        <path d="M8.5 4.5c1.1 0 2.2.6 3.5.6s2.4-.6 3.5-.6c2 0 3.5 1.6 3.5 3.6 0 1.1-.4 2.1-1 3-.7 1-1 2.1-1 3.3 0 2.7-1.2 5.1-3 5.1-1.1 0-1.6-1.1-2.2-3-.3-.9-.7-1.5-1.1-1.5s-.8.6-1.1 1.5c-.6 1.9-1.1 3-2.2 3-1.8 0-3-2.4-3-5.1 0-1.2-.3-2.3-1-3.3-.6-.9-1-1.9-1-3 0-2 1.5-3.6 3.5-3.6Z" />
      </svg>
    </div>
  )
}
