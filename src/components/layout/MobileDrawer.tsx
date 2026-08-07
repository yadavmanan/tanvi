import { useEffect, useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { X, ChevronDown, Phone, MessageCircle, Calendar, MapPin, Clock } from 'lucide-react'
import { CLINIC, whatsappLink, isOpenNow } from '../../data/clinic'
import { TRACKS, getServicesByTrack } from '../../data/services'
import './mobile-drawer.css'

export function MobileDrawer({ open, onClose }: { open: boolean; onClose: () => void }) {
  const [openTrack, setOpenTrack] = useState<string | null>(null)
  const location = useLocation()

  useEffect(() => {
    onClose()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [location.pathname])

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [open])

  useEffect(() => {
    function onKey(e: KeyboardEvent) {
      if (e.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [onClose])

  if (!open) return null

  return (
    <div className="drawer-backdrop" onClick={onClose}>
      <aside
        className="drawer"
        onClick={(e) => e.stopPropagation()}
        role="dialog"
        aria-modal="true"
        aria-label="Site menu"
      >
        <div className="drawer-header">
          <span className="drawer-brand">Crown Dental</span>
          <button aria-label="Close menu" onClick={onClose}>
            <X size={24} aria-hidden="true" />
          </button>
        </div>

        <nav className="drawer-nav">
          {TRACKS.map((track) => (
            <div key={track.id} className="drawer-accordion">
              <button
                className="drawer-accordion-trigger"
                aria-expanded={openTrack === track.id}
                onClick={() => setOpenTrack((v) => (v === track.id ? null : track.id))}
              >
                {track.label}
                <ChevronDown size={18} aria-hidden="true" className={openTrack === track.id ? 'rotated' : ''} />
              </button>
              {openTrack === track.id && (
                <ul>
                  {getServicesByTrack(track.id).map((s) => (
                    <li key={s.id}>
                      <Link to={`/services/${s.category}/${s.slug}`}>{s.name}</Link>
                    </li>
                  ))}
                  <li>
                    <Link to={`/services/${track.id}`} className="drawer-view-all">
                      View all {track.label} &rarr;
                    </Link>
                  </li>
                </ul>
              )}
            </div>
          ))}
          <Link to="/about" className="drawer-link">About</Link>
          <Link to="/smile-gallery" className="drawer-link">Smile Gallery</Link>
          <Link to="/pricing" className="drawer-link">Pricing</Link>
          <Link to="/blog" className="drawer-link">Blog</Link>
          <Link to="/faq" className="drawer-link">FAQ</Link>
          <Link to="/contact" className="drawer-link">Contact</Link>
        </nav>

        <div className="drawer-info-card">
          <p><MapPin size={14} aria-hidden="true" /> {CLINIC.nap.address}</p>
          <p><Clock size={14} aria-hidden="true" /> {CLINIC.hours.days}, {CLINIC.hours.open}–{CLINIC.hours.close} &middot; {isOpenNow() ? <strong className="open-now">Open now</strong> : <strong>Closed</strong>}</p>
        </div>

        <div className="drawer-actions">
          <a href={CLINIC.phoneHref} className="drawer-action-btn drawer-call"><Phone size={18} aria-hidden="true" /> Call</a>
          <a href={whatsappLink('Hi, I would like more information.')} className="drawer-action-btn drawer-whatsapp" target="_blank" rel="noopener noreferrer"><MessageCircle size={18} aria-hidden="true" /> WhatsApp</a>
          <Link to="/book-appointment" className="drawer-action-btn drawer-book"><Calendar size={18} aria-hidden="true" /> Pick Slot</Link>
        </div>
      </aside>
    </div>
  )
}
