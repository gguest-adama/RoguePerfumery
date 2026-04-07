import { shopifyFetch } from './client'
import type { ShopifyProduct, ShopifyCollection, ShopifyCart, RogueMetafields } from './types'

// ─── Fragments ──────────────────────────────────────────────────────────────

const IMAGE_FRAGMENT = `
  fragment ImageFields on Image {
    url
    altText
    width
    height
  }
`

const PRICE_FRAGMENT = `
  fragment PriceFields on MoneyV2 {
    amount
    currencyCode
  }
`

const PRODUCT_VARIANT_FRAGMENT = `
  fragment VariantFields on ProductVariant {
    id
    title
    availableForSale
    quantityAvailable
    price { ...PriceFields }
    compareAtPrice { ...PriceFields }
    selectedOptions { name value }
  }
`

const PRODUCT_METAFIELDS_FRAGMENT = `
  fragment MetafieldFields on Metafield {
    key
    value
    type
  }
`

const PRODUCT_CORE_FRAGMENT = `
  fragment ProductCore on Product {
    id
    handle
    title
    description
    descriptionHtml
    availableForSale
    tags
    priceRange {
      minVariantPrice { ...PriceFields }
      maxVariantPrice { ...PriceFields }
    }
    featuredImage { ...ImageFields }
    images(first: 6) {
      nodes { ...ImageFields }
    }
    variants(first: 10) {
      nodes { ...VariantFields }
    }
    metafields(identifiers: [
      { namespace: "rogue", key: "olfactory_profile" }
      { namespace: "rogue", key: "notes_top" }
      { namespace: "rogue", key: "notes_heart" }
      { namespace: "rogue", key: "notes_base" }
      { namespace: "rogue", key: "short_descriptor" }
      { namespace: "rogue", key: "batch_info" }
      { namespace: "rogue", key: "production_status" }
      { namespace: "rogue", key: "collection_tier" }
    ]) {
      ...MetafieldFields
    }
  }
`

// ─── Product Queries ─────────────────────────────────────────────────────────

const GET_PRODUCT_BY_HANDLE = `
  ${IMAGE_FRAGMENT}
  ${PRICE_FRAGMENT}
  ${PRODUCT_VARIANT_FRAGMENT}
  ${PRODUCT_METAFIELDS_FRAGMENT}
  ${PRODUCT_CORE_FRAGMENT}

  query GetProductByHandle($handle: String!) {
    productByHandle(handle: $handle) {
      ...ProductCore
    }
  }
`

const GET_ALL_PRODUCTS = `
  ${IMAGE_FRAGMENT}
  ${PRICE_FRAGMENT}
  ${PRODUCT_VARIANT_FRAGMENT}
  ${PRODUCT_METAFIELDS_FRAGMENT}
  ${PRODUCT_CORE_FRAGMENT}

  query GetAllProducts($first: Int!, $after: String) {
    products(first: $first, after: $after) {
      nodes { ...ProductCore }
      pageInfo {
        hasNextPage
        endCursor
      }
    }
  }
`

// ─── Collection Queries ──────────────────────────────────────────────────────

const GET_COLLECTION_BY_HANDLE = `
  ${IMAGE_FRAGMENT}
  ${PRICE_FRAGMENT}
  ${PRODUCT_VARIANT_FRAGMENT}
  ${PRODUCT_METAFIELDS_FRAGMENT}
  ${PRODUCT_CORE_FRAGMENT}

  query GetCollectionByHandle($handle: String!, $first: Int!, $after: String) {
    collectionByHandle(handle: $handle) {
      id
      handle
      title
      description
      image { ...ImageFields }
      products(first: $first, after: $after) {
        nodes { ...ProductCore }
        pageInfo {
          hasNextPage
          endCursor
        }
      }
    }
  }
`

// ─── Cart Mutations ──────────────────────────────────────────────────────────

const CART_FIELDS = `
  fragment CartFields on Cart {
    id
    checkoutUrl
    totalQuantity
    cost {
      subtotalAmount { amount currencyCode }
      totalAmount { amount currencyCode }
      totalTaxAmount { amount currencyCode }
    }
    lines(first: 100) {
      nodes {
        id
        quantity
        cost {
          totalAmount { amount currencyCode }
        }
        merchandise {
          ... on ProductVariant {
            id
            title
            price { amount currencyCode }
            selectedOptions { name value }
            product {
              id
              handle
              title
              featuredImage { url altText width height }
            }
          }
        }
      }
    }
  }
`

const CREATE_CART = `
  ${CART_FIELDS}
  mutation CreateCart($lines: [CartLineInput!]) {
    cartCreate(input: { lines: $lines }) {
      cart { ...CartFields }
      userErrors { field message }
    }
  }
`

const GET_CART = `
  ${CART_FIELDS}
  query GetCart($cartId: ID!) {
    cart(id: $cartId) {
      ...CartFields
    }
  }
`

const ADD_CART_LINES = `
  ${CART_FIELDS}
  mutation AddCartLines($cartId: ID!, $lines: [CartLineInput!]!) {
    cartLinesAdd(cartId: $cartId, lines: $lines) {
      cart { ...CartFields }
      userErrors { field message }
    }
  }
`

const UPDATE_CART_LINES = `
  ${CART_FIELDS}
  mutation UpdateCartLines($cartId: ID!, $lines: [CartLineUpdateInput!]!) {
    cartLinesUpdate(cartId: $cartId, lines: $lines) {
      cart { ...CartFields }
      userErrors { field message }
    }
  }
`

const REMOVE_CART_LINES = `
  ${CART_FIELDS}
  mutation RemoveCartLines($cartId: ID!, $lineIds: [ID!]!) {
    cartLinesRemove(cartId: $cartId, lineIds: $lineIds) {
      cart { ...CartFields }
      userErrors { field message }
    }
  }
`

const PREDICTIVE_SEARCH = `
  query PredictiveSearch($query: String!, $limit: Int!) {
    predictiveSearch(query: $query, limit: $limit, types: [PRODUCT, COLLECTION]) {
      products {
        id
        handle
        title
        featuredImage { url altText width height }
        priceRange {
          minVariantPrice { amount currencyCode }
        }
      }
      collections {
        id
        handle
        title
      }
    }
  }
`

// ─── Helper: parse metafields into typed object ──────────────────────────────

function parseMetafields(product: ShopifyProduct): RogueMetafields {
  const result: RogueMetafields = {}
  for (const mf of product.metafields) {
    if (!mf) continue
    switch (mf.key) {
      case 'olfactory_profile':
        result.olfactory_profile = mf.value
        break
      case 'notes_top':
        result.notes_top = mf.value
        break
      case 'notes_heart':
        result.notes_heart = mf.value
        break
      case 'notes_base':
        result.notes_base = mf.value
        break
      case 'short_descriptor':
        result.short_descriptor = mf.value
        break
      case 'batch_info':
        result.batch_info = mf.value
        break
      case 'production_status':
        result.production_status = mf.value as RogueMetafields['production_status']
        break
      case 'collection_tier':
        result.collection_tier = mf.value as RogueMetafields['collection_tier']
        break
    }
  }
  return result
}

// ─── Exported API functions ──────────────────────────────────────────────────

export async function getProductByHandle(handle: string): Promise<ShopifyProduct | null> {
  try {
    const data = await shopifyFetch<{ productByHandle: ShopifyProduct | null }>({
      query: GET_PRODUCT_BY_HANDLE,
      variables: { handle },
      tags: [`product-${handle}`],
    })
    const product = data.productByHandle
    if (!product) return null
    return { ...product, rogueMetafields: parseMetafields(product) }
  } catch (e) {
    console.error('[Shopify] getProductByHandle failed:', e)
    return null
  }
}

export async function getAllProducts(first = 50): Promise<ShopifyProduct[]> {
  try {
    const data = await shopifyFetch<{
      products: { nodes: ShopifyProduct[] }
    }>({
      query: GET_ALL_PRODUCTS,
      variables: { first },
      tags: ['products'],
    })
    return data.products.nodes.map(p => ({ ...p, rogueMetafields: parseMetafields(p) }))
  } catch (e) {
    console.error('[Shopify] getAllProducts failed:', e)
    return []
  }
}

export async function getCollectionByHandle(
  handle: string,
  first = 24
): Promise<ShopifyCollection | null> {
  try {
    const data = await shopifyFetch<{ collectionByHandle: ShopifyCollection | null }>({
      query: GET_COLLECTION_BY_HANDLE,
      variables: { handle, first },
      tags: [`collection-${handle}`],
    })
    const collection = data.collectionByHandle
    if (!collection) return null
    return {
      ...collection,
      products: {
        ...collection.products,
        nodes: collection.products.nodes.map(p => ({
          ...p,
          rogueMetafields: parseMetafields(p),
        })),
      },
    }
  } catch (e) {
    console.error('[Shopify] getCollectionByHandle failed:', e)
    return null
  }
}

export async function createCart(
  lines: { merchandiseId: string; quantity: number }[]
): Promise<ShopifyCart | null> {
  try {
    const data = await shopifyFetch<{
      cartCreate: { cart: ShopifyCart; userErrors: { message: string }[] }
    }>({
      query: CREATE_CART,
      variables: { lines },
      cache: 'no-store',
    })
    return data.cartCreate.cart
  } catch (e) {
    console.error('[Shopify] createCart failed:', e)
    return null
  }
}

export async function getCart(cartId: string): Promise<ShopifyCart | null> {
  try {
    const data = await shopifyFetch<{ cart: ShopifyCart | null }>({
      query: GET_CART,
      variables: { cartId },
      cache: 'no-store',
    })
    return data.cart
  } catch (e) {
    console.error('[Shopify] getCart failed:', e)
    return null
  }
}

export async function addCartLines(
  cartId: string,
  lines: { merchandiseId: string; quantity: number }[]
): Promise<ShopifyCart | null> {
  try {
    const data = await shopifyFetch<{
      cartLinesAdd: { cart: ShopifyCart }
    }>({
      query: ADD_CART_LINES,
      variables: { cartId, lines },
      cache: 'no-store',
    })
    return data.cartLinesAdd.cart
  } catch (e) {
    console.error('[Shopify] addCartLines failed:', e)
    return null
  }
}

export async function updateCartLines(
  cartId: string,
  lines: { id: string; quantity: number }[]
): Promise<ShopifyCart | null> {
  try {
    const data = await shopifyFetch<{
      cartLinesUpdate: { cart: ShopifyCart }
    }>({
      query: UPDATE_CART_LINES,
      variables: { cartId, lines },
      cache: 'no-store',
    })
    return data.cartLinesUpdate.cart
  } catch (e) {
    console.error('[Shopify] updateCartLines failed:', e)
    return null
  }
}

export async function removeCartLines(
  cartId: string,
  lineIds: string[]
): Promise<ShopifyCart | null> {
  try {
    const data = await shopifyFetch<{
      cartLinesRemove: { cart: ShopifyCart }
    }>({
      query: REMOVE_CART_LINES,
      variables: { cartId, lineIds },
      cache: 'no-store',
    })
    return data.cartLinesRemove.cart
  } catch (e) {
    console.error('[Shopify] removeCartLines failed:', e)
    return null
  }
}

export async function predictiveSearch(query: string, limit = 8) {
  try {
    const data = await shopifyFetch<{
      predictiveSearch: {
        products: ShopifyProduct[]
        collections: { id: string; handle: string; title: string }[]
      }
    }>({
      query: PREDICTIVE_SEARCH,
      variables: { query, limit },
      cache: 'no-store',
    })
    return data.predictiveSearch
  } catch (e) {
    console.error('[Shopify] predictiveSearch failed:', e)
    return { products: [], collections: [] }
  }
}

export function formatPrice(amount: string, currencyCode = 'USD'): string {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: currencyCode,
  }).format(parseFloat(amount))
}
