import { useState } from 'react'
import { cn } from '../../utils/cn'
import './before-after-slider.css'

interface BeforeAfterSliderProps {
  beforeSrc: string
  afterSrc: string
  beforeAlt: string
  afterAlt: string
  treatment: string
  caption: string
  consentNote: string
  className?: string
}

export function BeforeAfterSlider({
  beforeSrc,
  afterSrc,
  beforeAlt,
  afterAlt,
  treatment,
  caption,
  consentNote,
  className,
}: BeforeAfterSliderProps) {
  const [position, setPosition] = useState(50)

  return (
    <figure className={cn('before-after', className)}>
      <div className="before-after-frame" style={{ '--reveal': `${position}%` } as React.CSSProperties}>
        <img src={afterSrc} alt={afterAlt} loading="lazy" width={640} height={520} className="before-after-img" />
        <div className="before-after-before">
          <img src={beforeSrc} alt={beforeAlt} loading="lazy" width={640} height={520} className="before-after-img" />
        </div>
        <span className="before-after-label before-label">Before</span>
        <span className="before-after-label after-label">After</span>
        <span className="before-after-handle" aria-hidden="true" />
        <input
          type="range"
          min="0"
          max="100"
          value={position}
          onChange={(event) => setPosition(Number(event.target.value))}
          aria-label={`Reveal before and after image for ${treatment}`}
          className="before-after-range"
        />
      </div>
      <figcaption>
        <strong>{treatment}</strong>
        <span>{caption}</span>
        <em>{consentNote}</em>
      </figcaption>
    </figure>
  )
}