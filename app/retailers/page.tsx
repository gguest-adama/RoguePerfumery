import type { Metadata } from 'next'
import Link from 'next/link'
import { getRetailers } from '@/lib/sanity/queries'
import { GrainOverlay } from '@/components/ui/GrainOverlay'
import { ScrollFade } from '@/components/animations/ScrollFade'

export const metadata: Metadata = {
  title: 'Authorized Retailers',
  description:
    'Find Rogue Perfumery at authorized retailers including LuckyScent, Indigo Perfumery, American Perfumer, and more.',
}

export const revalidate = 86400

const FALLBACK_RETAILERS = [
  { _id: '1', name: 'LuckyScent', url: 'https://luckyscent.com', city: 'Los Angeles', country: 'US' },
  { _id: '2', name: 'Indigo Perfumery', url: 'https://indigoperfumery.com', city: 'Detroit', country: 'US' },
  { _id: '3', name: 'American Perfumer', url: 'https://americanperfumer.com', city: 'Online', country: 'US' },
  { _id: '4', name: 'Osswald NYC', url: 'https://osswaldnyc.com', city: 'New York', country: 'US' },
]

export default async function RetailersPage() {
  const sanityRetailers = await getRetailers()
  const retailers = sanityRetailers.length > 0 ? sanityRetailers : FALLBACK_RETAILERS

  return (
    <div className="min-h-screen bg-[var(--color-bg)]">
      <GrainOverlay opacity={0.04} />

      <div className="relative z-10 max-w-[1440px] mx-auto px-6 md:px-10 lg:px-16 pt-36 pb-20">
        <p className="text-[10px] uppercase tracking-[0.25em] text-[var(--color-gold)] mb-8 font-medium">
          Where to Find Us
        </p>
        <h1
          className="font-display font-light tracking-[-0.02em] text-[var(--color-text)] max-w-xl mb-8"
          style={{ fontSize: 'clamp(2.5rem, 6vw, 5.5rem)', lineHeight: '1.0' }}
        >
          Authorized<br />Retailers.
        </h1>
        <p
          className="text-[var(--color-muted)] max-w-md leading-relaxed"
          style={{ fontSize: 'clamp(0.85rem, 1.5vw, 1rem)' }}
        >
          Rogue Perfumery is available through a curated network of independent fragrance retailers who understand the work.
        </p>
      </div>

      <div className="h-px mx-6 md:mx-10 lg:mx-16 bg-[var(--color-border)] mb-16" aria-hidden="true" />

      <div className="relative z-10 max-w-[1440px] mx-auto px-6 md:px-10 lg:px-16 pb-32">
        <ul className="divide-y divide-[var(--color-border)]">
          {retailers.map((retailer, i) => (
            <ScrollFade as="li" key={retailer._id} delay={i * 0.05} className="py-6">
              <a
                href={retailer.url}
                target="_blank"
                rel="noopener noreferrer"
                className="
                  group flex items-center justify-between
                  hover:text-[var(--color-gold)] transition-colors duration-300
                "
              >
                <div>
                  <p className="font-display font-light text-[var(--color-text)] group-hover:text-[var(--color-gold)] transition-colors"
                    style={{ fontSize: 'clamp(1.1rem, 2vw, 1.6rem)' }}>
                    {retailer.name}
                  </p>
                  {(retailer.city || retailer.country) && (
                    <p className="text-[10px] uppercase tracking-[0.15em] text-[var(--color-muted)] mt-1">
                      {[retailer.city, retailer.country].filter(Boolean).join(', ')}
                    </p>
                  )}
                </div>
                <span className="text-[10px] uppercase tracking-[0.18em] text-[var(--color-muted)] group-hover:text-[var(--color-gold)] transition-colors flex items-center gap-2">
                  Visit
                  <span className="block w-5 h-px bg-current transition-all duration-300 group-hover:w-8" aria-hidden="true" />
                </span>
              </a>
            </ScrollFade>
          ))}
        </ul>

        <div className="mt-16 pt-12 border-t border-[var(--color-border)]">
          <p className="text-[10px] uppercase tracking-[0.18em] text-[var(--color-muted)] mb-4">
            Wholesale Inquiries
          </p>
          <p className="text-sm text-[var(--color-muted)] max-w-md leading-relaxed">
            If you are an independent fragrance retailer interested in carrying Rogue Perfumery, contact{' '}
            <a
              href="mailto:wholesale@rogueperfumery.com"
              className="text-[var(--color-gold)] hover:text-[var(--color-gold-light)] transition-colors"
            >
              wholesale@rogueperfumery.com
            </a>
          </p>
        </div>
      </div>
    </div>
  )
}
