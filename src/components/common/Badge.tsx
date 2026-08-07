import React from 'react'
import { cn } from '../../utils/cn'
import './badge.css'

interface BadgeProps {
  variant?: 'default' | 'accent' | 'success' | 'warn'
  icon?: React.ReactNode
  children: React.ReactNode
  className?: string
}

export function Badge({ variant = 'default', icon, children, className }: BadgeProps) {
  return (
    <span className={cn('badge', `badge-${variant}`, className)}>
      {icon}
      {children}
    </span>
  )
}
