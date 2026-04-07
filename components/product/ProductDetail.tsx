'use client'

import React, { useState } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import type { ShopifyProduct, ShopifyProductVariant } from '@/lib/shopify/types'
import { formatPrice } from '@/lib/shopify/queries'
import { Badge, ProductStatusBadge } from '@/components/ui/Badge'
import { SizeSelector } from './SizeSelector'
import { AddToCart } from './AddToCart'
import { NotesAccordion } from './NotesAccordion'
import { GrainOverlay } from '@/components/ui/GrainOverlay'

interface ProductDetailProps {
  product: ShopifyProduct
}

export function ProductDetail({ product }: ProductDetailProps) {
  const variants = product.variants.nodes
  const [selectedVariant, setSelectedVariant] = useState<ShopifyProductVariant>(variants[0])
  const [activeImage, setActiveImage] = useState(0)
  const images = product.images.nodes
  const mf = product.rogueMetafields ?? {}
  const isVault = mf.collection_tier === 'vault'

  return (
    <div
      className="min-h-screen pt-20"
      style={{ backgroundColor: isVault ? 'var(--color-vault)' : 'var(--color-bg)' }}
    >
      <GrainOverlay opacity={isVault ? 0.07 : 0.04} />

      {/* Breadcrumb */}
      <div className="relative z-10 max-w-[1440px] mx-auto px-6 md:px-10 lg:px-16 pt-8 pb-4">
        <nav aria-label="Breadcrumb">
          <ol className="flex items-center gap-2 text-[10px] uppercase tracking-[0.15em] text-[var(--color-muted)]">
            <li><Link href="/" className="hover:text-[var(--color-gold)] transition-colors">Home</Link></li>
            <li aria-hidden="true">/</li>
            <li>
              <Link
                href={isVault ? '/the-vault' : '/collections/current-collection'}
                className="hover:text-[var(--color-gold)] transition-colors"
              >
                {isVault ? 'The Vault' : 'Collection'}
              </Link>
            </li>
            <li aria-hidden="true">/</li>
            <li className="text-[var(--color-text)]">{product.title}</li>
          </ol>
        </nav>
      </div>

      {/* Main grid */}
      <div className="relative z-10 max-w-[1440px] mx-auto px-6 md:px-10 lg:px-16 py-8">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-16 items-start">

          {/* ─── Left: Imagery ─── */}
          <div className="space-y-3 md:sticky md:top-24">
            {/* Main image */}
            <div className="relative aspect-[4/5] bg-[var(--color-surface)] overflow-hidden">
              {images.length > 0 ? (
                images.map((img, i) => (
                  <Image
                    key={img.url}
                    src={img.url}
                    alt={img.altText || product.title}
                    fill
                    priority={i === 0}
                    className={`object-cover transition-opacity duration-500 ${
                      i === activeImage ? 'opacity-100' : 'opacity-0'
                    } ${isVault ? 'grayscale-[20%]' : ''}`}
                  />
                ))
              ) : (
                <div className="w-full h-full bg-[var(--color-border)]" />
              )}
            </div>

            {/* Thumbnails */}
            {images.length > 1 && (
              <div className="flex gap-2">
                {images.slice(0, 5).map((img, i) => (
                  <button
                    key={img.url}
                    onClick={() => setActiveImage(i)}
                    className={`
                      relative w-16 h-20 flex-shrink-0 overflow-hidden
                      border transition-all duration-200 cursor-pointer
                      ${i === activeImage
                        ? 'border-[var(--color-gold)]'
                        : 'border-[var(--color-border)] hover:border-[var(--color-muted)]'
                      }
                    `}
                    aria-label={`View image ${i + 1}`}
                    aria-pressed={i === activeImage}
                  >
                    <Image
                      src={img.url}
                      alt={img.altText || `${product.title} view ${i + 1}`}
                      fill
                      className="object-cover"
                    />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* ─── Right: Product info ─── */}
          <div className="space-y-7">
            {/* Status badges */}
            <div className="flex flex-wrap gap-2">
              <ProductStatusBadge status={mf.production_status} />
              {isVault && <Badge variant="vault">The Vault</Badge>}
            </div>

            {/* Title */}
            <h1
              className="font-display font-light text-[var(--color-text)] leading-[1.05] tracking-[-0.02em]"
              style={{ fontSize: 'clamp(2rem, 4vw, 3.5rem)' }}
            >
              {product.title}
            </h1>

            {/* Olfactory profile */}
            {mf.olfactory_profile && (
              <div className="flex flex-wrap gap-2">
                {mf.olfactory_profile.split('|').map((tag) => (
                  <Badge key={tag} variant="gold">
                    {tag.trim()}
                  </Badge>
                ))}
              </div>
            )}

            {/* Short descriptor */}
            {mf.short_descriptor && (
              <p
                className="font-display font-light italic text-[var(--color-text)]/70 leading-relaxed"
                style={{ fontSize: 'clamp(1rem, 2vw, 1.3rem)' }}
              >
                {mf.short_descriptor}
              </p>
            )}

            {/* Price */}
            <p className="font-display font-light text-[var(--color-text)]"
              style={{ fontSize: 'clamp(1.2rem, 2vw, 1.6rem)' }}>
              {formatPrice(
                selectedVariant?.price.amount ?? product.priceRange.minVariantPrice.amount,
                selectedVariant?.price.currencyCode ?? product.priceRange.minVariantPrice.currencyCode
              )}
            </p>

            {/* Size selector */}
            <SizeSelector
              variants={variants}
              selectedVariantId={selectedVariant?.id}
              onSelect={setSelectedVariant}
            />

            {/* Add to cart */}
            <AddToCart
              variantId={selectedVariant?.id}
              availableForSale={selectedVariant?.availableForSale ?? false}
              productionStatus={mf.production_status}
            />

            {/* Batch / production note */}
            {mf.batch_info && (
              <p className="text-[10px] uppercase tracking-[0.15em] text-[var(--color-muted)]/60">
                {mf.batch_info}
              </p>
            )}

            {/* Accordion — notes, story, details, shipping */}
            <div className="pt-4">
              <NotesAccordion
                metafields={mf}
                descriptionHtml={product.descriptionHtml}
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
