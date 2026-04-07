'use client'

import React, { useRef, useEffect } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import type { ShopifyProduct } from '@/lib/shopify/types'
import { ProductCard } from '@/components/product/ProductCard'

gsap.registerPlugin(ScrollTrigger)

interface CollectionStripProps {
  products: ShopifyProduct[]
  heading?: string
}

export function CollectionStrip({
  products,
  heading = 'Current Collection',
}: CollectionStripProps) {
  const sectionRef = useRef<HTMLElement>(null)
  const gridRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const grid = gridRef.current
    if (!grid || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    const cards = grid.querySelectorAll<HTMLElement>('[data-card]')
    gsap.set(cards, { opacity: 0, y: 40 })

    ScrollTrigger.create({
      trigger: grid,
      start: 'top 80%',
      once: true,
      onEnter: () => {
        gsap.to(cards, {
          opacity: 1,
          y: 0,
          duration: 0.8,
          stagger: 0.1,
          ease: 'power3.out',
        })
      },
    })
  }, [products])

  return (
    <section
      ref={sectionRef}
      id="collection-strip"
      className="py-24 md:py-32 max-w-[1440px] mx-auto px-6 md:px-10 lg:px-16"
    >
      {/* Header */}
      <div className="flex items-end justify-between mb-14">
        <div>
          <p className="text-[10px] uppercase tracking-[0.22em] text-[var(--color-gold)] mb-3">
            Rogue Perfumery
          </p>
          <h2 className="font-display font-light text-[var(--color-text)]"
            style={{ fontSize: 'clamp(1.8rem, 4vw, 3.5rem)' }}>
            {heading}
          </h2>
        </div>
        <a
          href="/collections/current-collection"
          className="
            hidden md:flex items-center gap-3
            text-[10px] uppercase tracking-[0.18em] text-[var(--color-muted)]
            hover:text-[var(--color-gold)] transition-colors group
          "
        >
          <span>View All</span>
          <span className="block w-8 h-px bg-current transition-all duration-300 group-hover:w-12" aria-hidden="true" />
        </a>
      </div>

      {/* Product grid */}
      <div
        ref={gridRef}
        className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-x-5 gap-y-12"
      >
        {products.slice(0, 8).map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>

      {/* Mobile view all */}
      <div className="mt-12 flex justify-center md:hidden">
        <a
          href="/collections/current-collection"
          className="text-xs uppercase tracking-[0.2em] text-[var(--color-gold)] border border-[var(--color-gold)]/30 px-8 py-3 hover:border-[var(--color-gold)] transition-colors"
        >
          View All
        </a>
      </div>
    </section>
  )
}
