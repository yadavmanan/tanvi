import { Container } from '../components/layout/Container'
import { Breadcrumbs } from '../components/common/Breadcrumbs'
import { Card } from '../components/common/Card'
import { CTASection } from '../components/content/CTASection'
import { Seo, breadcrumbSchema } from '../utils/seo'
import './about.css'

const EQUIPMENT = [
  { name: 'CBCT 3D X-Ray Scanner', use: 'Precision 3D imaging for implant planning and complex diagnostics.', benefit: 'Reduces radiation exposure versus traditional X-rays while providing full 360° imaging.' },
  { name: 'Digital Intraoral Scanner', use: 'Precise digital impressions for aligners, crowns, and restorations.', benefit: 'No messy putty impressions — faster, more comfortable, and more accurate.' },
  { name: 'Rotary Endodontic System', use: 'Root canal treatment with automated precision.', benefit: 'Shorter treatment time and a more comfortable experience.' },
  { name: 'Diode Laser', use: 'Soft tissue procedures, skin treatments, and hair removal.', benefit: 'Precise, minimally invasive treatment with faster healing.' },
  { name: 'LED Tooth Whitening System', use: 'Professional cosmetic teeth whitening.', benefit: 'Even, controlled results supervised by a dental professional.' },
  { name: 'High-Speed Isolated Handpieces', use: 'Precision drilling for fillings, crowns, and preparations.', benefit: 'Less vibration and noise for a more comfortable visit.' },
  { name: 'Class B Autoclave', use: 'Hospital-grade steam sterilisation of all instruments.', benefit: 'The highest available sterilisation standard for patient safety.' },
  { name: 'Operating Microscope', use: 'Magnification for complex root canal and restorative procedures.', benefit: 'Greater precision, especially in intricate cases.' },
]

export function Technology() {
  return (
    <>
      <Seo
        title="Our Technology & Sterilization Standards | Crown Dental Care Gurgaon"
        description="Advanced CBCT imaging, laser systems, digital scanners, and certified sterilization. Learn about the equipment and protocols that ensure safe, precise treatment."
        path="/about/technology"
        jsonLd={breadcrumbSchema([{ label: 'Home', href: '/' }, { label: 'About', href: '/about' }, { label: 'Technology' }])}
      />
      <Container>
        <Breadcrumbs items={[{ label: 'Home', href: '/' }, { label: 'About', href: '/about' }, { label: 'Technology' }]} />
      </Container>

      <section className="section-tint page-header-lg">
        <Container className="text-center">
          <h1>Advanced Technology for Better Care</h1>
          <p className="section-lead">We invest in modern diagnostic and treatment equipment to ensure precision, safety, and results.</p>
        </Container>
      </section>

      <section className="section">
        <Container>
          <div className="equipment-grid">
            {EQUIPMENT.map((eq) => (
              <Card key={eq.name} hoverable={false} className="equipment-card">
                <h4>{eq.name}</h4>
                <p>{eq.use}</p>
                <p className="equipment-benefit">Benefit: {eq.benefit}</p>
              </Card>
            ))}
          </div>
        </Container>
      </section>

      <CTASection heading="See Our Clinic in Person" subtext="Pick a consultation time and continue to WhatsApp to confirm your visit." bookingLabel="Pick a Consultation Time" />
    </>
  )
}
