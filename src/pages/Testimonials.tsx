import { useState } from 'react'
import { Container } from '../components/layout/Container'
import { Breadcrumbs } from '../components/common/Breadcrumbs'
import { Tabs } from '../components/common/Tabs'
import { StarRating } from '../components/common/StarRating'
import { TestimonialCard } from '../components/content/TestimonialCard'
import { StatsSection } from '../components/content/StatsSection'
import { CLINIC } from '../data/clinic'
import { getAllTestimonials } from '../data/testimonials'
import { Seo, breadcrumbSchema } from '../utils/seo'
import './testimonials.css'

export function Testimonials() {
  const [filter, setFilter] = useState('all')
  const all = getAllTestimonials()
  const filtered = filter === 'all' ? all : all.filter((t) => t.track === filter)

  return (
    <>
      <Seo
        title="Patient Reviews & Testimonials | Crown Dental Care Gurgaon"
        description={`${CLINIC.reviewCount} verified reviews from real patients. Read about dental implants, cosmetic dentistry, and aesthetic treatments.`}
        path="/patient-stories"
        jsonLd={breadcrumbSchema([{ label: 'Home', href: '/' }, { label: 'Patient Stories' }])}
      />
      <Container>
        <Breadcrumbs items={[{ label: 'Home', href: '/' }, { label: 'Patient Stories' }]} />
      </Container>

      <section className="section-tint page-header-lg">
        <Container className="text-center">
          <h1>What Our Patients Say</h1>
          <StarRating value={CLINIC.rating} count={CLINIC.reviewCount} showCount size={22} />
        </Container>
      </section>

      <section className="section">
        <Container>
          <StatsSection
            stats={[
              { value: CLINIC.reviewCount, label: 'Total Reviews' },
              { value: CLINIC.recommendPercent, suffix: '%', label: 'Would Recommend' },
              { value: 4, suffix: '.9', label: 'Average Rating' },
              { value: 5, suffix: '.0', label: 'Highest Rating' },
            ]}
          />
        </Container>
      </section>

      <section className="section section-tint">
        <Container>
          <Tabs
            value={filter}
            onValueChange={setFilter}
            tabs={[
              { id: 'all', label: 'All Reviews' },
              { id: 'dental', label: 'Dental' },
              { id: 'skin', label: 'Skin' },
              { id: 'laser', label: 'Laser' },
              { id: 'hair', label: 'Hair' },
            ]}
          />
          <div className="testimonial-list-grid">
            {filtered.map((t) => (
              <TestimonialCard testimonial={t} key={t.id} />
            ))}
          </div>
        </Container>
      </section>

      <section className="section">
        <Container className="text-center">
          <h2>Share Your Experience</h2>
          <p className="section-lead">Tell other patients about us — it helps them make informed decisions.</p>
          <div className="hero-actions" style={{ justifyContent: 'center' }}>
            <a className="btn btn-primary" href="https://www.practo.com" target="_blank" rel="noopener noreferrer">Write on Practo</a>
            <a className="btn btn-secondary" href="https://www.google.com" target="_blank" rel="noopener noreferrer">Write on Google</a>
          </div>
        </Container>
      </section>
    </>
  )
}
