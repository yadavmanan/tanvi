import { BadgeCheck } from 'lucide-react'
import { StarRating } from '../common/StarRating'
import { Badge } from '../common/Badge'
import type { Testimonial } from '../../data/testimonials'
import './testimonial-card.css'

const platformLabel: Record<Testimonial['platform'], string> = {
  practo: 'Verified on Practo',
  google: 'Verified on Google',
  direct: 'Verified Patient',
}

export function TestimonialCard({ testimonial }: { testimonial: Testimonial }) {
  const initials = testimonial.author
    .split(/\s+/)
    .map((part) => part[0])
    .join('')
    .slice(0, 2)
    .toUpperCase()

  return (
    <figure className="testimonial-card">
      <div className="testimonial-card-topline">
        <div className="testimonial-avatar" aria-hidden="true">{initials}</div>
        <StarRating value={testimonial.rating} />
      </div>
      <blockquote>&ldquo;{testimonial.text}&rdquo;</blockquote>
      <figcaption>
        <strong>{testimonial.author}</strong>
        <span className="testimonial-treatment">{testimonial.treatment}</span>
        <Badge variant="accent" icon={<BadgeCheck size={13} aria-hidden="true" />}>{platformLabel[testimonial.platform]}</Badge>
      </figcaption>
    </figure>
  )
}
