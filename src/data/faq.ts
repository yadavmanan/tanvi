export interface FaqEntry {
  id: string
  category: 'general' | 'dental' | 'aesthetic' | 'payment' | 'safety'
  question: string
  answer: string
  relatedSlug?: string
}

export const FAQS: FaqEntry[] = [
  // General
  { id: 'g1', category: 'general', question: 'How do I book an appointment?', answer: 'You can call or WhatsApp us at +91 98712 57716, or choose a treatment, date, and time on this website. The request opens in WhatsApp so the clinic can confirm the nearest available slot.' },
  { id: 'g2', category: 'general', question: 'What is the consultation fee?', answer: 'The consultation fee is ₹350. It covers a full assessment and a personalised treatment plan.' },
  { id: 'g3', category: 'general', question: 'What are your clinic hours?', answer: 'We are open Monday to Sunday, 10:00 AM to 8:00 PM.' },
  { id: 'g4', category: 'general', question: 'Where is the clinic located?', answer: 'House No. 659, Sector 52, opposite Artemis Hospital, Gurugram, Haryana.' },
  { id: 'g5', category: 'general', question: 'Do you treat both dental and skin concerns?', answer: 'Yes. Crown Dental & Aesthetic Studio offers dental, skin, laser, and hair treatments under one roof, led by Dr. Tanvi Yadav.' },
  // Dental
  { id: 'd1', category: 'dental', question: 'Does root canal treatment hurt?', answer: 'No. Modern anaesthesia and rotary instruments make RCT far more comfortable than its reputation suggests.', relatedSlug: 'root-canal-treatment' },
  { id: 'd2', category: 'dental', question: 'How long does a dental implant take?', answer: 'Typically 3–6 months from placement to final crown, depending on your healing and whether bone grafting is needed.', relatedSlug: 'dental-implants' },
  { id: 'd3', category: 'dental', question: 'Can children get braces?', answer: 'Yes, though the ideal age depends on jaw development. We assess this during a paediatric orthodontic consultation.', relatedSlug: 'braces-and-orthodontics' },
  { id: 'd4', category: 'dental', question: 'Are dental implants safe?', answer: 'Yes. With proper planning, imaging, and aftercare, implants have a very high success rate (over 95%).', relatedSlug: 'dental-implants' },
  { id: 'd5', category: 'dental', question: 'How often should I get a dental cleaning?', answer: 'Every 6 months for most patients, to prevent plaque buildup and catch issues early.', relatedSlug: 'teeth-cleaning-and-scaling' },
  { id: 'd6', category: 'dental', question: 'What is the difference between veneers and crowns?', answer: 'Veneers cover only the front surface of a tooth for cosmetic correction; crowns cover the entire tooth for structural protection.', relatedSlug: 'veneers' },
  // Aesthetic
  { id: 'a1', category: 'aesthetic', question: 'Is laser hair removal permanent?', answer: 'It provides long-term hair reduction. Most patients need occasional maintenance sessions over time rather than a single permanent result.', relatedSlug: 'laser-hair-removal' },
  { id: 'a2', category: 'aesthetic', question: 'How many sessions do I need for visible results?', answer: 'This varies by treatment — most skin and laser programs show visible change within 3–6 sessions, spaced 2–4 weeks apart.' },
  { id: 'a3', category: 'aesthetic', question: 'Can I get Botox or fillers at any age?', answer: 'We assess suitability individually. Most clients are 25+, though the right age depends on your specific goals and skin condition.', relatedSlug: 'anti-ageing-and-botox' },
  { id: 'a4', category: 'aesthetic', question: 'Is there downtime after skin treatments?', answer: 'Most of our skin treatments (HydraFacial, boosters, peels) have little to no downtime. We\'ll tell you exactly what to expect for your specific treatment.' },
  // Payment
  { id: 'p1', category: 'payment', question: 'Do you accept insurance?', answer: 'Some treatments may be partially covered depending on your policy. Please check with your insurer and bring your policy details to your consultation.' },
  { id: 'p2', category: 'payment', question: 'What payment methods do you accept?', answer: 'We accept cash, cards, UPI, and cheques.' },
  { id: 'p3', category: 'payment', question: 'Do you offer EMI or payment plans?', answer: 'Yes, flexible payment plans are available for higher-value treatments like implants and orthodontics. Ask our front desk for current options.' },
  // Safety
  { id: 's1', category: 'safety', question: 'Are your instruments sterilised?', answer: 'Yes. Every instrument is cleaned, ultrasonically treated, and steam-sterilised in a Class B autoclave. Single-use items are discarded after every patient.' },
  { id: 's2', category: 'safety', question: 'What is your cancellation policy?', answer: 'We request at least 24 hours\' notice to cancel or reschedule so we can offer the slot to another patient.' },
]

export function getFaqsByCategory(category: FaqEntry['category']): FaqEntry[] {
  return FAQS.filter((f) => f.category === category)
}

export function getFaqsForService(slug: string): FaqEntry[] {
  return FAQS.filter((f) => f.relatedSlug === slug)
}
