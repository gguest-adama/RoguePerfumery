'use client'

import { useEffect } from 'react'
import { useCartStore } from '@/lib/store/cart'

export function CartHydration() {
  const hydrateCart = useCartStore((s) => s.hydrateCart)

  useEffect(() => {
    hydrateCart()
  }, [hydrateCart])

  return null
}
