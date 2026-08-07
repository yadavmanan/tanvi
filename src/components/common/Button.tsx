import React from 'react'
import { Link } from 'react-router-dom'
import { Loader2 } from 'lucide-react'
import { cn } from '../../utils/cn'
import './button.css'

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'ghost'
  size?: 'sm' | 'md' | 'lg'
  loading?: boolean
  leftIcon?: React.ReactNode
  rightIcon?: React.ReactNode
  as?: 'button'
}

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ variant = 'primary', size = 'md', loading, leftIcon, rightIcon, className, children, disabled, ...props }, ref) => {
    return (
      <button
        ref={ref}
        className={cn('btn', `btn-${variant}`, `btn-${size}`, className)}
        disabled={disabled || loading}
        {...props}
      >
        {loading ? <Loader2 className="btn-spinner" size={18} aria-hidden="true" /> : leftIcon}
        <span>{children}</span>
        {!loading && rightIcon}
      </button>
    )
  }
)
Button.displayName = 'Button'

interface LinkButtonProps extends React.AnchorHTMLAttributes<HTMLAnchorElement> {
  variant?: 'primary' | 'secondary' | 'ghost'
  size?: 'sm' | 'md' | 'lg'
  leftIcon?: React.ReactNode
  rightIcon?: React.ReactNode
}

export function LinkButton({ variant = 'primary', size = 'md', leftIcon, rightIcon, className, children, ...props }: LinkButtonProps) {
  return (
    <a className={cn('btn', `btn-${variant}`, `btn-${size}`, className)} {...props}>
      {leftIcon}
      <span>{children}</span>
      {rightIcon}
    </a>
  )
}

interface NavButtonProps {
  to: string
  variant?: 'primary' | 'secondary' | 'ghost'
  size?: 'sm' | 'md' | 'lg'
  leftIcon?: React.ReactNode
  rightIcon?: React.ReactNode
  className?: string
  children: React.ReactNode
}

export function NavButton({ to, variant = 'primary', size = 'md', leftIcon, rightIcon, className, children }: NavButtonProps) {
  return (
    <Link to={to} className={cn('btn', `btn-${variant}`, `btn-${size}`, className)}>
      {leftIcon}
      <span>{children}</span>
      {rightIcon}
    </Link>
  )
}
