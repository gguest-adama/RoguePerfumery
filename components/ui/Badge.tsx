import React from 'react'

type BadgeVariant = 'default' | 'gold' | 'muted' | 'vault' | 'limited' | 'final' | 'archived' | 'soldout'

interface BadgeProps {
  children: React.ReactNode
  variant?: BadgeVariant
  className?: string
}

const variantClasses: Record<BadgeVariant, string> = {
  default: 'border-[var(--color-border)] text-[var(--color-muted)]',
  gold: 'border-[var(--color-gold)] text-[var(--color-gold)]',
  muted: 'border-transparent text-[var(--color-muted)]',
  vault: 'border-[var(--color-vault-accent)] text-[var(--color-vault-accent)]',
  limited: 'border-amber-700/60 text-amber-600',
  final: 'border-orange-700/60 text-orange-500',
  archived: 'border-[var(--color-muted)]/40 text-[var(--color-muted)]',
  soldout: 'border-[var(--color-muted)]/30 text-[var(--color-muted)] line-through',
}

export function Badge({ children, variant = 'default', className = '' }: BadgeProps) {
  return (
    <span
      className={`
        inline-block border px-2.5 py-0.5
        text-[10px] font-medium uppercase tracking-[0.18em]
        font-[var(--font-ui)]
        ${variantClasses[variant]}
        ${className}
      `}
    >
      {children}
    </span>
  )
}

import type { ProductionStatus } from '@/lib/shopify/types'

export function ProductStatusBadge({ status }: { status?: ProductionStatus }) {
  if (!status || status === 'active') return null

  const config: Record<Exclude<ProductionStatus, 'active'>, { label: string; variant: BadgeVariant }> = {
    limited: { label: 'Limited Production', variant: 'limited' },
    final_bottles: { label: 'Final Bottles', variant: 'final' },
    archived: { label: 'Archived', variant: 'archived' },
  }

  const { label, variant } = config[status]
  return <Badge variant={variant}>{label}</Badge>
}
