import { Link } from 'react-router-dom'
import { BadgeIndianRupee, CalendarClock, ClipboardCheck, WalletCards } from 'lucide-react'
import { Container } from '../components/layout/Container'
import { Breadcrumbs } from '../components/common/Breadcrumbs'
import { CTASection } from '../components/content/CTASection'
import { TRACKS, getServicesByTrack } from '../data/services'
import { formatCostRange } from '../utils/format'
import { CLINIC } from '../data/clinic'
import { Seo, breadcrumbSchema } from '../utils/seo'
import './pricing.css'

const PRICE_PROMISE = [
  { icon: ClipboardCheck, title: 'Exam before quote', desc: 'The final cost is confirmed only after Dr. Tanvi checks the tooth, skin, scan, or treatment area.' },
  { icon: BadgeIndianRupee, title: 'Ranges, not bait prices', desc: 'Each range accounts for material choice, complexity, number of sittings, and clinical risk.' },
  { icon: WalletCards, title: 'Plan expensive care', desc: 'Implants, aligners, veneers, and multi-session aesthetic plans can be discussed with phased payments.' },
  { icon: CalendarClock, title: 'Fast WhatsApp follow-up', desc: 'Choose a time, send the request, and the front desk can confirm the closest consultation slot.' },
]

export function Pricing() {
  return (
    <>
      <Seo
        title="Treatment Cost Guide | Crown Dental Care Gurgaon"
        description="Transparent indicative pricing for dental implants, root canal, veneers, laser hair removal, and more treatments in Gurgaon."
        path="/pricing"
        jsonLd={breadcrumbSchema([{ label: 'Home', href: '/' }, { label: 'Pricing' }])}
      />
      <Container>
        <Breadcrumbs items={[{ label: 'Home', href: '/' }, { label: 'Pricing' }]} />
      </Container>

      <section className="section-tint page-header">
        <Container className="text-center">
          <span className="section-kicker">Transparent planning</span>
          <h1>Treatment Cost Guide</h1>
          <p className="section-lead">
            Indicative pricing to help you plan. Final cost depends on your specific case and is confirmed after a
            ₹{CLINIC.consultationFee} consultation.
          </p>
        </Container>
      </section>

      <section className="section">
        <Container>
          <div className="pricing-promise-grid">
            {PRICE_PROMISE.map((item) => (
              <article className="pricing-promise-card" key={item.title}>
                <item.icon size={22} aria-hidden="true" />
                <h2>{item.title}</h2>
                <p>{item.desc}</p>
              </article>
            ))}
          </div>
          <div className="pricing-note-card">
            <strong>How to read these prices</strong>
            <span>Ranges vary by material, complexity, and the number of sittings. Dr. Tanvi confirms the final quote after examination and explains options before treatment starts.</span>
          </div>
          {TRACKS.map((track) => (
            <div key={track.id} className="pricing-section" data-track={track.id}>
              <h2>{track.label}</h2>
              <div className="pricing-list">
                {getServicesByTrack(track.id).map((s) => (
                  <div className="pricing-row" key={s.id}>
                    <Link to={`/services/${s.category}/${s.slug}`}>{s.name}</Link>
                    <span>{formatCostRange(s.costMin, s.costMax)}</span>
                  </div>
                ))}
              </div>
            </div>
          ))}
          <p className="pricing-disclaimer">
            * All prices are indicative ranges based on typical cases and may vary depending on complexity, materials,
            and individual assessment. We offer flexible payment plans for higher-value treatments.
          </p>
        </Container>
      </section>

      <CTASection heading="Get an Exact Quote" subtext="Pick a consultation time and send the request on WhatsApp. The clinic will confirm the nearest available slot." bookingLabel="Pick a Quote Consultation" />
    </>
  )
}
