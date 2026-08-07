import { Phone, Calendar } from 'lucide-react'
import { Container } from '../layout/Container'
import { LinkButton, NavButton } from '../common/Button'
import { CLINIC } from '../../data/clinic'
import './cta-section.css'

interface CTASectionProps {
  heading: string
  subtext?: string
  bookingTo?: string
  bookingLabel?: string
}

export function CTASection({ heading, subtext, bookingTo = '/book-appointment', bookingLabel = 'Pick a Time' }: CTASectionProps) {
  return (
    <section className="cta-section">
      <Container width="narrow" className="text-center">
        <h2>{heading}</h2>
        {subtext && <p className="cta-subtext">{subtext}</p>}
        <div className="cta-buttons">
          <NavButton to={bookingTo} variant="primary" size="lg" leftIcon={<Calendar size={18} aria-hidden="true" />}>
            {bookingLabel}
          </NavButton>
          <LinkButton href={CLINIC.phoneHref} variant="secondary" size="lg" leftIcon={<Phone size={18} aria-hidden="true" />}>
            Call {CLINIC.phone}
          </LinkButton>
        </div>
      </Container>
    </section>
  )
}
