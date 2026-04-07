'use client'

import React from 'react'
import Link from 'next/link'

type ButtonVariant = 'primary' | 'secondary' | 'ghost' | 'vault'
type ButtonSize = 'sm' | 'md' | 'lg'

interface ButtonProps {
  children: React.ReactNode
  variant?: ButtonVariant
  size?: ButtonSize
  href?: string
  onClick?: () => void
  disabled?: boolean
  fullWidth?: boolean
  type?: 'button' | 'submit' | 'reset'
  className?: string
  'aria-label'?: string
}

const variantClasses: Record<ButtonVariant, string> = {
  primary: `
    bg-[var(--color-gold)] text-[var(--color-bg)]
    hover:bg-[var(--color-gold-light)]
    border border-[var(--color-gold)]
  `,
  secondary: `
    bg-transparent text-[var(--color-text)]
    border border-[var(--color-border)]
    hover:border-[var(--color-gold)] hover:text-[var(--color-gold)]
  `,
  ghost: `
    bg-transparent text-[var(--color-muted)]
    border border-transparent
    hover:text-[var(--color-text)]
  `,
  vault: `
    bg-[var(--color-vault-accent)] text-[var(--color-text)]
    border border-[var(--color-vault-accent)]
    hover:opacity-90
  `,
}

const sizeClasses: Record<ButtonSize, string> = {
  sm: 'px-4 py-2 text-xs tracking-[0.15em]',
  md: 'px-7 py-3 text-xs tracking-[0.18em]',
  lg: 'px-10 py-4 text-sm tracking-[0.18em]',
}

export function Button({
  children,
  variant = 'primary',
  size = 'md',
  href,
  onClick,
  disabled,
  fullWidth,
  type = 'button',
  className = '',
  'aria-label': ariaLabel,
}: ButtonProps) {
  const base = `
    inline-flex items-center justify-center
    uppercase font-[var(--font-ui)]
    transition-all duration-300
    cursor-pointer select-none
    disabled:opacity-40 disabled:cursor-not-allowed
    ${variantClasses[variant]}
    ${sizeClasses[size]}
    ${fullWidth ? 'w-full' : ''}
    ${className}
  `

  if (href) {
    return (
      <Link href={href} className={base} aria-label={ariaLabel}>
        {children}
      </Link>
    )
  }

  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      className={base}
      aria-label={ariaLabel}
    >
      {children}
    </button>
  )
}
