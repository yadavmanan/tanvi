import { useMemo, useState } from 'react'
import { Search } from 'lucide-react'
import { Container } from '../components/layout/Container'
import { Breadcrumbs } from '../components/common/Breadcrumbs'
import { Accordion } from '../components/common/Accordion'
import { CTASection } from '../components/content/CTASection'
import { FAQS } from '../data/faq'
import { Seo, breadcrumbSchema, faqSchema } from '../utils/seo'
import './faq.css'

const CATEGORY_LABELS: Record<string, string> = {
  general: 'General',
  dental: 'Dental',
  aesthetic: 'Skin, Laser & Hair',
  payment: 'Insurance & Payment',
  safety: 'Safety & Hygiene',
}

export function FAQPage() {
  const [query, setQuery] = useState('')

  const grouped = useMemo(() => {
    const q = query.trim().toLowerCase()
    const filtered = q ? FAQS.filter((f) => f.question.toLowerCase().includes(q) || f.answer.toLowerCase().includes(q)) : FAQS
    const groups: Record<string, typeof FAQS> = {}
    for (const f of filtered) {
      groups[f.category] = groups[f.category] || []
      groups[f.category].push(f)
    }
    return groups
  }, [query])

  return (
    <>
      <Seo
        title="FAQ | Crown Dental Care Gurgaon"
        description="Answers to common questions about dental treatment, cosmetic procedures, pricing, and clinic policies."
        path="/faq"
        jsonLd={[
          breadcrumbSchema([{ label: 'Home', href: '/' }, { label: 'FAQ' }]),
          faqSchema(FAQS.map((f) => ({ question: f.question, answer: f.answer }))),
        ]}
      />
      <Container>
        <Breadcrumbs items={[{ label: 'Home', href: '/' }, { label: 'FAQ' }]} />
      </Container>

      <section className="section-tint page-header">
        <Container className="text-center">
          <h1>Frequently Asked Questions</h1>
          <p className="section-lead">Answers to your most common questions about our services, procedures, costs, and clinic.</p>
        </Container>
      </section>

      <section className="section">
        <Container width="narrow">
          <div className="faq-search">
            <Search size={18} aria-hidden="true" />
            <input
              type="search"
              placeholder="Search FAQs..."
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              aria-label="Search frequently asked questions"
            />
          </div>

          {Object.entries(grouped).map(([category, items]) => (
            <div key={category} className="faq-category">
              <h2>{CATEGORY_LABELS[category] || category}</h2>
              <Accordion items={items.map((f) => ({ id: f.id, title: f.question, content: <p>{f.answer}</p> }))} />
            </div>
          ))}

          {Object.keys(grouped).length === 0 && <p className="text-center">No matching questions found.</p>}
        </Container>
      </section>

      <CTASection heading="Still Have Questions?" subtext="Call, WhatsApp, or pick a consultation time and send your request directly to the clinic." bookingLabel="Pick a Consultation Time" />
    </>
  )
}
