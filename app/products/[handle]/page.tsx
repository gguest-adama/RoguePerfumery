import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import Image from 'next/image'
import { getProductByHandle, formatPrice } from '@/lib/shopify/queries'
import { ProductDetail } from '@/components/product/ProductDetail'

export const revalidate = 3600

interface ProductPageProps {
  params: Promise<{ handle: string }>
}

export async function generateMetadata({ params }: ProductPageProps): Promise<Metadata> {
  const { handle } = await params
  const product = await getProductByHandle(handle)
  if (!product) return { title: 'Product Not Found' }

  return {
    title: product.title,
    description:
      product.rogueMetafields?.short_descriptor || product.description.slice(0, 160),
    openGraph: {
      title: product.title,
      images: product.featuredImage ? [{ url: product.featuredImage.url }] : [],
    },
  }
}

export default async function ProductPage({ params }: ProductPageProps) {
  const { handle } = await params
  const product = await getProductByHandle(handle)

  if (!product) notFound()

  return <ProductDetail product={product} />
}
