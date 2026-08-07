import { useEffect, useState } from 'react'
import { useSearchParams, Link } from 'react-router-dom'
import { Calendar, CheckCircle2, MessageCircle, Phone } from 'lucide-react'
import { Container } from '../components/layout/Container'
import { Breadcrumbs } from '../components/common/Breadcrumbs'
import { Button, LinkButton } from '../components/common/Button'
import { SERVICES } from '../data/services'
import { buildAppointmentWhatsappMessage, CLINIC, whatsappLink } from '../data/clinic'
import { formatDate } from '../utils/format'
import { Seo, breadcrumbSchema } from '../utils/seo'
import './booking.css'

const TIME_SLOTS = ['10:00 AM', '11:00 AM', '12:00 PM', '02:00 PM', '03:00 PM', '04:00 PM', '05:00 PM', '06:00 PM', '07:00 PM']

const CONSULTATION_CHOICES = [
  { id: 'not-sure', title: 'Not sure yet', desc: 'Help me choose the right consultation.' },
  { id: 'root-canal-treatment', title: 'Pain or swelling', desc: 'Toothache, sensitivity, broken tooth, or gum concern.' },
  { id: 'smile-makeover', title: 'Smile improvement', desc: 'Whitening, veneers, aligners, crowns, or makeover planning.' },
  { id: 'skin-consultation', title: 'Skin / laser / hair', desc: 'Aesthetic consultation, laser hair reduction, acne, or hair fall.' },
]

function minDate(): string {
  const d = new Date()
  d.setDate(d.getDate() + 3)
  return d.toISOString().split('T')[0]
}

export function BookingPage() {
  const [params] = useSearchParams()
  const preselected = params.get('service') || ''

  const [form, setForm] = useState({
    serviceId: preselected,
    date: '',
    time: '',
    name: '',
    email: '',
    phone: '',
    firstVisit: '' as '' | 'yes' | 'no',
    consent: false,
  })
  const [errors, setErrors] = useState<Record<string, string>>({})
  const [status, setStatus] = useState<'idle' | 'submitting' | 'ready' | 'error'>('idle')

  useEffect(() => {
    if (preselected && !SERVICES.some((service) => service.id === preselected)) {
      setForm((current) => ({ ...current, serviceId: '' }))
    }
  }, [preselected])

  function validate() {
    const errs: Record<string, string> = {}
    if (!form.serviceId) errs.serviceId = 'Please choose a concern or treatment.'
    if (!form.date) errs.date = 'Please choose a date.'
    if (!form.time) errs.time = 'Please choose a time.'
    if (!form.name.trim()) errs.name = 'Please enter your name.'
    if (form.email.trim() && !/^\S+@\S+\.\S+$/.test(form.email)) errs.email = 'Please enter a valid email.'
    if (!/^[+\d][\d\s-]{7,}$/.test(form.phone)) errs.phone = 'Please enter a valid phone number.'
    setErrors(errs)
    return Object.keys(errs).length === 0
  }

  function selectedServiceName(): string {
    const selected = SERVICES.find((service) => service.id === form.serviceId)
    if (selected) return selected.name

    const choice = CONSULTATION_CHOICES.find((item) => item.id === form.serviceId)
    return choice ? choice.title : 'General consultation'
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    if (!validate()) return
    setStatus('submitting')
    try {
      const message = buildAppointmentWhatsappMessage({
        name: form.name.trim(),
        phone: form.phone.trim(),
        email: form.email.trim(),
        serviceName: selectedServiceName(),
        date: formatDate(form.date),
        time: form.time,
        firstVisit: form.firstVisit,
      })

      setStatus('ready')
      window.location.assign(whatsappLink(message))
    } catch {
      setStatus('error')
    }
  }

  const selectedService = SERVICES.find((s) => s.id === form.serviceId)
  const selectedLabel = selectedService?.name || selectedServiceName()

  if (status === 'ready') {
    return (
      <section className="section">
        <Container width="narrow" className="text-center">
          <CheckCircle2 size={48} color="var(--success)" aria-hidden="true" />
          <h1>WhatsApp Opening Now</h1>
          <p>Your consultation details are ready to send to the clinic on WhatsApp: {CLINIC.phone}</p>
          <div className="booking-summary">
            <p><strong>Concern:</strong> {selectedLabel}</p>
            <p><strong>Date:</strong> {formatDate(form.date)}</p>
            <p><strong>Time:</strong> {form.time}</p>
          </div>
          <div className="hero-actions" style={{ justifyContent: 'center' }}>
            <Link to="/" className="btn btn-primary">Back to Home</Link>
            <LinkButton
              href={whatsappLink(buildAppointmentWhatsappMessage({
                name: form.name.trim(),
                phone: form.phone.trim(),
                email: form.email.trim(),
                serviceName: selectedLabel,
                date: formatDate(form.date),
                time: form.time,
                firstVisit: form.firstVisit,
              }))}
              target="_blank"
              rel="noopener noreferrer"
              variant="secondary"
              leftIcon={<MessageCircle size={16} aria-hidden="true" />}
            >
              Open WhatsApp Again
            </LinkButton>
            <LinkButton href={CLINIC.phoneHref} variant="secondary" leftIcon={<Phone size={16} aria-hidden="true" />}>Call Us</LinkButton>
          </div>
        </Container>
      </section>
    )
  }

  return (
    <>
      <Seo
        title="Book an Appointment | Crown Dental Care Gurgaon"
        description="Choose your treatment, preferred day, and time. We hand off the booking to WhatsApp so the clinic can confirm the closest slot quickly."
        path="/book-appointment"
        jsonLd={breadcrumbSchema([{ label: 'Home', href: '/' }, { label: 'Book Appointment' }])}
      />
      <Container>
        <Breadcrumbs items={[{ label: 'Home', href: '/' }, { label: 'Book Appointment' }]} />
      </Container>

      <section className="section-tint page-header">
        <Container className="text-center">
          <span className="section-kicker">WhatsApp booking</span>
          <h1>Pick a Time. We will help with the rest.</h1>
          <p className="section-lead">Choose a concern if you do not know the treatment name. The final request opens in WhatsApp for quick confirmation.</p>
        </Container>
      </section>

      <section className="section">
        <Container width="narrow">
          <form className="booking-form" onSubmit={handleSubmit} noValidate>
            {status === 'error' && (
              <div className="form-alert form-alert-error" role="alert">
                Something went wrong. Please call or WhatsApp us directly at {CLINIC.phone} to book.
              </div>
            )}

            <div className="booking-handoff-card">
              <span className="section-kicker">Fastest route</span>
              <h2>No need to self-diagnose.</h2>
              <p>Pick the closest concern below. The clinic can adjust the treatment type after seeing your message.</p>
            </div>

            <h2>What do you need help with?</h2>
            <div className="booking-choice-grid" role="group" aria-label="Choose a consultation type">
              {CONSULTATION_CHOICES.map((choice) => (
                <button
                  type="button"
                  key={choice.id}
                  className={`booking-choice${form.serviceId === choice.id ? ' booking-choice-active' : ''}`}
                  onClick={() => setForm({ ...form, serviceId: choice.id })}
                >
                  <CheckCircle2 size={17} aria-hidden="true" />
                  <span><strong>{choice.title}</strong>{choice.desc}</span>
                </button>
              ))}
            </div>
            {errors.serviceId && <span className="form-field-error" role="alert">{errors.serviceId}</span>}

            <h2>Or choose an exact treatment</h2>
            <div className="form-field">
              <label htmlFor="service">Treatment / Service</label>
              <select id="service" value={form.serviceId} onChange={(e) => setForm({ ...form, serviceId: e.target.value })} aria-required="true">
                <option value="">Select only if you know it</option>
                {SERVICES.map((s) => (
                  <option value={s.id} key={s.id}>{s.name}</option>
                ))}
              </select>
            </div>

            <h2>Preferred slot</h2>
            <div className="form-field">
              <label htmlFor="date">Date *</label>
              <input id="date" type="date" min={minDate()} value={form.date} onChange={(e) => setForm({ ...form, date: e.target.value })} aria-required="true" />
              {errors.date && <span className="form-field-error" role="alert">{errors.date}</span>}
            </div>

            <div className="form-field">
              <span id="time-label">Time *</span>
              <div className="time-slot-grid" role="group" aria-labelledby="time-label">
                {TIME_SLOTS.map((t) => (
                  <button
                    type="button"
                    key={t}
                    className={`time-slot${form.time === t ? ' time-slot-active' : ''}`}
                    onClick={() => setForm({ ...form, time: t })}
                  >
                    {t}
                  </button>
                ))}
              </div>
              {errors.time && <span className="form-field-error" role="alert">{errors.time}</span>}
            </div>

            <h2>Your details</h2>
            <div className="form-field">
              <label htmlFor="name">Name *</label>
              <input id="name" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} aria-required="true" />
              {errors.name && <span className="form-field-error" role="alert">{errors.name}</span>}
            </div>
            <div className="form-field">
              <label htmlFor="email">Email <span className="optional-label">optional</span></label>
              <input id="email" type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} />
              {errors.email && <span className="form-field-error" role="alert">{errors.email}</span>}
            </div>
            <div className="form-field">
              <label htmlFor="phone">Phone *</label>
              <input id="phone" type="tel" value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} aria-required="true" />
              {errors.phone && <span className="form-field-error" role="alert">{errors.phone}</span>}
            </div>

            <fieldset className="form-field">
              <legend>First visit? <span className="optional-label">optional</span></legend>
              <div className="radio-row">
                <label><input type="radio" name="firstVisit" checked={form.firstVisit === 'yes'} onChange={() => setForm({ ...form, firstVisit: 'yes' })} /> Yes</label>
                <label><input type="radio" name="firstVisit" checked={form.firstVisit === 'no'} onChange={() => setForm({ ...form, firstVisit: 'no' })} /> No</label>
              </div>
            </fieldset>

            <Button type="submit" loading={status === 'submitting'} size="lg" leftIcon={<MessageCircle size={18} aria-hidden="true" />}>
              Continue to WhatsApp
            </Button>
            <p className="booking-note"><Calendar size={14} aria-hidden="true" /> This opens WhatsApp with your concern, date, and time already filled in. The clinic will confirm the nearest available slot there.</p>
          </form>
        </Container>
      </section>
    </>
  )
}
