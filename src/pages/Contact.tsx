import { useState, cloneElement } from 'react'
import { MapPin, Clock, Phone, MessageCircle, Mail, Navigation } from 'lucide-react'
import { Container } from '../components/layout/Container'
import { Breadcrumbs } from '../components/common/Breadcrumbs'
import { Button, LinkButton } from '../components/common/Button'
import { buildContactWhatsappMessage, CLINIC, whatsappLink, isOpenNow } from '../data/clinic'
import { Seo, breadcrumbSchema } from '../utils/seo'
import './contact.css'

type FormState = {
  name: string
  email: string
  phone: string
  subject: string
  message: string
  wantsAppointment: boolean
}

const initialState: FormState = { name: '', email: '', phone: '', subject: '', message: '', wantsAppointment: false }

export function Contact() {
  const [form, setForm] = useState<FormState>(initialState)
  const [errors, setErrors] = useState<Partial<Record<keyof FormState, string>>>({})
  const [status, setStatus] = useState<'idle' | 'submitting' | 'ready' | 'error'>('idle')

  function validate(): boolean {
    const errs: Partial<Record<keyof FormState, string>> = {}
    if (!form.name.trim()) errs.name = 'Please enter your name.'
    if (!/^\S+@\S+\.\S+$/.test(form.email)) errs.email = 'Please enter a valid email address.'
    if (!/^[+\d][\d\s-]{7,}$/.test(form.phone)) errs.phone = 'Please enter a valid phone number.'
    if (!form.subject.trim()) errs.subject = 'Please select a subject.'
    if (form.message.trim().length < 20) errs.message = 'Please provide a bit more detail (min 20 characters).'
    setErrors(errs)
    return Object.keys(errs).length === 0
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    if (!validate()) return
    setStatus('submitting')
    try {
      const message = buildContactWhatsappMessage({
        name: form.name.trim(),
        email: form.email.trim(),
        phone: form.phone.trim(),
        subject: form.subject.trim(),
        message: form.message.trim(),
        wantsAppointment: form.wantsAppointment,
      })
      setStatus('ready')
      window.location.assign(whatsappLink(message))
      setForm(initialState)
    } catch {
      setStatus('error')
    }
  }

  return (
    <>
      <Seo
        title="Contact Us | Crown Dental Care Gurgaon"
        description={`Call ${CLINIC.phone} or visit our clinic in Sector 52, Gurgaon. Hours: ${CLINIC.hours.open} – ${CLINIC.hours.close} daily.`}
        path="/contact"
        jsonLd={breadcrumbSchema([{ label: 'Home', href: '/' }, { label: 'Contact' }])}
      />
      <Container>
        <Breadcrumbs items={[{ label: 'Home', href: '/' }, { label: 'Contact' }]} />
      </Container>

      <section className="section-tint page-header">
        <Container className="text-center">
          <h1>Get in Touch</h1>
          <p className="section-lead">Have questions? Call, message, or visit us. We're here to help.</p>
        </Container>
      </section>

      <section className="section">
        <Container className="contact-grid">
          <div className="contact-card">
            <h2>{CLINIC.name}</h2>
            <p><MapPin size={16} aria-hidden="true" /> {CLINIC.nap.address}</p>
            <p><Clock size={16} aria-hidden="true" /> {CLINIC.hours.days}: {CLINIC.hours.open} – {CLINIC.hours.close} &middot; {isOpenNow() ? <strong className="status-open">Open now</strong> : <strong>Closed now</strong>}</p>
            <p><Phone size={16} aria-hidden="true" /> {CLINIC.phone}</p>
            <p><MessageCircle size={16} aria-hidden="true" /> WhatsApp: {CLINIC.phone}</p>
            <p><Mail size={16} aria-hidden="true" /> {CLINIC.email}</p>
            <div className="clinic-hours" aria-label="Clinic hours">
              <h3>Clinic Hours</h3>
              <table>
                <tbody>
                  <tr><th scope="row">Monday - Sunday</th><td>{CLINIC.hours.open} - {CLINIC.hours.close}</td></tr>
                  <tr><th scope="row">Consultations</th><td>By appointment recommended</td></tr>
                </tbody>
              </table>
            </div>
            <div className="access-note">
              <h3>Access</h3>
              <p>Located opposite Artemis Hospital in Sector 52. Share the Google Maps pin with your driver and call us if you need parking guidance on arrival.</p>
            </div>
            <div className="contact-card-actions">
              <LinkButton href={CLINIC.phoneHref} variant="primary" leftIcon={<Phone size={16} aria-hidden="true" />}>Call</LinkButton>
              <LinkButton href={whatsappLink('Hi, I would like more information.')} variant="secondary" leftIcon={<MessageCircle size={16} aria-hidden="true" />} target="_blank" rel="noopener noreferrer">WhatsApp</LinkButton>
              <LinkButton href={CLINIC.mapsDirectionsUrl} variant="ghost" leftIcon={<Navigation size={16} aria-hidden="true" />} target="_blank" rel="noopener noreferrer">Directions</LinkButton>
            </div>

            <div className="map-embed">
              <iframe
                title="Crown Dental & Aesthetic Studio location"
                src={`https://maps.google.com/maps?q=${encodeURIComponent(CLINIC.mapsEmbedQuery)}&output=embed`}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </div>

          <form className="contact-form" onSubmit={handleSubmit} noValidate>
            <h2>Send us a Message</h2>

            {status === 'ready' && (
              <div className="form-alert form-alert-success" role="alert" aria-live="polite">
                WhatsApp is opening with your message prefilled. If it did not open, use the WhatsApp button below.
              </div>
            )}
            {status === 'error' && (
              <div className="form-alert form-alert-error" role="alert" aria-live="polite">
                Something went wrong. Please try again or call us directly at {CLINIC.phone}.
              </div>
            )}

            <FormField label="Name" required error={errors.name}>
              <input value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} required />
            </FormField>
            <FormField label="Email" required error={errors.email}>
              <input type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} required />
            </FormField>
            <FormField label="Phone" required error={errors.phone}>
              <input type="tel" value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} required />
            </FormField>
            <FormField label="Subject" required error={errors.subject}>
              <select value={form.subject} onChange={(e) => setForm({ ...form, subject: e.target.value })} required>
                <option value="">Select a subject</option>
                <option>Appointment Enquiry</option>
                <option>General Question</option>
                <option>Insurance Question</option>
                <option>Compliment or Feedback</option>
              </select>
            </FormField>
            <FormField label="Message" required error={errors.message}>
              <textarea rows={5} value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })} required />
            </FormField>
            <label className="checkbox-field">
              <input
                type="checkbox"
                checked={form.wantsAppointment}
                onChange={(e) => setForm({ ...form, wantsAppointment: e.target.checked })}
              />
              I'd like to book an appointment
            </label>

            <div className="contact-form-actions">
              <Button type="submit" loading={status === 'submitting'} leftIcon={<MessageCircle size={16} aria-hidden="true" />}>
                Send on WhatsApp
              </Button>
              <LinkButton href={whatsappLink('Hi Crown Dental, I would like to get in touch.')} variant="ghost" target="_blank" rel="noopener noreferrer" leftIcon={<MessageCircle size={16} aria-hidden="true" />}>
                Open WhatsApp directly
              </LinkButton>
            </div>
          </form>
        </Container>
      </section>
    </>
  )
}

function FormField({
  label,
  required,
  error,
  children,
}: {
  label: string
  required?: boolean
  error?: string
  children: React.ReactElement
}) {
  const id = `field-${label.toLowerCase().replace(/\s+/g, '-')}`
  const child = cloneElement(children, {
    id,
    'aria-describedby': error ? `${id}-error` : undefined,
    'aria-required': required,
  } as Record<string, unknown>)
  return (
    <div className="form-field">
      <label htmlFor={id}>
        {label} {required && <span aria-hidden="true">*</span>}
      </label>
      {child}
      {error && <span id={`${id}-error`} role="alert" className="form-field-error">{error}</span>}
    </div>
  )
}
