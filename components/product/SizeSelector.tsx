'use client'

import React from 'react'
import type { ShopifyProductVariant } from '@/lib/shopify/types'
import { formatPrice } from '@/lib/shopify/queries'

interface SizeSelectorProps {
  variants: ShopifyProductVariant[]
  selectedVariantId: string
  onSelect: (variant: ShopifyProductVariant) => void
}

export function SizeSelector({ variants, selectedVariantId, onSelect }: SizeSelectorProps) {
  if (variants.length <= 1) return null

  return (
    <div className="space-y-3">
      <p className="text-[10px] uppercase tracking-[0.2em] text-[var(--color-muted)]">
        Size
      </p>
      <div className="flex flex-wrap gap-2">
        {variants.map((variant) => {
          const selected = variant.id === selectedVariantId
          const unavailable = !variant.availableForSale
          const sizeLabel = variant.selectedOptions.find(o => o.name === 'Size')?.value ?? variant.title

          return (
            <button
              key={variant.id}
              onClick={() => !unavailable && onSelect(variant)}
              disabled={unavailable}
              className={`
                px-5 py-2.5 text-xs uppercase tracking-[0.15em]
                border transition-all duration-200 cursor-pointer
                ${selected
                  ? 'border-[var(--color-gold)] text-[var(--color-gold)]'
                  : unavailable
                    ? 'border-[var(--color-border)]/40 text-[var(--color-muted)]/40 cursor-not-allowed line-through'
                    : 'border-[var(--color-border)] text-[var(--color-muted)] hover:border-[var(--color-text)] hover:text-[var(--color-text)]'
                }
              `}
              aria-pressed={selected}
              aria-label={`${sizeLabel}${unavailable ? ' — sold out' : ''}`}
            >
              {sizeLabel}
              <span className="ml-2 text-[9px] opacity-70">
                {formatPrice(variant.price.amount, variant.price.currencyCode)}
              </span>
            </button>
          )
        })}
      </div>
    </div>
  )
}
