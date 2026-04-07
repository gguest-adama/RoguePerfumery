import { Hero } from '@/components/sections/Hero'
import { CollectionStrip } from '@/components/sections/CollectionStrip'
import { BrandStatement } from '@/components/sections/BrandStatement'
import { VaultTeaser } from '@/components/sections/VaultTeaser'
import { MeetThePerfumer } from '@/components/sections/MeetThePerfumer'
import { DiscoveryCTA } from '@/components/sections/DiscoveryCTA'
import { getCollectionByHandle } from '@/lib/shopify/queries'
import { getBrandStatement, getHomepageHero } from '@/lib/sanity/queries'

export const revalidate = 3600

export default async function HomePage() {
  const [currentCollection, heroContent, brandContent] = await Promise.all([
    getCollectionByHandle('current-collection', 8),
    getHomepageHero(),
    getBrandStatement(),
  ])

  const products = currentCollection?.products.nodes ?? []

  return (
    <>
      <Hero
        heading={heroContent?.heading ?? 'Presence\nOver Trends.'}
        subheading={heroContent?.subheading}
        ctaText={heroContent?.ctaText}
        ctaLink={heroContent?.ctaLink}
      />
      <CollectionStrip products={products} />
      <BrandStatement
        quote={brandContent?.quote}
        attribution={brandContent?.attribution}
      />
      <VaultTeaser />
      <MeetThePerfumer />
      <DiscoveryCTA />
    </>
  )
}
