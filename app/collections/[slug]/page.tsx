import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { getCollectionByHandle } from '@/lib/shopify/queries'
import { ProductGrid } from '@/components/product/ProductGrid'
import { GrainOverlay } from '@/components/ui/GrainOverlay'

export const revalidate = 3600

interface CollectionPageProps {
  params: Promise<{ slug: string }>
}

export async function generateMetadata({ params }: CollectionPageProps): Promise<Metadata> {
  const { slug } = await params
  const collection = await getCollectionByHandle(slug)

  return {
    title: collection?.title ?? 'Collection',
    description: collection?.description ?? 'Browse the Rogue Perfumery collection.',
  }
}

const COLLECTION_LABELS: Record<string, { heading: string; subheading: string }> = {
  'current-collection': {
    heading: 'Current Collection',
    subheading: 'In production. In bottles. Ready.',
  },
  'vault': {
    heading: 'The Vault',
    subheading: 'Discontinued batches. No reformulations.',
  },
  'reserve': {
    heading: 'Reserve Collection',
    subheading: 'All-natural. Extremely limited.',
  },
  'discovery-sets': {
    heading: 'Discovery Sets',
    subheading: 'Sample the range before committing.',
  },
  'bundles': {
    heading: 'Bundles',
    subheading: 'Curated combinations.',
  },
}

export default async function CollectionPage({ params }: CollectionPageProps) {
  const { slug } = await params
  const collection = await getCollectionByHandle(slug, 48)

  if (!collection) notFound()

  const label = COLLECTION_LABELS[slug] ?? {
    heading: collection.title,
    subheading: collection.description,
  }
  const isVault = slug === 'vault' || slug === 'the-vault'

  return (
    <div
      className="min-h-screen pt-32"
      style={{ backgroundColor: isVault ? 'var(--color-vault)' : 'var(--color-bg)' }}
    >
      <div className="relative overflow-hidden">
        <GrainOverlay opacity={isVault ? 0.07 : 0.04} />

        {/* Page header */}
        <div className="relative z-10 max-w-[1440px] mx-auto px-6 md:px-10 lg:px-16 pt-12 pb-16">
          <p
            className="text-[10px] uppercase tracking-[0.25em] font-medium mb-5"
            style={{ color: isVault ? 'var(--color-vault-accent)' : 'var(--color-gold)' }}
          >
            Rogue Perfumery
          </p>
          <h1
            className="font-display font-light tracking-[-0.02em] text-[var(--color-text)] mb-4"
            style={{ fontSize: 'clamp(2.5rem, 6vw, 5rem)' }}
          >
            {label.heading}
          </h1>
          {label.subheading && (
            <p className="text-[var(--color-muted)] max-w-md" style={{ fontSize: 'clamp(0.85rem, 1.5vw, 1rem)' }}>
              {label.subheading}
            </p>
          )}
        </div>

        {/* Divider */}
        <div
          className="mx-6 md:mx-10 lg:mx-16 h-px mb-16"
          style={{
            background: isVault
              ? 'linear-gradient(90deg, var(--color-vault-accent)40, transparent)'
              : 'var(--color-border)',
          }}
          aria-hidden="true"
        />

        {/* Products */}
        <div className="relative z-10 max-w-[1440px] mx-auto px-6 md:px-10 lg:px-16 pb-32">
          <ProductGrid
            products={collection.products.nodes}
            isVault={isVault}
            emptyMessage="No products in this collection at this time."
          />
        </div>
      </div>
    </div>
  )
}
