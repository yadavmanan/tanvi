import { Container } from '../components/layout/Container'
import { Breadcrumbs } from '../components/common/Breadcrumbs'
import { CTASection } from '../components/content/CTASection'
import { Seo, breadcrumbSchema } from '../utils/seo'
import clinicImg1 from '../assets/images/clinic/clinic-2.jpg'
import clinicImg2 from '../assets/images/clinic/clinic-4.jpg'
import clinicImg3 from '../assets/images/clinic/clinic-3.jpg'
import clinicImg4 from '../assets/images/clinic/clinic-6.jpg'
import './about.css'

const SECTIONS = [
  { title: 'Reception', img: clinicImg1, desc: 'A clean, welcoming waiting area with comfortable seating and patient education materials.' },
  { title: 'Treatment Suite', img: clinicImg2, desc: 'Fully equipped treatment rooms with modern dental and aesthetic equipment.' },
  { title: 'Technology & Equipment', img: clinicImg3, desc: 'CBCT imaging, digital scanners, and laser systems. See our full technology page for details.' },
  { title: 'Comfort & Safety', img: clinicImg4, desc: 'Protective measures and strict sterilisation at every step of your visit.' },
]

export function ClinicTour() {
  return (
    <>
      <Seo
        title="Our Clinic Tour | Crown Dental Care Gurgaon"
        description="Tour our clinic. Clean, modern, and equipped with the latest technology for your comfort and safety."
        path="/clinic-tour"
        jsonLd={breadcrumbSchema([{ label: 'Home', href: '/' }, { label: 'Clinic Tour' }])}
      />
      <Container>
        <Breadcrumbs items={[{ label: 'Home', href: '/' }, { label: 'Clinic Tour' }]} />
      </Container>

      <section className="section-tint page-header-lg">
        <Container className="text-center">
          <h1>Tour Our Clinic</h1>
          <p className="section-lead">A comfortable, clean, modern environment designed for your care.</p>
        </Container>
      </section>

      {SECTIONS.map((s, i) => (
        <section className={`section${i % 2 === 1 ? ' section-tint' : ''}`} key={s.title}>
          <Container className={`two-col${i % 2 === 1 ? ' reverse' : ''}`}>
            <img src={s.img} alt={s.title} className="rounded-img" width={560} height={420} loading="lazy" />
            <div>
              <h2>{s.title}</h2>
              <p>{s.desc}</p>
            </div>
          </Container>
        </section>
      ))}

      <CTASection heading="Ready to Visit?" subtext="Book your appointment and experience the clinic firsthand." />
    </>
  )
}
