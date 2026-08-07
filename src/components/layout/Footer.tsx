import { Link } from 'react-router-dom'
import { ExternalLink, MapPin, MessageCircle, Phone } from 'lucide-react'
import { Container } from './Container'
import { CLINIC, whatsappLink } from '../../data/clinic'
import { SERVICES } from '../../data/services'
import './footer.css'

function InstagramGlyph() {
  return (
    <svg width="17" height="17" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <rect x="4" y="4" width="16" height="16" rx="5" stroke="currentColor" strokeWidth="1.7" />
      <circle cx="12" cy="12" r="3.4" stroke="currentColor" strokeWidth="1.7" />
      <circle cx="16.8" cy="7.2" r="1" fill="currentColor" />
    </svg>
  )
}

function LinkedInGlyph() {
  return (
    <svg width="17" height="17" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path d="M6.5 10v8" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" />
      <path d="M11 18v-4.5c0-2.2 1.3-3.7 3.2-3.7 1.8 0 3.3 1.2 3.3 3.7V18" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" />
      <circle cx="6.5" cy="6.8" r="1.2" fill="currentColor" />
    </svg>
  )
}

export function Footer() {
  const topServices = SERVICES.slice(0, 6)
  const exploreLinks = [
    { label: 'About Dr. Tanvi', to: '/about/dr-tanvi-yadav' },
    { label: 'Smile Gallery', to: '/smile-gallery' },
    { label: 'Pricing', to: '/pricing' },
    { label: 'Patient Stories', to: '/patient-stories' },
    { label: 'FAQ', to: '/faq' },
  ]

  return (
    <footer className="site-footer">
      <Container>
        <div className="footer-topline">
          <div>
            <span className="footer-brand">Crown Dental &amp; Aesthetic Studio</span>
            <p className="footer-tagline">Doctor-led dental, smile, skin, laser, and hair care in Sector 52, Gurugram.</p>
          </div>
          <div className="footer-actions" aria-label="Footer contact actions">
            <a href={CLINIC.phoneHref}><Phone size={15} aria-hidden="true" /> Call</a>
            <a href={whatsappLink('Hi Crown Dental, I would like to pick a consultation time.')} target="_blank" rel="noopener noreferrer"><MessageCircle size={15} aria-hidden="true" /> WhatsApp</a>
            <a href={CLINIC.mapsDirectionsUrl} target="_blank" rel="noopener noreferrer"><MapPin size={15} aria-hidden="true" /> Directions</a>
          </div>
        </div>

        <div className="footer-grid">

          <div className="footer-column">
            <h4>Treatments</h4>
            <ul>
              {topServices.map((s) => (
                <li key={s.id}>
                  <Link to={`/services/${s.category}/${s.slug}`}>{s.name}</Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="footer-column">
            <h4>Explore</h4>
            <ul>
              {exploreLinks.map((item) => (
                <li key={item.to}><Link to={item.to}>{item.label}</Link></li>
              ))}
            </ul>
          </div>

          <div className="footer-column">
            <h4>Visit</h4>
            <p>{CLINIC.nap.address}</p>
            <p>{CLINIC.hours.days}: {CLINIC.hours.open} - {CLINIC.hours.close}</p>
            <a href={CLINIC.mapsDirectionsUrl} className="footer-map-link" target="_blank" rel="noopener noreferrer">Get directions <ExternalLink size={13} aria-hidden="true" /></a>
          </div>

          <div className="footer-column footer-legal-column">
            <h4>Legal</h4>
            <ul>
              <li><Link to="/contact">Contact</Link></li>
              <li><Link to="/blog">Blog</Link></li>
              <li><Link to="/privacy-policy">Privacy Policy</Link></li>
              <li><Link to="/terms">Terms</Link></li>
            </ul>
          </div>
        </div>

        <div className="footer-bottom">
          <p>&copy; {new Date().getFullYear()} {CLINIC.name}. All rights reserved.</p>
          <div className="footer-social" aria-label="Social links">
            <a href={CLINIC.instagram} target="_blank" rel="noopener noreferrer" aria-label="Instagram"><InstagramGlyph /></a>
            <a href={CLINIC.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn"><LinkedInGlyph /></a>
            <a href={CLINIC.pinterest} target="_blank" rel="noopener noreferrer" aria-label="Pinterest"><span aria-hidden="true">P</span></a>
          </div>
          <p className="footer-disclaimer">
            Informational only, not medical advice. Individual results may vary.
          </p>
        </div>
      </Container>
    </footer>
  )
}
