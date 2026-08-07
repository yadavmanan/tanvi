import React from 'react'
import { cn } from '../../utils/cn'

interface ContainerProps {
  width?: 'full' | 'narrow' | 'normal'
  as?: React.ElementType
  className?: string
  children: React.ReactNode
}

export function Container({ width = 'normal', as: Tag = 'div', className, children }: ContainerProps) {
  const widthClass = width === 'narrow' ? 'container-narrow' : width === 'full' ? '' : 'container'
  return <Tag className={cn(widthClass, className)}>{children}</Tag>
}
