'use client'

import React, { useRef, useEffect } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import type { ShopifyProduct } from '@/lib/shopify/types'
import { ProductCard } from './ProductCard'

interface ProductGridProps {
  products: ShopifyProduct[]
  isVault?: boolean
  emptyMessage?: string
}

export function ProductGrid({
  products,
  isVault = false,
  emptyMessage = 'No products found.',
}: ProductGridProps) {
  const gridRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const grid = gridRef.current
    if (!grid || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    const cards = grid.querySelectorAll<HTMLElement>('[data-card]')
    gsap.set(cards, { opacity: 0, y: 40 })

    ScrollTrigger.create({
      trigger: grid,
      start: 'top 85%',
      once: true,
      onEnter: () => {
        gsap.to(cards, {
          opacity: 1,
          y: 0,
          duration: 0.8,
          stagger: 0.08,
          ease: 'power3.out',
        })
      },
    })
  }, [products])

  if (products.length === 0) {
    return (
      <div className="py-24 text-center">
        <p className="text-[var(--color-muted)] text-sm">{emptyMessage}</p>
      </div>
    )
  }

  return (
    <div
      ref={gridRef}
      className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-x-5 gap-y-14"
    >
      {products.map((product) => (
        <ProductCard key={product.id} product={product} isVault={isVault} />
      ))}
    </div>
  )
}
