import { Container } from '../components/layout/Container'
import { Breadcrumbs } from '../components/common/Breadcrumbs'
import { CLINIC } from '../data/clinic'
import { Seo } from '../utils/seo'

export function PrivacyPolicy() {
  return (
    <>
      <Seo title="Privacy Policy | Crown Dental Care" description="How Crown Dental & Aesthetic Studio collects, uses, and protects your information." path="/privacy-policy" noindex />
      <Container>
        <Breadcrumbs items={[{ label: 'Home', href: '/' }, { label: 'Privacy Policy' }]} />
      </Container>
      <section className="section">
        <Container width="narrow">
          <h1>Privacy Policy</h1>
          <p>Last updated: {new Date().getFullYear()}</p>
          <p>
            Crown Dental &amp; Aesthetic Studio ("we", "our", "us") respects your privacy. This policy explains what
            information we collect through this website, how we use it, and your rights regarding that information.
          </p>
          <h2>Information We Collect</h2>
          <p>
            When you use our contact or booking forms, we collect your name, email address, phone number, and any
            message or treatment details you provide. We do not collect payment information through this website.
          </p>
          <h2>How We Use Your Information</h2>
          <p>
            We use this information solely to respond to your enquiry, confirm appointments, and provide relevant
            information about our services. We do not sell or share your information with third parties for marketing
            purposes.
          </p>
          <h2>Data Security</h2>
          <p>
            We take reasonable technical and organisational measures to protect your information. However, no method
            of transmission over the internet is completely secure.
          </p>
          <h2>Contact Us</h2>
          <p>
            For questions about this policy or your data, contact us at {CLINIC.email} or {CLINIC.phone}.
          </p>
        </Container>
      </section>
    </>
  )
}

export function Terms() {
  return (
    <>
      <Seo title="Terms of Use | Crown Dental Care" description="Terms governing the use of the Crown Dental & Aesthetic Studio website." path="/terms" noindex />
      <Container>
        <Breadcrumbs items={[{ label: 'Home', href: '/' }, { label: 'Terms' }]} />
      </Container>
      <section className="section">
        <Container width="narrow">
          <h1>Terms of Use</h1>
          <p>Last updated: {new Date().getFullYear()}</p>
          <p>
            By using this website, you agree to the following terms. This website provides general information about
            Crown Dental &amp; Aesthetic Studio and its services. It does not constitute medical advice and is not a
            substitute for a consultation with a qualified healthcare professional.
          </p>
          <h2>Appointment Requests</h2>
          <p>
            Submitting a booking request through this website does not guarantee an appointment. All requests are
            subject to confirmation by our clinic staff.
          </p>
          <h2>Medical Disclaimer</h2>
          <p>
            Individual results from any treatment may vary. Always consult with Dr. Tanvi or a qualified dentist
            before beginning any treatment.
          </p>
          <h2>Limitation of Liability</h2>
          <p>
            We make reasonable efforts to keep information on this website accurate and up to date, but we do not
            warrant its completeness or accuracy.
          </p>
        </Container>
      </section>
    </>
  )
}
