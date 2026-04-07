import type { Metadata } from 'next'
import { getCollectionByHandle } from '@/lib/shopify/queries'
import { ProductGrid } from '@/components/product/ProductGrid'
import { GrainOverlay } from '@/components/ui/GrainOverlay'
import { VaultPageHeader } from './VaultPageHeader'

export const revalidate = 3600

export const metadata: Metadata = {
  title: 'The Vault',
  description:
    'Discontinued batches from Rogue Perfumery. No reformulations, no re-bottles. These are the final runs — archived, documented, beyond recall.',
}

export default async function VaultPage() {
  const collection = await getCollectionByHandle('vault', 48)
  const products = collection?.products.nodes ?? []

  return (
    <div
      className="min-h-screen"
      style={{ backgroundColor: 'var(--color-vault)' }}
    >
      <GrainOverlay opacity={0.08} />

      <VaultPageHeader />

      {/* Products */}
      <div className="relative z-10 max-w-[1440px] mx-auto px-6 md:px-10 lg:px-16 pb-32">
        <div
          className="h-px mb-14"
          style={{ background: 'linear-gradient(90deg, var(--color-vault-accent)50, transparent)' }}
          aria-hidden="true"
        />

        <ProductGrid
          products={products}
          isVault
          emptyMessage="The Vault is currently empty. Check back as batches retire."
        />

        {/* Archive note */}
        <div className="mt-20 pt-12 border-t border-[var(--color-vault-accent)]/20">
          <p className="text-[10px] uppercase tracking-[0.2em] text-[var(--color-muted)]/60 max-w-lg leading-relaxed">
            Sold-out items remain in The Vault permanently. They are part of the record — not removed from history simply because they can no longer be purchased.
          </p>
        </div>
      </div>
    </div>
  )
}
