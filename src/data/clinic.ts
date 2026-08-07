export interface Clinic {
  name: string
  legalName: string
  nap: { name: string; address: string; phone: string }
  email: string
  hours: { open: string; close: string; days: string }
  consultationFee: number
  experienceYears: number
  founded: number
  phone: string
  phoneHref: string
  whatsappNumber: string
  whatsappBase: string
  instagram: string
  linkedin: string
  pinterest: string
  website: string
  mapsEmbedQuery: string
  mapsDirectionsUrl: string
  reviewCount: number
  rating: number
  recommendPercent: number
  promoEnabled: boolean
  promoText: string
}

export const CLINIC: Clinic = {
  name: 'Crown Dental & Aesthetic Studio',
  legalName: 'Crown Dental Care and Aesthetic Studio',
  nap: {
    name: 'Crown Dental & Aesthetic Studio',
    address: 'House No. 659, Sector 52, Opposite Artemis Hospital, Gurugram, Haryana 122001, India',
    phone: '+91 98712 57716',
  },
  email: 'dr.tanviyadav@gmail.com',
  hours: { open: '10:00', close: '20:00', days: 'Mon – Sun' },
  consultationFee: 350,
  // NOTE: banner says 12+ years, Practo listing says 15 years overall.
  // Using 15 as the single source of truth pending client confirmation (see docs/00-project-overview.md).
  experienceYears: 15,
  founded: 2012,
  phone: '+91 98712 57716',
  phoneHref: 'tel:+919871257716',
  whatsappNumber: '919871257716',
  whatsappBase: 'https://wa.me/919871257716',
  instagram: 'https://www.instagram.com/crown_dental_aesthetic_studio/',
  linkedin: 'https://www.linkedin.com/company/crown-dental-care/',
  pinterest: 'https://in.pinterest.com/crowndentalcareggn/',
  website: 'https://crowndentalclinics.com',
  mapsEmbedQuery: 'Crown Dental and Aesthetic Studio, Sector 52, Gurugram',
  mapsDirectionsUrl: 'https://www.google.com/maps/search/?api=1&query=Crown+Dental+and+Aesthetic+Studio+Sector+52+Gurugram',
  reviewCount: 163,
  rating: 5.0,
  recommendPercent: 100,
  promoEnabled: true,
  promoText: 'New patients enjoy 25% off any first treatment!',
}

export function whatsappLink(message: string): string {
  return `${CLINIC.whatsappBase}?text=${encodeURIComponent(message)}`
}

type AppointmentMessageInput = {
  name: string
  phone: string
  serviceName: string
  date: string
  time: string
  firstVisit: '' | 'yes' | 'no'
  email?: string
}

export function buildAppointmentWhatsappMessage(input: AppointmentMessageInput): string {
  const visitStatus = input.firstVisit === 'yes' ? 'Yes' : input.firstVisit === 'no' ? 'No' : 'Not specified'
  const lines = [
    'Hi Crown Dental, I would like to book a consultation.',
    '',
    `Name: ${input.name}`,
    `Phone: ${input.phone}`,
    `Treatment: ${input.serviceName}`,
    `Preferred date: ${input.date}`,
    `Preferred time: ${input.time}`,
    `First visit: ${visitStatus}`,
  ]

  if (input.email) {
    lines.push(`Email: ${input.email}`)
  }

  lines.push('', 'Please confirm the nearest available slot. Thank you.')
  return lines.join('\n')
}

type ContactMessageInput = {
  name: string
  phone: string
  subject: string
  message: string
  email?: string
  wantsAppointment?: boolean
}

export function buildContactWhatsappMessage(input: ContactMessageInput): string {
  const lines = [
    'Hi Crown Dental, I would like to get in touch.',
    '',
    `Name: ${input.name}`,
    `Phone: ${input.phone}`,
    `Subject: ${input.subject}`,
  ]

  if (input.email) {
    lines.push(`Email: ${input.email}`)
  }

  lines.push(`Appointment help needed: ${input.wantsAppointment ? 'Yes' : 'No'}`, '', 'Message:', input.message)
  return lines.join('\n')
}

export function isOpenNow(): boolean {
  const now = new Date()
  const hour = now.getHours() + now.getMinutes() / 60
  return hour >= 10 && hour < 20
}
