import { useParams, Navigate } from 'react-router-dom'
import { Calendar, Clock3, Phone, CheckCircle2, Sparkles } from 'lucide-react'
import { Container } from '../components/layout/Container'
import { Breadcrumbs } from '../components/common/Breadcrumbs'
import { Card } from '../components/common/Card'
import { StarRating } from '../components/common/StarRating'
import { Accordion } from '../components/common/Accordion'
import { NavButton, LinkButton } from '../components/common/Button'
import { TestimonialCard } from '../components/content/TestimonialCard'
import { CTASection } from '../components/content/CTASection'
import { TRACKS, getServiceBySlug, getRelatedServices } from '../data/services'
import { getTestimonialsByService } from '../data/testimonials'
import { getFaqsForService } from '../data/faq'
import { formatCostRange } from '../utils/format'
import { CLINIC } from '../data/clinic'
import { Seo, breadcrumbSchema, medicalProcedureSchema, faqSchema } from '../utils/seo'
import './services.css'

export function ServiceDetail() {
  const { category, slug } = useParams<{ category: string; slug: string }>()
  const service = category && slug ? getServiceBySlug(category, slug) : undefined

  if (!service) return <Navigate to="/services" replace />

  const track = TRACKS.find((t) => t.id === service.category)!
  const related = getRelatedServices(service)
  const testimonials = getTestimonialsByService(service.id)
  const generalFaqs = getFaqsForService(service.slug)
  const allFaqs = [...service.faqs, ...generalFaqs.map((f) => ({ q: f.question, a: f.answer }))]
  const bookingTo = `/book-appointment?service=${service.id}`
  const suitabilityPoints = service.whyItMatters.slice(0, 3)
  const firstStep = service.whatToExpect[0]
  const lastStep = service.whatToExpect[service.whatToExpect.length - 1]
  const costLabel = service.costNotes?.toLowerCase().includes('per session') ? 'Per-session estimate' : 'Estimated range'
  const courseLabel = service.category === 'laser' || service.category === 'skin' || service.category === 'hair' ? 'Typical course' : 'Treatment outline'

  const jsonLd = [
    breadcrumbSchema([
      { label: 'Home', href: '/' },
      { label: 'Services', href: '/services' },
      { label: track.label, href: `/services/${track.id}` },
      { label: service.name },
    ]),
    medicalProcedureSchema(service.name, service.whatIsIt),
    faqSchema(allFaqs.map((f) => ({ question: f.q, answer: f.a }))),
  ]

  return (
    <div data-track={service.category}>
      <Seo
        title={`${service.name} in Gurgaon | Expert Treatment by Dr. Tanvi`}
        description={service.shortDesc}
        path={`/services/${service.category}/${service.slug}`}
        jsonLd={jsonLd}
      />
      <Container>
        <Breadcrumbs
          items={[
            { label: 'Home', href: '/' },
            { label: 'Services', href: '/services' },
            { label: track.label, href: `/services/${track.id}` },
            { label: service.name },
          ]}
        />
      </Container>

      {/* Hero */}
      <section className="service-hero">
        <Container className="service-hero-grid">
          <div className="service-hero-copy">
            <span className="service-page-kicker">{track.label} treatment</span>
            <h1>{service.name}</h1>
            <p className="service-hero-desc">{service.shortDesc}</p>
            {testimonials.length > 0 && (
              <StarRating value={5} count={testimonials.length} showCount />
            )}
            <div className="hero-actions">
              <NavButton to={bookingTo} leftIcon={<Calendar size={18} aria-hidden="true" />}>Pick a Time</NavButton>
              <LinkButton href={CLINIC.phoneHref} variant="secondary" leftIcon={<Phone size={18} aria-hidden="true" />}>Call {CLINIC.phone}</LinkButton>
            </div>
          </div>
          <aside className="service-fact-panel" aria-label={`${service.name} quick facts`}>
            <span className="service-fact-title">At a glance</span>
            <dl>
              <div>
                <dt>{costLabel}</dt>
                <dd>{formatCostRange(service.costMin, service.costMax)}</dd>
              </div>
              <div>
                <dt>First visit</dt>
                <dd>{firstStep.title} · {firstStep.duration}</dd>
              </div>
              <div>
                <dt>{courseLabel}</dt>
                <dd>{service.whatToExpect.length} clear steps</dd>
              </div>
            </dl>
            <p>Final plan and pricing are confirmed only after assessment.</p>
          </aside>
        </Container>
      </section>

      <section className="service-intake-section">
        <Container className="service-compact-grid">
          <article className="service-compact-card service-compact-card-primary">
            <span className="section-kicker">Best for</span>
            <h2>Good fit when</h2>
            <ul className="service-intake-list">
              {suitabilityPoints.map((point) => (
                <li key={point}><CheckCircle2 size={18} aria-hidden="true" /><span>{point}</span></li>
              ))}
            </ul>
          </article>
          <article className="service-compact-card">
            <Clock3 size={20} aria-hidden="true" />
            <h2>How it starts</h2>
            <p><strong>{firstStep.title}.</strong> {firstStep.description}</p>
          </article>
          <article className="service-compact-card">
            <Sparkles size={20} aria-hidden="true" />
            <h2>Expected course</h2>
            <p><strong>{lastStep.title}.</strong> {lastStep.description}</p>
          </article>
        </Container>
      </section>

      <section className="section service-overview-section">
        <Container className="service-overview-grid">
          <article className="service-text-panel">
            <span className="section-kicker">Overview</span>
            <h2>What it does</h2>
            <p>{service.whatIsIt}</p>
          </article>

          <article className="service-text-panel service-reasons-panel">
            <span className="section-kicker">Why patients choose it</span>
            <ul className="service-clean-list">
              {service.whyItMatters.map((point) => (
                <li key={point}>
                  <CheckCircle2 size={18} aria-hidden="true" />
                  <span>{point}</span>
                </li>
              ))}
            </ul>
          </article>
        </Container>
      </section>

      <section className="section section-tint service-plan-section">
        <Container>
          <div className="service-section-heading">
            <span className="section-kicker">Visit flow</span>
            <h2>What to expect</h2>
            <p>Each step is explained before treatment begins, including timing, comfort, and aftercare.</p>
          </div>
          <ol className="service-step-cards">
            {service.whatToExpect.map((step, i) => (
              <li key={step.title}>
                <span className="service-step-index">0{i + 1}</span>
                <h3>{step.title}</h3>
                <strong>{step.duration}</strong>
                <p>{step.description}</p>
              </li>
            ))}
          </ol>
        </Container>
      </section>

      <section className="section service-practical-section">
        <Container className="service-practical-grid">
          <article className="service-text-panel service-price-panel">
            <span className="section-kicker">Cost guide</span>
            <h2>{formatCostRange(service.costMin, service.costMax)}</h2>
            {service.costNotes && <p>{service.costNotes}</p>}
            <p>Final cost depends on clinical assessment, materials, treatment area, and number of sessions or visits.</p>
            <NavButton to={bookingTo} variant="secondary" size="sm">Confirm estimate</NavButton>
          </article>

          <article className="service-text-panel service-faq-panel">
            <span className="section-kicker">Questions</span>
            <h2>Common questions</h2>
            <Accordion items={allFaqs.map((f, i) => ({ id: `faq-${i}`, title: f.q, content: <p>{f.a}</p> }))} />
          </article>
        </Container>
      </section>

      {/* Testimonials */}
      {testimonials.length > 0 && (
        <section className="section">
          <Container>
            <h2 className="text-center">Patient Experiences</h2>
            <div className="testimonial-grid">
              {testimonials.map((t) => (
                <TestimonialCard testimonial={t} key={t.id} />
              ))}
            </div>
          </Container>
        </section>
      )}

      <CTASection
        heading={`Ready for ${service.name}?`}
        subtext="Choose a preferred day and time, then continue to WhatsApp so the clinic can confirm your nearest slot quickly."
        bookingTo={bookingTo}
        bookingLabel="Pick a Time"
      />

      {/* Related */}
      {related.length > 0 && (
        <section className="section">
          <Container>
            <h2 className="text-center">You Might Also Be Interested In</h2>
            <div className="service-card-grid">
              {related.map((r) => (
                <Card href={`/services/${r.category}/${r.slug}`} key={r.id}>
                  <h3>{r.name}</h3>
                  <p className="service-card-desc">{r.shortDesc}</p>
                  <span className="track-card-cta">Learn More &rarr;</span>
                </Card>
              ))}
            </div>
          </Container>
        </section>
      )}
    </div>
  )
}
