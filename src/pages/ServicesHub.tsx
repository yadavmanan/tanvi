import { Link } from 'react-router-dom'
import { CalendarClock, FileText, MessageCircle, ShieldCheck } from 'lucide-react'
import { Container } from '../components/layout/Container'
import { Card } from '../components/common/Card'
import { Breadcrumbs } from '../components/common/Breadcrumbs'
import { TrackIcon } from '../components/icons/TrackIcon'
import { CTASection } from '../components/content/CTASection'
import { TRACKS, SERVICES } from '../data/services'
import { Seo, breadcrumbSchema } from '../utils/seo'
import './services.css'

const STARTING_POINTS = [
  { icon: ShieldCheck, title: 'I have pain or swelling', desc: 'Start with dental diagnosis so infection, fracture, or gum problems are ruled out quickly.', to: '/services/dental' },
  { icon: FileText, title: 'I want a better smile', desc: 'Compare whitening, veneers, aligners, crowns, and full smile makeover options in one plan.', to: '/services/dental/smile-makeover' },
  { icon: CalendarClock, title: 'I am planning a treatment budget', desc: 'Use the price guide first, then confirm a written estimate after examination.', to: '/pricing' },
  { icon: MessageCircle, title: 'I am not sure where to begin', desc: 'Pick a consultation slot and send your concern on WhatsApp with the intake form.', to: '/book-appointment' },
]

export function ServicesHub() {
  return (
    <>
      <Seo
        title="Dental & Aesthetic Services | Crown Dental Care Gurgaon"
        description="Full range of dental, skin, laser, and hair treatments. Expert care by Dr. Tanvi. Implants, cosmetic dentistry, aesthetic treatments."
        path="/services"
        jsonLd={breadcrumbSchema([{ label: 'Home', href: '/' }, { label: 'Services' }])}
      />
      <Container>
        <Breadcrumbs items={[{ label: 'Home', href: '/' }, { label: 'Services' }]} />
      </Container>

      <section className="section-tint page-header-lg">
        <Container className="text-center">
          <span className="section-kicker">Treatment directory</span>
          <h1>Find the Right Starting Point</h1>
          <p className="section-lead">Browse by concern, compare the tracks, then choose a consultation time that opens directly into WhatsApp for confirmation.</p>
        </Container>
      </section>

      <section className="section services-start-section">
        <Container>
          <div className="services-start-grid">
            {STARTING_POINTS.map((item) => (
              <Card href={item.to} key={item.title} className="services-start-card">
                <item.icon size={22} aria-hidden="true" />
                <h2>{item.title}</h2>
                <p>{item.desc}</p>
                <span className="track-card-cta">Continue &rarr;</span>
              </Card>
            ))}
          </div>
        </Container>
      </section>

      <section className="section section-tint">
        <Container>
          <div className="service-page-heading">
            <span className="section-kicker">Four focused tracks</span>
            <h2>One doctor-led standard across every treatment.</h2>
          </div>
          <div className="track-grid">
            {TRACKS.map((track) => (
              <Card href={`/services/${track.id}`} key={track.id}>
                <div data-track={track.id}>
                  <TrackIcon track={track.id} size={36} className="track-card-icon" />
                  <h3>{track.label}</h3>
                  <p>{track.description}</p>
                </div>
              </Card>
            ))}
          </div>
        </Container>
      </section>

      <section className="section">
        <Container>
          <h2>Browse by Treatment</h2>
          <div className="service-index-grid">
            {TRACKS.map((track) => (
              <div key={track.id}>
                <h3 data-track={track.id} className="service-index-heading">{track.label}</h3>
                <ul>
                  {SERVICES.filter((s) => s.category === track.id).map((s) => (
                    <li key={s.id}>
                      <Link to={`/services/${s.category}/${s.slug}`}>{s.name}</Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </Container>
      </section>

      <CTASection heading="Not sure where to start?" subtext="Pick a preferred time, send the WhatsApp request, and Dr. Tanvi's team will guide you to the right consultation type." bookingLabel="Pick a Consultation Time" />
    </>
  )
}
