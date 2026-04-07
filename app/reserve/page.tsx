import type { Metadata } from 'next'
import { getCollectionByHandle } from '@/lib/shopify/queries'
import { ProductGrid } from '@/components/product/ProductGrid'
import { GrainOverlay } from '@/components/ui/GrainOverlay'
import { NotifyForm } from '@/components/ui/NotifyForm'

export const metadata: Metadata = {
  title: 'Reserve Collection',
  description:
    'The Reserve Collection — all-natural, extremely limited fragrances from Rogue Perfumery. Launching Spring 2026.',
}

export const revalidate = 3600

const IS_LIVE = false // Toggle to true when Reserve launches

export default async function ReservePage() {
  const collection = IS_LIVE ? await getCollectionByHandle('reserve', 24) : null
  const products = collection?.products.nodes ?? []

  return (
    <div className="min-h-screen bg-[var(--color-bg)]">
      <GrainOverlay opacity={0.05} />

      <div className="relative z-10 max-w-[1440px] mx-auto px-6 md:px-10 lg:px-16 pt-36 pb-20">
        <p className="text-[10px] uppercase tracking-[0.25em] text-[var(--color-gold)] mb-8 font-medium">
          Coming Spring 2026
        </p>
        <h1
          className="font-display font-light tracking-[-0.02em] text-[var(--color-text)] max-w-3xl mb-8"
          style={{ fontSize: 'clamp(2.5rem, 6vw, 6rem)', lineHeight: '1.0' }}
        >
          Reserve<br />Collection.
        </h1>
        <p
          className="text-[var(--color-muted)] max-w-lg leading-relaxed"
          style={{ fontSize: 'clamp(0.85rem, 1.5vw, 1rem)' }}
        >
          All-natural formulas. Extremely limited production. The Reserve Collection represents Manuel's most uncompromising work — no synthetics, no concessions. Launching with <em className="not-italic font-display font-light italic text-[var(--color-text)]/80">Mousse Illuminée Grand Cru</em> and select companions.
        </p>
      </div>

      <div className="h-px mx-6 md:mx-10 lg:mx-16 bg-[var(--color-border)] mb-16" aria-hidden="true" />

      {IS_LIVE && products.length > 0 ? (
        <div className="relative z-10 max-w-[1440px] mx-auto px-6 md:px-10 lg:px-16 pb-32">
          <ProductGrid products={products} />
        </div>
      ) : (
        /* Pre-launch teaser */
        <div className="relative z-10 max-w-[1440px] mx-auto px-6 md:px-10 lg:px-16 pb-32">
          <div className="max-w-2xl">
            <div className="border border-[var(--color-border)] p-10 space-y-6">
              <p className="font-display font-light italic text-[var(--color-text)]/70"
                style={{ fontSize: 'clamp(1.2rem, 2.5vw, 2rem)' }}>
                Mousse Illuminée Grand Cru
              </p>
              <p className="text-sm text-[var(--color-muted)] leading-relaxed max-w-md">
                A study in aged oakmoss, petrichor, and the particular quiet of forest floor after rain. No synthetics. No shortcuts. Production quantity: TBD.
              </p>
              <div className="pt-4">
                <NotifyForm label="Notify me on release" />
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
