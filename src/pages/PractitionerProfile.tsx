import { BookOpenCheck, Clock3, ShieldCheck, Sparkles } from 'lucide-react'
import { Container } from '../components/layout/Container'
import { Breadcrumbs } from '../components/common/Breadcrumbs'
import { Card } from '../components/common/Card'
import { StarRating } from '../components/common/StarRating'
import { TestimonialCard } from '../components/content/TestimonialCard'
import { CTASection } from '../components/content/CTASection'
import { TrackIcon } from '../components/icons/TrackIcon'
import { CLINIC } from '../data/clinic'
import { getAllTestimonials } from '../data/testimonials'
import { Seo, breadcrumbSchema } from '../utils/seo'
import clinicImg from '../assets/images/clinic/clinic-1.jpg'
import './about.css'

const QUALIFICATIONS = [
  { degree: 'MDS – Prosthodontics & Crown Bridge', institution: 'Dental College affiliated to a recognised Indian university' },
  { degree: 'BDS', institution: 'Dental College affiliated to a recognised Indian university' },
  { degree: 'Implantology Certification', institution: 'Advanced training in dental implant placement' },
  { degree: 'Aesthetic Medicine & Cosmetology', institution: 'Advanced certification in aesthetic procedures' },
]

const EXPERTISE = [
  { track: 'dental' as const, title: 'Dental Implants & Prosthodontics', desc: 'Advanced surgical placement and restorative techniques.' },
  { track: 'dental' as const, title: 'Cosmetic Dentistry', desc: 'Smile makeovers, veneers, whitening, and aesthetic rehabilitation.' },
  { track: 'skin' as const, title: 'Aesthetic Procedures', desc: 'Botox, fillers, laser skin treatments, and hair removal.' },
  { track: 'dental' as const, title: 'Advanced Diagnostics', desc: '3D imaging, intraoral scanning, digital treatment planning.' },
]

const CONSULT_STYLE = [
  { icon: BookOpenCheck, title: 'Explains the why', desc: 'Diagnosis, risks, alternatives, and maintenance are discussed before treatment starts.' },
  { icon: ShieldCheck, title: 'Protects healthy structure', desc: 'Aesthetic plans are balanced against enamel, gum health, bite, and long-term comfort.' },
  { icon: Clock3, title: 'Plans the visit count', desc: 'You know whether the concern is likely one sitting, multiple visits, or a phased plan.' },
  { icon: Sparkles, title: 'Keeps results natural', desc: 'Smile and skin outcomes are designed to look refined, not overdone.' },
]

export function PractitionerProfile() {
  const testimonials = getAllTestimonials().slice(0, 3)

  return (
    <>
      <Seo
        title="Dr. Tanvi Yadav | MDS Prosthodontist & Cosmetologist | Gurgaon"
        description={`Dr. Tanvi Yadav is an MDS Prosthodontist and Cosmetologist with ${CLINIC.experienceYears}+ years of experience in dental implants, cosmetic dentistry, and aesthetic treatments.`}
        path="/about/dr-tanvi-yadav"
        jsonLd={[
          breadcrumbSchema([{ label: 'Home', href: '/' }, { label: 'About', href: '/about' }, { label: 'Dr. Tanvi Yadav' }]),
          {
            '@context': 'https://schema.org',
            '@type': 'Person',
            name: 'Dr. Tanvi Yadav',
            jobTitle: 'Prosthodontist & Cosmetologist',
            worksFor: { '@type': 'Organization', name: CLINIC.name },
            knowsAbout: ['Dental Implants', 'Prosthodontics', 'Cosmetic Dentistry', 'Aesthetic Medicine'],
            description: `${CLINIC.experienceYears}+ years of experience in dental and aesthetic care.`,
            url: `${CLINIC.website}/about/dr-tanvi-yadav`,
          },
        ]}
      />
      <Container>
        <Breadcrumbs items={[{ label: 'Home', href: '/' }, { label: 'About', href: '/about' }, { label: 'Dr. Tanvi Yadav' }]} />
      </Container>

      <section className="section-tint page-header-lg">
        <Container className="two-col">
          <div>
            <span className="section-kicker">Personally led care</span>
            <h1>Dr. Tanvi Yadav, MDS</h1>
            <p className="practitioner-credentials">Prosthodontist &amp; Cosmetologist</p>
            <p className="practitioner-role">Founder, Crown Dental &amp; Aesthetic Studio</p>
            <StatsInline />
          </div>
          <img src={clinicImg} alt="Dr. Tanvi Yadav, MDS Prosthodontist and Cosmetologist" className="rounded-img" width={480} height={480} style={{ aspectRatio: '4 / 4' }} />
        </Container>
      </section>

      <section className="section">
        <Container>
          <div className="doctor-consult-grid">
            {CONSULT_STYLE.map((item) => (
              <Card hoverable={false} key={item.title} className="doctor-consult-card">
                <item.icon size={22} aria-hidden="true" />
                <h2>{item.title}</h2>
                <p>{item.desc}</p>
              </Card>
            ))}
          </div>
        </Container>
      </section>

      <section className="section section-tint">
        <Container width="narrow">
          <h2>Qualifications</h2>
          <ul className="quals-list">
            {QUALIFICATIONS.map((q) => (
              <li key={q.degree}>
                <strong>{q.degree}</strong>
                <span>{q.institution}</span>
              </li>
            ))}
          </ul>
        </Container>
      </section>

      <section className="section">
        <Container>
          <h2 className="text-center">Areas of Expertise</h2>
          <div className="expertise-grid">
            {EXPERTISE.map((e) => (
              <div key={e.title} data-track={e.track} className="expertise-item">
                <TrackIcon track={e.track} size={28} className="track-card-icon" />
                <h3>{e.title}</h3>
                <p>{e.desc}</p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      <section className="section">
        <Container width="narrow">
          <h2>Approach to Patient Care</h2>
          <p>
            Dr. Tanvi believes every patient deserves time, explanation, and a treatment plan that respects their
            concerns and budget. She personally consults with every patient, listens to their goals, and crafts a
            roadmap that may span one visit or several, depending on the clinical picture. Her treatment philosophy
            is simple: do it right, do it once, and keep the patient comfortable every step of the way.
          </p>
        </Container>
      </section>

      {testimonials.length > 0 && (
        <section className="section section-tint">
          <Container>
            <h2 className="text-center">What Patients Say About Dr. Tanvi</h2>
            <div className="testimonial-grid">
              {testimonials.map((t) => (
                <TestimonialCard testimonial={t} key={t.id} />
              ))}
            </div>
          </Container>
        </section>
      )}

      <CTASection heading="Choose Your Consultation Time with Dr. Tanvi" subtext="Choose a preferred time and continue to WhatsApp with your appointment request already written." bookingLabel="Pick a Consultation Time" />
    </>
  )
}

function StatsInline() {
  return (
    <div style={{ display: 'flex', flexWrap: 'wrap', gap: 'var(--sp-5)', margin: 'var(--sp-5) 0' }}>
      <StarRating value={CLINIC.rating} count={CLINIC.reviewCount} showCount />
    </div>
  )
}
