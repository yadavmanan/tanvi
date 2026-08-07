import { Helmet } from 'react-helmet-async'
import { CLINIC } from '../data/clinic'

interface SeoProps {
  title: string
  description: string
  path?: string
  image?: string
  jsonLd?: object | object[]
  noindex?: boolean
}

export function Seo({ title, description, path = '/', image, jsonLd, noindex }: SeoProps) {
  const url = `${CLINIC.website}${path}`
  const ogImage = image || `${CLINIC.website}/og-default.jpg`
  const scripts = Array.isArray(jsonLd) ? jsonLd : jsonLd ? [jsonLd] : []

  return (
    <Helmet>
      <title>{title}</title>
      <meta name="description" content={description} />
      <link rel="canonical" href={url} />
      {noindex && <meta name="robots" content="noindex, nofollow" />}
      <meta property="og:title" content={title} />
      <meta property="og:description" content={description} />
      <meta property="og:url" content={url} />
      <meta property="og:image" content={ogImage} />
      <meta property="og:type" content="website" />
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={title} />
      <meta name="twitter:description" content={description} />
      {scripts.map((s, i) => (
        <script key={i} type="application/ld+json">
          {JSON.stringify(s)}
        </script>
      ))}
    </Helmet>
  )
}

export function localBusinessSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': ['LocalBusiness', 'Dentist'],
    name: CLINIC.name,
    image: `${CLINIC.website}/og-default.jpg`,
    description: 'Comprehensive dental and aesthetic treatments in Gurugram, led by Dr. Tanvi Yadav.',
    address: {
      '@type': 'PostalAddress',
      streetAddress: 'House No. 659, Sector 52',
      addressLocality: 'Gurugram',
      addressRegion: 'Haryana',
      postalCode: '122001',
      addressCountry: 'IN',
    },
    telephone: CLINIC.phone,
    email: CLINIC.email,
    url: CLINIC.website,
    priceRange: '₹₹',
    openingHoursSpecification: [
      {
        '@type': 'OpeningHoursSpecification',
        dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'],
        opens: CLINIC.hours.open,
        closes: CLINIC.hours.close,
      },
    ],
    aggregateRating: {
      '@type': 'AggregateRating',
      ratingValue: String(CLINIC.rating),
      reviewCount: String(CLINIC.reviewCount),
      bestRating: '5',
      worstRating: '1',
    },
  }
}

export function breadcrumbSchema(items: { label: string; href?: string }[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: item.label,
      ...(item.href ? { item: `${CLINIC.website}${item.href}` } : {}),
    })),
  }
}

export function faqSchema(faqs: { question: string; answer: string }[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map((f) => ({
      '@type': 'Question',
      name: f.question,
      acceptedAnswer: { '@type': 'Answer', text: f.answer },
    })),
  }
}

export function medicalProcedureSchema(name: string, description: string) {
  return {
    '@context': 'https://schema.org',
    '@type': 'MedicalProcedure',
    name,
    description,
    performer: { '@type': 'Person', name: 'Dr. Tanvi Yadav', honorificSuffix: 'MDS' },
    provider: { '@type': 'LocalBusiness', name: CLINIC.name, telephone: CLINIC.phone },
  }
}
