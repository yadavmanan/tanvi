import { Star } from 'lucide-react'
import './star-rating.css'

interface StarRatingProps {
  value: number
  count?: number
  showCount?: boolean
  size?: number
}

export function StarRating({ value, count, showCount, size = 18 }: StarRatingProps) {
  const stars = [1, 2, 3, 4, 5]
  return (
    <span className="star-rating" role="img" aria-label={`Rated ${value} out of 5 stars${count ? ` from ${count} reviews` : ''}`}>
      {stars.map((s) => (
        <Star
          key={s}
          size={size}
          fill={s <= Math.round(value) ? 'var(--gold-500)' : 'none'}
          stroke="var(--gold-500)"
          strokeWidth={1.5}
          aria-hidden="true"
        />
      ))}
      {showCount && (
        <span className="star-rating-count">
          {value.toFixed(1)} {count ? `(${count} reviews)` : ''}
        </span>
      )}
    </span>
  )
}
