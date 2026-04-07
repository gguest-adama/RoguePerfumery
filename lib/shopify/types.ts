export interface ShopifyImage {
  url: string
  altText: string | null
  width: number
  height: number
}

export interface ShopifyMetafield {
  key: string
  value: string
  type: string
}

export interface ShopifyProductVariant {
  id: string
  title: string
  price: {
    amount: string
    currencyCode: string
  }
  compareAtPrice: {
    amount: string
    currencyCode: string
  } | null
  availableForSale: boolean
  quantityAvailable: number | null
  selectedOptions: {
    name: string
    value: string
  }[]
}

export type ProductionStatus = 'active' | 'limited' | 'final_bottles' | 'archived'
export type CollectionTier = 'current' | 'vault' | 'reserve'

export interface RogueMetafields {
  olfactory_profile?: string
  notes_top?: string
  notes_heart?: string
  notes_base?: string
  short_descriptor?: string
  batch_info?: string
  production_status?: ProductionStatus
  collection_tier?: CollectionTier
}

export interface ShopifyProduct {
  id: string
  handle: string
  title: string
  description: string
  descriptionHtml: string
  priceRange: {
    minVariantPrice: {
      amount: string
      currencyCode: string
    }
    maxVariantPrice: {
      amount: string
      currencyCode: string
    }
  }
  featuredImage: ShopifyImage | null
  images: {
    nodes: ShopifyImage[]
  }
  variants: {
    nodes: ShopifyProductVariant[]
  }
  metafields: (ShopifyMetafield | null)[]
  tags: string[]
  availableForSale: boolean
  rogueMetafields?: RogueMetafields
}

export interface ShopifyCollection {
  id: string
  handle: string
  title: string
  description: string
  image: ShopifyImage | null
  products: {
    nodes: ShopifyProduct[]
    pageInfo: {
      hasNextPage: boolean
      endCursor: string | null
    }
  }
}

export interface CartLine {
  id: string
  quantity: number
  merchandise: {
    id: string
    title: string
    price: {
      amount: string
      currencyCode: string
    }
    product: {
      id: string
      handle: string
      title: string
      featuredImage: ShopifyImage | null
    }
    selectedOptions: {
      name: string
      value: string
    }[]
  }
  cost: {
    totalAmount: {
      amount: string
      currencyCode: string
    }
  }
}

export interface ShopifyCart {
  id: string
  checkoutUrl: string
  totalQuantity: number
  cost: {
    subtotalAmount: {
      amount: string
      currencyCode: string
    }
    totalAmount: {
      amount: string
      currencyCode: string
    }
    totalTaxAmount: {
      amount: string
      currencyCode: string
    } | null
  }
  lines: {
    nodes: CartLine[]
  }
}

export interface CartState {
  cartId: string | null
  cart: ShopifyCart | null
  open: boolean
}
