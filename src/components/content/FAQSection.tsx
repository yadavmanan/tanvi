import { Helmet } from 'react-helmet-async'
import { Accordion } from '../common/Accordion'
import { Container } from '../layout/Container'
import { faqSchema } from '../../utils/seo'

interface FAQSectionProps {
  heading?: string
  faqs: { question: string; answer: string }[]
  tint?: boolean
}

export function FAQSection({ heading = 'Frequently Asked Questions', faqs, tint }: FAQSectionProps) {
  return (
    <section className={`section${tint ? ' section-tint' : ''}`}>
      <Helmet>
        <script type="application/ld+json">{JSON.stringify(faqSchema(faqs))}</script>
      </Helmet>
      <Container width="narrow">
        <h2 className="text-center">{heading}</h2>
        <Accordion
          items={faqs.map((f, i) => ({ id: `faq-${i}`, title: f.question, content: <p>{f.answer}</p> }))}
        />
      </Container>
    </section>
  )
}
