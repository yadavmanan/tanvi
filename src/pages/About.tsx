import { BookOpenCheck, GraduationCap, HeartHandshake, Lightbulb, Microscope, ShieldCheck } from 'lucide-react'
import { Container } from '../components/layout/Container'
import { Breadcrumbs } from '../components/common/Breadcrumbs'
import { Card } from '../components/common/Card'
import { StatsSection } from '../components/content/StatsSection'
import { CTASection } from '../components/content/CTASection'
import { CLINIC } from '../data/clinic'
import { Seo, breadcrumbSchema } from '../utils/seo'
import clinicImg from '../assets/images/clinic/clinic-6.jpg'
import clinicRoomImg from '../assets/images/clinic/clinic-1.jpg'
import clinicEquipmentImg from '../assets/images/clinic/clinic-5.jpg'
import clinicConsultImg from '../assets/images/clinic/clinic-3.jpg'
import './about.css'

const VALUES = [
  { icon: HeartHandshake, title: 'Patient-Centric', desc: 'Your comfort and goals come first, always.' },
  { icon: Microscope, title: 'Evidence-Based', desc: 'Every treatment grounded in proven clinical science.' },
  { icon: ShieldCheck, title: 'Safety First', desc: 'Strict sterilisation and hygiene protocols.' },
  { icon: Lightbulb, title: 'Continuous Learning', desc: 'Regular training and technology upgrades.' },
]

const CREDENTIAL_TIMELINE = [
  { year: 'BDS', title: 'Dental foundation', desc: 'Comprehensive training across preventive, restorative, and surgical dentistry.' },
  { year: 'MDS', title: 'Prosthodontics and Crown Bridge', desc: 'Specialist focus on crowns, bridges, implants, and full-mouth rehabilitation.' },
  { year: `${CLINIC.experienceYears}+ yrs`, title: 'Doctor-led practice', desc: 'Every treatment plan is explained personally before clinical work begins.' },
]

const SPACE_PREVIEW = [
  { image: clinicRoomImg, title: 'Consultation-first visits', desc: 'A quieter start for questions, photos, scans, and treatment choices.' },
  { image: clinicEquipmentImg, title: 'Prepared clinical rooms', desc: 'Clean chairside flow with instruments and materials set before treatment.' },
  { image: clinicConsultImg, title: 'Calm procedure support', desc: 'Comfort checks, anaesthesia planning, and aftercare guidance built into the visit.' },
]

const DOCTOR_PRINCIPLES = [
  { icon: BookOpenCheck, title: 'Explain before treating', desc: 'Patients should understand the reason, alternatives, and maintenance plan.' },
  { icon: ShieldCheck, title: 'Preserve what is healthy', desc: 'The best aesthetic result still respects tooth structure, gum health, and bite.' },
]

export function About() {
  return (
    <>
      <Seo
        title="About Crown Dental & Aesthetic Studio | Dr. Tanvi Yadav"
        description={`Established in ${CLINIC.founded}. Led by Dr. Tanvi, an MDS Prosthodontist. Trusted by thousands of patients. ${CLINIC.rating.toFixed(1)}-star rated clinic in Gurgaon.`}
        path="/about"
        jsonLd={breadcrumbSchema([{ label: 'Home', href: '/' }, { label: 'About' }])}
      />
      <Container>
        <Breadcrumbs items={[{ label: 'Home', href: '/' }, { label: 'About' }]} />
      </Container>

      <section className="section-tint page-header-lg">
        <Container className="text-center">
          <h1>About Crown Dental &amp; Aesthetic Studio</h1>
          <p className="section-lead">A trusted partner in your oral and aesthetic health since {CLINIC.founded}.</p>
        </Container>
      </section>

      <section className="section">
        <Container className="two-col">
          <img src={clinicImg} alt="Dr. Tanvi Yadav at Crown Dental & Aesthetic Studio" className="rounded-img" width={560} height={420} loading="lazy" />
          <div>
            <p>
              Crown Dental &amp; Aesthetic Studio was founded with a simple mission: to deliver high-quality dental
              and aesthetic treatments in a warm, judgment-free environment.
            </p>
            <p>
              Under the care of Dr. Tanvi Yadav, more than {CLINIC.reviewCount} verified patients have reviewed the clinic,
              with a {CLINIC.rating.toFixed(1)}-star average rating. We combine clinical expertise with a genuine commitment to
              patient comfort — every treatment is explained in detail, and your concerns are heard.
            </p>
            <p>We are not just a clinic; we are a partner in your smile journey.</p>
          </div>
        </Container>
      </section>

      <section className="section section-tint about-space-section">
        <Container>
          <div className="about-section-heading">
            <span className="proof-kicker">A visit you can picture</span>
            <h2>See the Studio Before You Sit in the Chair</h2>
            <p>Patients often arrive anxious because they do not know what the room, the equipment, or the process will feel like. These touchpoints make the visit more predictable.</p>
          </div>
          <div className="space-preview-grid">
            {SPACE_PREVIEW.map((item) => (
              <article className="space-preview-card" key={item.title}>
                <img src={item.image} alt={`${item.title} at Crown Dental and Aesthetic Studio`} width={360} height={280} loading="lazy" />
                <div>
                  <h3>{item.title}</h3>
                  <p>{item.desc}</p>
                </div>
              </article>
            ))}
          </div>
        </Container>
      </section>

      <section className="section doctor-principles-section">
        <Container className="doctor-principles-layout">
          <div>
            <span className="proof-kicker">How Dr. Tanvi plans</span>
            <h2>Premium Dentistry Should Feel Conservative, Not Aggressive.</h2>
            <p>Good dental and aesthetic work should look natural, last well, and make sense to the patient before any procedure begins.</p>
          </div>
          <div className="doctor-principles-grid">
            {DOCTOR_PRINCIPLES.map((item) => (
              <Card key={item.title} hoverable={false} className="doctor-principle-card">
                <item.icon size={24} aria-hidden="true" />
                <h3>{item.title}</h3>
                <p>{item.desc}</p>
              </Card>
            ))}
          </div>
        </Container>
      </section>

      <section className="section section-tint">
        <Container className="two-col">
          <div>
            <h2>Dr. Tanvi Yadav's Credential Timeline</h2>
            <p className="section-lead about-lead">A concise view of the training and clinical focus behind every treatment plan.</p>
          </div>
          <ol className="credential-timeline">
            {CREDENTIAL_TIMELINE.map((item) => (
              <li key={item.year}>
                <span className="timeline-year">{item.year}</span>
                <div>
                  <h3>{item.title}</h3>
                  <p>{item.desc}</p>
                </div>
              </li>
            ))}
          </ol>
        </Container>
      </section>

      <section className="section">
        <Container>
          <h2 className="text-center">Our Values</h2>
          <div className="values-grid">
            {VALUES.map((v) => (
              <Card key={v.title} hoverable={false}>
                <div className="value-icon"><v.icon size={26} aria-hidden="true" /></div>
                <h3>{v.title}</h3>
                <p>{v.desc}</p>
              </Card>
            ))}
          </div>
        </Container>
      </section>

      <section className="section section-tint about-proof-section">
        <Container>
          <div className="about-proof-grid">
            <div>
              <span className="proof-kicker"><GraduationCap size={18} aria-hidden="true" /> Personally led</span>
              <h2>Proof that supports the story, not a repeated stats strip.</h2>
            </div>
            <StatsSection
              stats={[
                { value: new Date().getFullYear() - CLINIC.founded, suffix: '+', label: 'Years in Sector 52' },
                { value: CLINIC.experienceYears, suffix: '+', label: 'Years of doctor experience' },
                { value: 4, label: 'Treatment tracks' },
                { value: 1, label: 'Doctor-led plan' },
              ]}
            />
          </div>
        </Container>
      </section>

      <CTASection heading="Come See Us in Sector 52" subtext="Pick a consultation time and continue to WhatsApp so the clinic can confirm your nearest available slot." bookingLabel="Pick a Consultation Time" />
    </>
  )
}
