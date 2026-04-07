import type { Metadata } from 'next'
import { getCollectionByHandle } from '@/lib/shopify/queries'
import { ProductGrid } from '@/components/product/ProductGrid'
import { GrainOverlay } from '@/components/ui/GrainOverlay'

export const metadata: Metadata = {
  title: 'Discovery Sets — Sample the Collection',
  description:
    'Not sure where to start? Rogue Perfumery Discovery Sets let you sample the full range before committing.',
}

export const revalidate = 3600

export default async function DiscoveryPage() {
  const collection = await getCollectionByHandle('discovery-sets', 12)
  const products = collection?.products.nodes ?? []

  return (
    <div className="min-h-screen bg-[var(--color-bg)]">
      <GrainOverlay opacity={0.04} />

      <div className="relative z-10 max-w-[1440px] mx-auto px-6 md:px-10 lg:px-16 pt-36 pb-20">
        <p className="text-[10px] uppercase tracking-[0.25em] text-[var(--color-gold)] mb-8 font-medium">
          Discovery
        </p>
        <h1
          className="font-display font-light tracking-[-0.02em] text-[var(--color-text)] max-w-2xl mb-8"
          style={{ fontSize: 'clamp(2.5rem, 6vw, 6rem)', lineHeight: '1.0' }}
        >
          Try before<br />you commit.
        </h1>
        <p
          className="text-[var(--color-muted)] max-w-lg leading-relaxed"
          style={{ fontSize: 'clamp(0.85rem, 1.5vw, 1rem)' }}
        >
          A curated selection of hand-poured samples from the current collection and The Vault. The best way to understand what makes Rogue different before purchasing a full bottle.
        </p>
      </div>

      <div className="h-px mx-6 md:mx-10 lg:mx-16 bg-[var(--color-border)] mb-16" aria-hidden="true" />

      <div className="relative z-10 max-w-[1440px] mx-auto px-6 md:px-10 lg:px-16 pb-32">
        <ProductGrid
          products={products}
          emptyMessage="Discovery sets coming soon. Check back shortly."
        />
      </div>
    </div>
  )
}
