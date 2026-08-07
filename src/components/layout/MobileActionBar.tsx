import { Calendar } from 'lucide-react'
import { Link } from 'react-router-dom'
import './mobile-action-bar.css'

export function MobileActionBar() {
  return (
    <div className="mobile-action-bar">
      <Link to="/book-appointment" className="mab-cta">
        <Calendar size={18} aria-hidden="true" />
        <span>Pick Appointment</span>
      </Link>
    </div>
  )
}
