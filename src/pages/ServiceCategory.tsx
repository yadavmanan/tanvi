import { useParams, Navigate } from 'react-router-dom'
import { Clock, Microscope, ShieldCheck, Wallet } from 'lucide-react'
import { Container } from '../components/layout/Container'
import { Card } from '../components/common/Card'
import { Breadcrumbs } from '../components/common/Breadcrumbs'
import { TrackIcon } from '../components/icons/TrackIcon'
import { FAQSection } from '../components/content/FAQSection'
import { CTASection } from '../components/content/CTASection'
import { TRACKS, getServicesByTrack, OTHER_SERVICES, type Track } from '../data/services'
import { getFaqsByCategory } from '../data/faq'
import { formatCostRange } from '../utils/format'
import { Seo, breadcrumbSchema } from '../utils/seo'
import './services.css'

const CATEGORY_COPY: Record<Track, { title: string; description: string; faqCategory: 'dental' | 'aesthetic' }> = {
  dental: {
    title: 'Dental Services',
    description: 'Comprehensive oral health care, from preventive checkups to advanced cosmetic transformations.',
    faqCategory: 'dental',
  },
  skin: {
    title: 'Skin Services',
    description: 'Advanced, dermatologist-informed treatments for a radiant, healthy complexion.',
    faqCategory: 'aesthetic',
  },
  laser: {
    title: 'Laser Services',
    description: 'Precise, modern laser technology for hair reduction and skin resurfacing.',
    faqCategory: 'aesthetic',
  },
  hair: {
    title: 'Hair Services',
    description: 'Restorative treatments for hair fall, thinning, and scalp health.',
    faqCategory: 'aesthetic',
  },
}

const PROOF_POINTS = [
  { icon: Microscope, title: 'Doctor-led diagnosis', desc: 'Every case starts with an examination, imaging, and a clear explanation.' },
  { icon: ShieldCheck, title: 'Sterile treatment rooms', desc: 'Instrument handling and chairside protocols are built for medical-grade hygiene.' },
  { icon: Clock, title: 'Time-aware visits', desc: 'Treatment steps, visit count, and recovery windows are discussed upfront.' },
  { icon: Wallet, title: 'Written cost range', desc: 'You leave with the expected range before committing to treatment.' },
]

export function ServiceCategory() {
  const { category } = useParams<{ category: string }>()
  const track = TRACKS.find((t) => t.id === category)

  if (!track) return <Navigate to="/services" replace />

  const copy = CATEGORY_COPY[track.id]
  const services = getServicesByTrack(track.id)
  const otherServices = OTHER_SERVICES[track.id]
  const faqs = getFaqsByCategory(copy.faqCategory).slice(0, 6)

  return (
    <div data-track={track.id}>
      <Seo
        title={`${copy.title} in Gurgaon | Crown Dental & Aesthetic Studio`}
        description={`${copy.description} Pick a consultation time with Dr. Tanvi and confirm on WhatsApp.`}
        path={`/services/${track.id}`}
        jsonLd={breadcrumbSchema([{ label: 'Home', href: '/' }, { label: 'Services', href: '/services' }, { label: copy.title }])}
      />
      <Container>
        <Breadcrumbs items={[{ label: 'Home', href: '/' }, { label: 'Services', href: '/services' }, { label: copy.title }]} />
      </Container>

      <section className="category-hero">
        <Container className="text-center">
          <TrackIcon track={track.id} size={48} className="category-hero-icon" />
          <h1>{copy.title}</h1>
          <p className="section-lead">{copy.description}</p>
        </Container>
      </section>

      <section className="section">
        <Container>
          <h2 className="text-center">Why Choose Crown Dental for {track.label}?</h2>
          <div className="reasons-grid">
            {PROOF_POINTS.map((point) => (
              <div key={point.title} className="reason-card">
                <point.icon size={20} aria-hidden="true" />
                <strong>{point.title}</strong>
                <span>{point.desc}</span>
              </div>
            ))}
          </div>
        </Container>
      </section>

      <section className="section section-tint">
        <Container>
          <h2>All {track.label} Treatments</h2>
          <div className="service-card-grid">
            {services.map((s) => (
              <Card href={`/services/${s.category}/${s.slug}`} key={s.id}>
                <TrackIcon track={s.category} size={32} className="track-card-icon" />
                <h3>{s.name}</h3>
                <p className="service-card-desc">{s.shortDesc}</p>
                <p className="service-card-cost">{formatCostRange(s.costMin, s.costMax)}</p>
                <span className="track-card-cta">Learn More &rarr;</span>
              </Card>
            ))}
          </div>

          {otherServices.length > 0 && (
            <div className="other-services">
              <h3>Other {track.label} Services</h3>
              <ul className="other-services-list">
                {otherServices.map((name) => (
                  <li key={name}>{name}</li>
                ))}
              </ul>
            </div>
          )}
        </Container>
      </section>

      <FAQSection heading={`Common ${track.label} Questions`} faqs={faqs.map((f) => ({ question: f.question, answer: f.answer }))} />

      <CTASection heading={`Ready for ${track.label} Care?`} subtext="Pick a preferred time and continue to WhatsApp so the clinic can confirm your nearest available slot." bookingLabel="Pick a Consultation Time" />
    </div>
  )
}
