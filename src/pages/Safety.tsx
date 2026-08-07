import { CheckCircle2 } from 'lucide-react'
import { Container } from '../components/layout/Container'
import { Breadcrumbs } from '../components/common/Breadcrumbs'
import { CTASection } from '../components/content/CTASection'
import { Seo, breadcrumbSchema } from '../utils/seo'
import './about.css'

const PROTOCOL = [
  'Every instrument is hand-cleaned immediately after use',
  'Ultrasonic cleaning removes biofilm before sterilisation',
  'Instruments are wrapped individually for sterile storage',
  'Steam sterilisation in a Class B autoclave (134°C, 18 minutes) — the highest available standard',
  'Sterilised instruments are stored in sealed, single-use pouches until your appointment',
  'Single-use items (gloves, masks, bibs, needles) are discarded after every patient',
  'Treatment surfaces are disinfected between every patient',
]

export function Safety() {
  return (
    <>
      <Seo
        title="Safety & Sterilisation Standards | Crown Dental Care Gurgaon"
        description="Learn about our sterilisation protocol, hygiene standards, and commitment to patient safety at every visit."
        path="/about/safety-and-sterilisation"
        jsonLd={breadcrumbSchema([{ label: 'Home', href: '/' }, { label: 'About', href: '/about' }, { label: 'Safety & Sterilisation' }])}
      />
      <Container>
        <Breadcrumbs items={[{ label: 'Home', href: '/' }, { label: 'About', href: '/about' }, { label: 'Safety & Sterilisation' }]} />
      </Container>

      <section className="section-tint page-header-lg">
        <Container className="text-center">
          <h1>Safety &amp; Sterilisation Standards</h1>
          <p className="section-lead">Your safety is not a marketing line here — it is a documented protocol we follow for every single patient.</p>
        </Container>
      </section>

      <section className="section">
        <Container width="narrow">
          <h2>Our Sterilisation Process</h2>
          <ul className="checklist">
            {PROTOCOL.map((item) => (
              <li key={item}>
                <CheckCircle2 size={20} aria-hidden="true" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
          <p style={{ marginTop: 'var(--sp-6)' }}>
            We follow WHO and Indian Dental Association (IDA) sterilisation guidelines at every step, so you can
            feel confident that your safety is never compromised.
          </p>
        </Container>
      </section>

      <CTASection heading="Questions About Our Safety Standards?" subtext="We're happy to explain our protocols in detail — call or visit us anytime." />
    </>
  )
}
