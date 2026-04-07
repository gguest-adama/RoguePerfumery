'use client'

import React, { useState } from 'react'
import { useCartStore } from '@/lib/store/cart'

interface AddToCartProps {
  variantId: string
  availableForSale: boolean
  productionStatus?: string
}

export function AddToCart({ variantId, availableForSale, productionStatus }: AddToCartProps) {
  const { addItem, loading } = useCartStore()
  const [added, setAdded] = useState(false)

  const handleAdd = async () => {
    if (!availableForSale || loading) return
    await addItem(variantId)
    setAdded(true)
    setTimeout(() => setAdded(false), 2500)
  }

  if (!availableForSale) {
    return (
      <button
        disabled
        className="
          w-full py-4 text-xs uppercase tracking-[0.2em] font-medium
          border border-[var(--color-border)]/40 text-[var(--color-muted)]/40
          cursor-not-allowed
        "
        aria-label="Sold out"
      >
        {productionStatus === 'archived' ? 'Archived' : 'Sold Out'}
      </button>
    )
  }

  return (
    <button
      onClick={handleAdd}
      disabled={loading}
      className={`
        w-full py-4 text-xs uppercase tracking-[0.2em] font-medium
        transition-all duration-300 cursor-pointer
        ${added
          ? 'bg-[var(--color-border)] text-[var(--color-gold)] border border-[var(--color-gold)]/30'
          : 'bg-[var(--color-gold)] text-[var(--color-bg)] hover:bg-[var(--color-gold-light)] border border-[var(--color-gold)]'
        }
        disabled:opacity-60 disabled:cursor-wait
      `}
      aria-label={added ? 'Added to cart' : 'Add to cart'}
    >
      {loading ? 'Adding…' : added ? 'Added to Cart' : 'Add to Cart'}
    </button>
  )
}
