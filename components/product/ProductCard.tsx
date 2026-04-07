'use client'

import React, { useState } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import type { ShopifyProduct } from '@/lib/shopify/types'
import { formatPrice } from '@/lib/shopify/queries'
import { Badge, ProductStatusBadge } from '@/components/ui/Badge'

interface ProductCardProps {
  product: ShopifyProduct
  isVault?: boolean
}

export function ProductCard({ product, isVault = false }: ProductCardProps) {
  const [imageIndex, setImageIndex] = useState(0)
  const images = product.images.nodes
  const price = product.priceRange.minVariantPrice
  const mf = product.rogueMetafields
  const status = mf?.production_status
  const isSoldOut = !product.availableForSale

  return (
    <article data-card>
      <Link
        href={`/products/${product.handle}`}
        className="group block"
        aria-label={`${product.title} — ${formatPrice(price.amount, price.currencyCode)}`}
      >
        {/* Image container */}
        <div
          className="relative aspect-[3/4] bg-[var(--color-surface)] overflow-hidden mb-4"
          onMouseEnter={() => images.length > 1 && setImageIndex(1)}
          onMouseLeave={() => setImageIndex(0)}
        >
          {images.length > 0 ? (
            <>
              <Image
                src={images[0].url}
                alt={images[0].altText || product.title}
                fill
                className={`object-cover transition-opacity duration-500 ${
                  imageIndex === 1 ? 'opacity-0' : 'opacity-100'
                } ${isVault ? 'grayscale-[30%]' : ''}`}
              />
              {images[1] && (
                <Image
                  src={images[1].url}
                  alt={images[1].altText || product.title}
                  fill
                  className={`object-cover transition-opacity duration-500 ${
                    imageIndex === 1 ? 'opacity-100' : 'opacity-0'
                  } ${isVault ? 'grayscale-[30%]' : ''}`}
                />
              )}
            </>
          ) : (
            <div className="w-full h-full bg-[var(--color-border)]" />
          )}

          {/* Sold out overlay */}
          {isSoldOut && (
            <div className="absolute inset-0 bg-[var(--color-bg)]/40 flex items-center justify-center">
              <span className="text-[10px] uppercase tracking-[0.2em] text-[var(--color-muted)] border border-[var(--color-muted)]/30 px-3 py-1.5">
                {isVault ? 'Archived' : 'Sold Out'}
              </span>
            </div>
          )}

          {/* Status badge — top left */}
          {status && status !== 'active' && (
            <div className="absolute top-3 left-3">
              <ProductStatusBadge status={status} />
            </div>
          )}

          {/* Hover descriptor */}
          {mf?.short_descriptor && (
            <div
              className="
                absolute inset-x-0 bottom-0
                bg-gradient-to-t from-[var(--color-bg)]/90 to-transparent
                px-4 pb-4 pt-8
                opacity-0 group-hover:opacity-100
                transition-opacity duration-300
              "
            >
              <p className="text-[11px] text-[var(--color-muted)] leading-snug line-clamp-2">
                {mf.short_descriptor}
              </p>
            </div>
          )}
        </div>

        {/* Product info */}
        <div className="space-y-2">
          {/* Olfactory tags */}
          {mf?.olfactory_profile && (
            <div className="flex flex-wrap gap-1.5">
              {mf.olfactory_profile.split('|').map((tag) => (
                <Badge key={tag} variant="muted">
                  {tag.trim()}
                </Badge>
              ))}
            </div>
          )}

          {/* Name */}
          <h3
            className="font-display font-light text-[var(--color-text)] leading-snug group-hover:text-[var(--color-gold)] transition-colors duration-300"
            style={{ fontSize: 'clamp(1rem, 1.5vw, 1.3rem)' }}
          >
            {product.title}
          </h3>

          {/* Price */}
          <p className="text-xs text-[var(--color-muted)] font-[var(--font-ui)]">
            {isSoldOut ? (
              <span className="line-through opacity-50">
                {formatPrice(price.amount, price.currencyCode)}
              </span>
            ) : (
              formatPrice(price.amount, price.currencyCode)
            )}
          </p>

          {/* Batch info for vault */}
          {isVault && mf?.batch_info && (
            <p className="text-[10px] uppercase tracking-[0.15em] text-[var(--color-muted)]/60">
              {mf.batch_info}
            </p>
          )}
        </div>
      </Link>
    </article>
  )
}
