import { useEffect, useState } from 'react'
import { X } from 'lucide-react'
import './promo-strip.css'

const PROMO_STORAGE_KEY = 'crown-promo-dismissed'

export function PromoStrip({ text, enabled }: { text: string; enabled: boolean }) {
  const [dismissed, setDismissed] = useState(false)

  useEffect(() => {
    setDismissed(window.sessionStorage.getItem(PROMO_STORAGE_KEY) === 'true')
  }, [])

  function dismiss() {
    window.sessionStorage.setItem(PROMO_STORAGE_KEY, 'true')
    setDismissed(true)
  }

  if (!enabled || dismissed) return null

  return (
    <div className="promo-strip" role="note">
      <div className="container promo-strip-inner">
        <span><strong>New patient offer</strong> {text}</span>
        <button aria-label="Dismiss offer" onClick={dismiss}>
          <X size={16} aria-hidden="true" />
        </button>
      </div>
    </div>
  )
}
