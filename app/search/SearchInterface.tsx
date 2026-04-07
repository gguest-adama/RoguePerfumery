'use client'

import React, { useState, useEffect, useRef } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { predictiveSearch, formatPrice } from '@/lib/shopify/queries'
import type { ShopifyProduct } from '@/lib/shopify/types'

export function SearchInterface() {
  const [query, setQuery] = useState('')
  const [results, setResults] = useState<ShopifyProduct[]>([])
  const [loading, setLoading] = useState(false)
  const timeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null)

  useEffect(() => {
    if (!query.trim() || query.length < 2) {
      setResults([])
      return
    }

    if (timeoutRef.current) clearTimeout(timeoutRef.current)

    timeoutRef.current = setTimeout(async () => {
      setLoading(true)
      try {
        const data = await predictiveSearch(query, 10)
        setResults(data.products as ShopifyProduct[])
      } catch {
        setResults([])
      } finally {
        setLoading(false)
      }
    }, 300)

    return () => {
      if (timeoutRef.current) clearTimeout(timeoutRef.current)
    }
  }, [query])

  return (
    <div className="max-w-2xl">
      {/* Search input */}
      <div className="relative">
        <input
          type="search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search fragrances…"
          className="
            w-full bg-transparent border-b border-[var(--color-border)]
            pb-4 text-[var(--color-text)] placeholder:text-[var(--color-muted)]/50
            outline-none focus:border-[var(--color-gold)]
            transition-colors duration-300
            font-display font-light
          "
          style={{ fontSize: 'clamp(1.5rem, 4vw, 3rem)' }}
          aria-label="Search Rogue Perfumery"
          autoFocus
        />
        {loading && (
          <span className="absolute right-0 bottom-4 text-[10px] uppercase tracking-[0.15em] text-[var(--color-muted)]">
            Searching…
          </span>
        )}
      </div>

      {/* Results */}
      {results.length > 0 && (
        <ul className="mt-8 space-y-0 divide-y divide-[var(--color-border)]">
          {results.map((product) => (
            <li key={product.id}>
              <Link
                href={`/products/${product.handle}`}
                className="flex items-center gap-5 py-5 group hover:bg-[var(--color-surface)]/50 -mx-4 px-4 transition-colors"
              >
                <div className="w-12 h-16 bg-[var(--color-surface)] flex-shrink-0 relative overflow-hidden">
                  {product.featuredImage && (
                    <Image
                      src={product.featuredImage.url}
                      alt={product.featuredImage.altText || product.title}
                      fill
                      className="object-cover"
                    />
                  )}
                </div>
                <div className="flex-1">
                  <p className="font-display font-light text-[var(--color-text)] group-hover:text-[var(--color-gold)] transition-colors"
                    style={{ fontSize: 'clamp(1rem, 1.5vw, 1.25rem)' }}>
                    {product.title}
                  </p>
                  <p className="text-xs text-[var(--color-muted)] mt-0.5">
                    {formatPrice(
                      product.priceRange.minVariantPrice.amount,
                      product.priceRange.minVariantPrice.currencyCode
                    )}
                  </p>
                </div>
              </Link>
            </li>
          ))}
        </ul>
      )}

      {query.length >= 2 && results.length === 0 && !loading && (
        <p className="mt-8 text-sm text-[var(--color-muted)]">
          No results for &ldquo;{query}&rdquo;. Try a different term.
        </p>
      )}
    </div>
  )
}
