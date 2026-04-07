import { sanityClient } from './client'

const isSanityConfigured =
  process.env.NEXT_PUBLIC_SANITY_PROJECT_ID &&
  process.env.NEXT_PUBLIC_SANITY_PROJECT_ID !== 'placeholder' &&
  process.env.NEXT_PUBLIC_SANITY_PROJECT_ID !== 'your-project-id'

async function safeFetch<T>(
  query: string,
  params: Record<string, unknown> = {},
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  options?: any
): Promise<T | null> {
  if (!isSanityConfigured) return null
  try {
    return await sanityClient.fetch<T>(query, params, options)
  } catch (e) {
    console.warn('[Sanity] fetch failed:', e)
    return null
  }
}

// ─── Types ────────────────────────────────────────────────────────────────────

export interface SanityImage {
  _type: 'image'
  asset: {
    _ref: string
    _type: 'reference'
  }
  alt?: string
}

export interface HomepageHero {
  _id: string
  heading: string
  subheading?: string
  ctaText: string
  ctaLink: string
  image: SanityImage
}

export interface BrandStatement {
  _id: string
  quote: string
  attribution?: string
}

export interface AboutContent {
  _id: string
  heroImage: SanityImage
  heading: string
  body: unknown[] // Portable Text
  pullQuote: string
  philosophy: unknown[]
}

export interface JournalPost {
  _id: string
  _createdAt: string
  title: string
  slug: { current: string }
  excerpt: string
  featuredImage: SanityImage
  body: unknown[]
  category: string
  publishedAt: string
}

export interface Retailer {
  _id: string
  name: string
  url: string
  city?: string
  country?: string
  logo?: SanityImage
}

export interface Banner {
  _id: string
  message: string
  link?: string
  active: boolean
}

// ─── Queries ─────────────────────────────────────────────────────────────────

export async function getHomepageHero(): Promise<HomepageHero | null> {
  return safeFetch<HomepageHero>(
    `*[_type == "homepageHero"] | order(_updatedAt desc) [0]`,
    {},
    { next: { revalidate: 3600, tags: ['homepage'] } }
  )
}

export async function getBrandStatement(): Promise<BrandStatement | null> {
  return safeFetch<BrandStatement>(
    `*[_type == "brandStatement"] | order(_updatedAt desc) [0]`,
    {},
    { next: { revalidate: 3600, tags: ['homepage'] } }
  )
}

export async function getAboutContent(): Promise<AboutContent | null> {
  return safeFetch<AboutContent>(
    `*[_type == "about"] [0]`,
    {},
    { next: { revalidate: 3600, tags: ['about'] } }
  )
}

export async function getJournalPosts(limit = 12): Promise<JournalPost[]> {
  const result = await safeFetch<JournalPost[]>(
    `*[_type == "journalPost"] | order(publishedAt desc) [0...$limit] {
      _id, _createdAt, title, slug, excerpt, featuredImage, category, publishedAt
    }`,
    { limit },
    { next: { revalidate: 3600, tags: ['journal'] } }
  )
  return result ?? []
}

export async function getJournalPostBySlug(slug: string): Promise<JournalPost | null> {
  return safeFetch<JournalPost>(
    `*[_type == "journalPost" && slug.current == $slug] [0]`,
    { slug },
    { next: { revalidate: 3600, tags: [`journal-${slug}`] } }
  )
}

export async function getRetailers(): Promise<Retailer[]> {
  const result = await safeFetch<Retailer[]>(
    `*[_type == "retailer"] | order(name asc)`,
    {},
    { next: { revalidate: 86400, tags: ['retailers'] } }
  )
  return result ?? []
}

export async function getActiveBanner(): Promise<Banner | null> {
  return safeFetch<Banner>(
    `*[_type == "banner" && active == true] | order(_updatedAt desc) [0]`,
    {},
    { next: { revalidate: 300, tags: ['banner'] } }
  )
}
