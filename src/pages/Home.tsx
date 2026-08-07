import { Phone, Calendar, ShieldCheck, Sparkles, Clock, Wallet, MessageCircle } from 'lucide-react'
import { Container } from '../components/layout/Container'
import { NavButton } from '../components/common/Button'
import { Card } from '../components/common/Card'
import { TrackIcon } from '../components/icons/TrackIcon'
import { StatsSection } from '../components/content/StatsSection'
import { TestimonialCard } from '../components/content/TestimonialCard'
import { FAQSection } from '../components/content/FAQSection'
import { CTASection } from '../components/content/CTASection'
import { CLINIC, whatsappLink } from '../data/clinic'
import { TRACKS, getServicesByTrack } from '../data/services'
import { getAllTestimonials } from '../data/testimonials'
import { getFaqsByCategory } from '../data/faq'
import { Seo, localBusinessSchema } from '../utils/seo'
import clinicImg1 from '../assets/images/clinic/clinic-3.jpg'
import clinicImg2 from '../assets/images/clinic/clinic-2.jpg'
import clinicImg3 from '../assets/images/clinic/clinic-4.jpg'
import galleryImg1 from '../assets/images/clinic/clinic-1.jpg'
import galleryImg2 from '../assets/images/clinic/clinic-4.jpg'
import galleryImg3 from '../assets/images/clinic/clinic-5.jpg'
import galleryImg4 from '../assets/images/clinic/clinic-6.jpg'
import './home.css'

const CONSULTATION_STEPS = [
  { icon: Phone, title: 'Tell us what changed', desc: 'Pain, chipped tooth, smile concern, skin goal, or routine care.' },
  { icon: ShieldCheck, title: 'Examination and records', desc: 'Dr. Tanvi checks bite, gum health, scans, photos, and comfort needs.' },
  { icon: Wallet, title: 'Plan before procedure', desc: 'You see options, timelines, material choices, and the expected fee range.' },
  { icon: Sparkles, title: 'Treat with follow-up', desc: 'Care continues after the chair with recovery, maintenance, and review guidance.' },
]

export function Home() {
  const testimonials = getAllTestimonials().slice(0, 6)
  const generalFaqs = getFaqsByCategory('general')
  const dentalFaqs = getFaqsByCategory('dental').slice(0, 3)
  const homeFaqs = [...generalFaqs.slice(0, 3), ...dentalFaqs]

  return (
    <>
      <Seo
        title="Crown Dental & Aesthetic Studio | Dental & Skin Treatments in Gurgaon"
        description="Trusted dental and aesthetic clinic in Gurgaon. Expert implants, cosmetic dentistry, skin treatments, and laser procedures by Dr. Tanvi. Pick a consultation time and confirm on WhatsApp."
        path="/"
        jsonLd={localBusinessSchema()}
      />

      {/* Hero */}
      <section className="hero section-tint">
        <Container className="hero-inner">
          <div className="hero-content">
            <span className="hero-kicker">Dental • Skin • Laser • Hair</span>
            <h1>Expert Dental &amp; Aesthetic Care</h1>
            <p className="hero-byline">by Dr. Tanvi Yadav</p>
            <p className="hero-credentials">MDS Prosthodontist &amp; Cosmetologist</p>
            <p className="hero-description">
              Calm dental, skin, laser, and hair care with a clear plan before treatment begins. {CLINIC.experienceYears}+ years of trusted care, {CLINIC.reviewCount}+ happy patients.
            </p>
            <div className="hero-actions">
              <NavButton to="/book-appointment" size="lg" leftIcon={<Calendar size={18} aria-hidden="true" />}>
                Pick a Time
              </NavButton>
              <a href={whatsappLink('Hi Crown Dental, I would like help choosing the right consultation.')} className="btn btn-secondary btn-lg" target="_blank" rel="noopener noreferrer">
                <MessageCircle size={18} aria-hidden="true" /> WhatsApp
              </a>
            </div>
          </div>

          <div className="hero-visual">
            <img
              src={clinicImg1}
              alt="Dr. Tanvi Yadav, MDS Prosthodontist and Cosmetologist, with a patient at Crown Dental & Aesthetic Studio"
              width={560}
              height={680}
              fetchPriority="high"
            />
          </div>
        </Container>
      </section>

      {/* Four tracks */}
      <section className="section">
        <Container>
          <h2 className="text-center">Focused Treatments, One Calm Studio</h2>
          <p className="text-center mx-auto section-lead">
            Four specialist tracks with one standard for planning, hygiene, comfort, and follow-through.
          </p>
          <div className="track-grid">
            {TRACKS.map((track) => (
              <Card href={`/services/${track.id}`} key={track.id} className="track-card" hoverable>
                <div data-track={track.id}>
                  <TrackIcon track={track.id} size={36} className="track-card-icon" />
                  <h3>{track.label}</h3>
                  <ul>
                    {getServicesByTrack(track.id).slice(0, 3).map((s) => (
                      <li key={s.id}>{s.name}</li>
                    ))}
                  </ul>
                  <span className="track-card-cta">Explore &rarr;</span>
                </div>
              </Card>
            ))}
          </div>
        </Container>
      </section>

      <section className="section section-tint consultation-section">
        <Container>
          <div className="consultation-header">
            <span className="section-kicker">The Crown visit</span>
            <h2>What Happens Before Any Treatment Begins</h2>
            <p>
              Dental decisions can feel stressful. This is the calm route: listen first, examine properly,
              show the plan, then treat only when you are comfortable.
            </p>
          </div>
          <div className="consultation-grid">
            {CONSULTATION_STEPS.map((step, index) => (
              <article className="consultation-card" key={step.title}>
                <span className="consultation-number">0{index + 1}</span>
                <step.icon size={22} aria-hidden="true" />
                <h3>{step.title}</h3>
                <p>{step.desc}</p>
              </article>
            ))}
          </div>
          <div className="phone-intent-panel">
            <div>
              <span className="section-kicker">Need help deciding?</span>
              <h3>Send a photo or describe the concern before you visit.</h3>
              <p>For pain, swelling, a broken tooth, braces, veneers, whitening, or skin treatments, the team can guide you to the right appointment slot.</p>
            </div>
            <a href={whatsappLink('Hi Crown Dental, I would like help choosing the right appointment.')} className="phone-intent-link">
              WhatsApp the clinic &rarr;
            </a>
          </div>
        </Container>
      </section>

      {/* Stats */}
      <section className="section section-tint">
        <Container>
          <StatsSection
            stats={[
              { value: CLINIC.experienceYears, suffix: '+', label: 'Years Experience' },
              { value: CLINIC.reviewCount, label: 'Patient Reviews' },
              { value: CLINIC.recommendPercent, suffix: '%', label: 'Patient Satisfaction' },
              { value: 5, suffix: '.0 ⭐', label: 'Average Rating' },
            ]}
          />
        </Container>
      </section>

      {/* Why dental */}
      <section className="section" data-track="dental">
        <Container className="two-col">
          <img
            src={clinicImg2}
            alt="Dr. Tanvi performing a dental procedure with a patient at the clinic"
            width={560}
            height={420}
            loading="lazy"
            className="rounded-img"
          />
          <div>
            <h2>Clinical Dentistry Without the Guesswork</h2>
            <ul className="feature-list">
              <li><ShieldCheck size={20} aria-hidden="true" /> <div><strong>Painless, modern techniques.</strong> Rotary RCT and advanced anaesthesia for comfort.</div></li>
              <li><Wallet size={20} aria-hidden="true" /> <div><strong>Transparent pricing.</strong> A clear cost breakdown before every procedure.</div></li>
              <li><ShieldCheck size={20} aria-hidden="true" /> <div><strong>Safety-first protocols.</strong> Sterilised instruments and strict hygiene standards.</div></li>
              <li><Clock size={20} aria-hidden="true" /> <div><strong>Same-day services.</strong> Cleanings, fillings, and extractions in a single visit.</div></li>
            </ul>
            <div className="feature-actions">
              <NavButton to="/about/safety-and-sterilisation" variant="secondary">Our Safety Protocols</NavButton>
              <NavButton to="/book-appointment?service=root-canal-treatment" variant="primary">Pick a Dental Time</NavButton>
            </div>
          </div>
        </Container>
      </section>

      {/* Why aesthetic */}
      <section className="section section-tint" data-track="skin">
        <Container className="two-col reverse">
          <div>
            <h2>Aesthetic Treatments With a Measured Hand</h2>
            <ul className="feature-list">
              <li><Sparkles size={20} aria-hidden="true" /> <div><strong>Advanced laser technology.</strong> Modern treatments for hair removal, resurfacing, and acne scars.</div></li>
              <li><Sparkles size={20} aria-hidden="true" /> <div><strong>Personalised skincare plans.</strong> Tailored to your skin type and goals.</div></li>
              <li><Clock size={20} aria-hidden="true" /> <div><strong>Visible results.</strong> Most clients see change within 2–4 sessions.</div></li>
              <li><ShieldCheck size={20} aria-hidden="true" /> <div><strong>Aftercare included.</strong> Full guidance and support after every treatment.</div></li>
            </ul>
            <div className="feature-actions">
              <NavButton to="/services/skin" variant="secondary">Browse Skin &amp; Laser</NavButton>
              <NavButton to="/book-appointment?service=laser-hair-removal" variant="primary">Pick an Aesthetic Time</NavButton>
            </div>
          </div>
          <img
            src={clinicImg3}
            alt="Aesthetic laser treatment being performed at Crown Dental & Aesthetic Studio"
            width={560}
            height={420}
            loading="lazy"
            className="rounded-img"
          />
        </Container>
      </section>

      {/* Testimonials */}
      <section className="section">
        <Container>
          <h2 className="text-center">What Our Patients Say</h2>
          <p className="text-center section-lead">{CLINIC.reviewCount} verified reviews &middot; {CLINIC.recommendPercent}% recommend</p>
          <div className="testimonial-grid">
            {testimonials.map((t) => (
              <TestimonialCard testimonial={t} key={t.id} />
            ))}
          </div>
          <div className="text-center" style={{ marginTop: 'var(--sp-6)' }}>
            <NavButton to="/patient-stories" variant="ghost">Read all patient stories &rarr;</NavButton>
          </div>
        </Container>
      </section>

      {/* Gallery preview */}
      <section className="section section-tint">
        <Container>
          <h2 className="text-center">Smile Gallery</h2>
          <p className="text-center section-lead">A glimpse into our clinic and the patients we care for.</p>
          <div className="gallery-preview-grid">
            {[galleryImg1, galleryImg2, galleryImg3, galleryImg4].map((img, i) => (
              <img key={i} src={img} alt="Patient care moment at Crown Dental & Aesthetic Studio" loading="lazy" width={300} height={300} />
            ))}
          </div>
          <div className="text-center" style={{ marginTop: 'var(--sp-6)' }}>
            <NavButton to="/smile-gallery" variant="ghost">View Full Gallery &rarr;</NavButton>
          </div>
        </Container>
      </section>

      <FAQSection heading="Common Questions" faqs={homeFaqs.map((f) => ({ question: f.question, answer: f.answer }))} />

      <CTASection
        heading="Ready to Smile Confidently?"
        subtext={CLINIC.promoEnabled ? `Schedule your consultation with Dr. Tanvi today. ${CLINIC.promoText}` : 'Schedule your consultation with Dr. Tanvi today.'}
      />
    </>
  )
}
