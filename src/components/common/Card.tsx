import React from 'react'
import { Link } from 'react-router-dom'
import { cn } from '../../utils/cn'
import './card.css'

interface CardProps {
  href?: string
  className?: string
  hoverable?: boolean
  children: React.ReactNode
}

export function Card({ href, className, hoverable = true, children }: CardProps) {
  const classes = cn('card', hoverable && 'card-hoverable', className)
  if (href) {
    const isExternal = href.startsWith('http')
    if (isExternal) {
      return (
        <a href={href} className={classes} target="_blank" rel="noopener noreferrer">
          {children}
        </a>
      )
    }
    return (
      <Link to={href} className={classes}>
        {children}
      </Link>
    )
  }
  return <div className={classes}>{children}</div>
}
