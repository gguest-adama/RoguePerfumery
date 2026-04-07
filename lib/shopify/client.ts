import { createStorefrontApiClient } from '@shopify/storefront-api-client'

const domain = process.env.NEXT_PUBLIC_SHOPIFY_STORE_DOMAIN!
const accessToken = process.env.NEXT_PUBLIC_SHOPIFY_STOREFRONT_ACCESS_TOKEN!

if (!domain || !accessToken) {
  console.warn(
    '[Shopify] Missing environment variables. Set NEXT_PUBLIC_SHOPIFY_STORE_DOMAIN and NEXT_PUBLIC_SHOPIFY_STOREFRONT_ACCESS_TOKEN.'
  )
}

export const shopifyClient = createStorefrontApiClient({
  storeDomain: domain || 'placeholder.myshopify.com',
  apiVersion: '2026-01',
  publicAccessToken: accessToken || 'placeholder',
})

export async function shopifyFetch<T = unknown>({
  query,
  variables,
  cache = 'force-cache',
  tags,
}: {
  query: string
  variables?: Record<string, unknown>
  cache?: RequestCache
  tags?: string[]
}): Promise<T> {
  const { data, errors } = await shopifyClient.request(query, {
    variables,
  })

  if (errors) {
    console.error('[Shopify] GraphQL errors:', errors)
    throw new Error(
      errors.message || 'Shopify Storefront API error'
    )
  }

  return data as T
}
