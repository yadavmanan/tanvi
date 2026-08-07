import { useState } from 'react'
import { ShieldCheck, X } from 'lucide-react'
import { Container } from '../components/layout/Container'
import { Breadcrumbs } from '../components/common/Breadcrumbs'
import { CTASection } from '../components/content/CTASection'
import { BeforeAfterSlider } from '../components/content/BeforeAfterSlider'
import { Seo, breadcrumbSchema } from '../utils/seo'
import clinicImg1 from '../assets/images/clinic/clinic-1.jpg'
import clinicImg2 from '../assets/images/clinic/clinic-2.jpg'
import clinicImg3 from '../assets/images/clinic/clinic-3.jpg'
import clinicImg4 from '../assets/images/clinic/clinic-4.jpg'
import clinicImg5 from '../assets/images/clinic/clinic-5.jpg'
import clinicImg6 from '../assets/images/clinic/clinic-6.jpg'
import './gallery.css'

const GALLERY_IMAGES = [
  {
    id: 'smile-design',
    category: 'dental',
    beforeSrc: clinicImg1,
    afterSrc: clinicImg2,
    beforeAlt: 'Patient smile before cosmetic dentistry planning at Crown Dental and Aesthetic Studio',
    afterAlt: 'Patient smile after cosmetic dentistry planning at Crown Dental and Aesthetic Studio',
    treatment: 'Smile Design',
    caption: 'Planned restorations with a doctor-led consultation pathway.',
    consentNote: 'Shared with patient consent',
    sessions: '2-3 visits',
    doctorNote: 'The treatment plan starts with facial proportions, bite, and comfort before shade selection.',
  },
  {
    id: 'laser-skin',
    category: 'laser',
    beforeSrc: clinicImg3,
    afterSrc: clinicImg4,
    beforeAlt: 'Skin treatment area before laser treatment at Crown Dental and Aesthetic Studio',
    afterAlt: 'Skin treatment area after laser treatment at Crown Dental and Aesthetic Studio',
    treatment: 'Laser Skin Treatment',
    caption: 'Measured sessions with clear aftercare guidance.',
    consentNote: 'Shared with patient consent',
    sessions: '2-4 sessions',
    doctorNote: 'Laser plans are adjusted by skin type, sensitivity, and downtime tolerance.',
  },
  {
    id: 'clinical-care',
    category: 'skin',
    beforeSrc: clinicImg5,
    afterSrc: clinicImg6,
    beforeAlt: 'Patient consultation before aesthetic treatment planning',
    afterAlt: 'Patient examination after treatment planning at Crown Dental and Aesthetic Studio',
    treatment: 'Skin Consultation',
    caption: 'A calm consultation-first route for aesthetic care.',
    consentNote: 'Shared with patient consent',
    sessions: 'Consultation-led',
    doctorNote: 'The goal is a realistic plan, not an overpromised result.',
  },
]

const FILTERS = [
  { id: 'all', label: 'All' },
  { id: 'dental', label: 'Dental' },
  { id: 'skin', label: 'Skin' },
  { id: 'laser', label: 'Laser' },
  { id: 'hair', label: 'Hair' },
]

const GALLERY_PROMISES = [
  'Before/after pairs only with consent',
  'Doctor note for every showcased case',
  'Results explained with realistic variation',
]

export function Gallery() {
  const [activeFilter, setActiveFilter] = useState('all')
  const [activeEntryId, setActiveEntryId] = useState<string | null>(null)
  const visibleEntries = activeFilter === 'all' ? GALLERY_IMAGES : GALLERY_IMAGES.filter((entry) => entry.category === activeFilter)
  const activeEntry = GALLERY_IMAGES.find((entry) => entry.id === activeEntryId)

  return (
    <>
      <Seo
        title="Real Results | Smile Gallery | Crown Dental Care Gurgaon"
        description="See real moments from Dr. Tanvi's patients — implants, cosmetic dentistry, skin treatments, and smile makeovers."
        path="/smile-gallery"
        jsonLd={breadcrumbSchema([{ label: 'Home', href: '/' }, { label: 'Smile Gallery' }])}
      />
      <Container>
        <Breadcrumbs items={[{ label: 'Home', href: '/' }, { label: 'Smile Gallery' }]} />
      </Container>

      <section className="section-tint page-header-lg">
        <Container className="text-center">
          <h1>Our Work Speaks for Itself</h1>
          <p className="section-lead">Real moments from real patients at Crown Dental &amp; Aesthetic Studio.</p>
          <div className="gallery-promise-grid" aria-label="Gallery trust details">
            {GALLERY_PROMISES.map((promise) => (
              <span key={promise}><ShieldCheck size={15} aria-hidden="true" /> {promise}</span>
            ))}
          </div>
        </Container>
      </section>

      <section className="section">
        <Container>
          <div className="consent-banner">
            <ShieldCheck size={18} aria-hidden="true" /> These are images from our patients who consented to share their experience. Individual results vary.
            For a personalised assessment of what to expect for your treatment, pick a consultation time with Dr. Tanvi and confirm it over WhatsApp.
          </div>

          <div className="gallery-filters" aria-label="Filter gallery by treatment type">
            {FILTERS.map((filter) => (
              <button
                key={filter.id}
                type="button"
                className={activeFilter === filter.id ? 'active' : ''}
                onClick={() => setActiveFilter(filter.id)}
              >
                {filter.label}
              </button>
            ))}
          </div>

          <div className="results-grid">
            {visibleEntries.map((entry) => (
              <button key={entry.id} type="button" className="result-card" onClick={() => setActiveEntryId(entry.id)}>
                <BeforeAfterSlider {...entry} />
                <span className="result-card-meta">{entry.sessions} · Open case note</span>
              </button>
            ))}
          </div>
        </Container>
      </section>

      {activeEntry && (
        <div className="gallery-lightbox" role="dialog" aria-modal="true" aria-label={`${activeEntry.treatment} case detail`}>
          <button type="button" className="gallery-lightbox-close" onClick={() => setActiveEntryId(null)} aria-label="Close case detail">
            <X size={22} aria-hidden="true" />
          </button>
          <div className="gallery-lightbox-panel">
            <BeforeAfterSlider {...activeEntry} />
            <div className="gallery-case-note">
              <span>{activeEntry.sessions}</span>
              <h2>{activeEntry.treatment}</h2>
              <p>{activeEntry.doctorNote}</p>
              <p className="gallery-disclaimer">Individual results may vary. Final treatment plans depend on a clinical consultation.</p>
            </div>
          </div>
        </div>
      )}

      <CTASection heading="Want Results Like These?" subtext="Pick a consultation time to discuss what's possible for your smile or skin, then confirm it over WhatsApp." bookingLabel="Pick a Consultation Time" />
    </>
  )
}
