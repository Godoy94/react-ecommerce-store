import { mockProducts } from '../data/mockProducts'
import type { Product } from '../types'

export const API_URL = 'https://fakestoreapi.com/products'

/** Fake Store API prices are in USD; this is a fixed demo exchange rate. */
export const USD_TO_BRL = 5.5

export interface FakeStoreProduct {
  id: number
  title: string
  price: number
  description: string
  category: string
  image: string
  rating?: { rate: number; count: number }
}

export type ProductSource = 'api' | 'mock'

export interface ProductsResult {
  products: Product[]
  source: ProductSource
}

export function normalizeProduct(raw: FakeStoreProduct): Product {
  return {
    id: raw.id,
    title: raw.title.trim(),
    description: raw.description,
    price: Math.round(raw.price * USD_TO_BRL * 100) / 100,
    category: raw.category,
    image: raw.image,
    rating: raw.rating?.rate ?? 0,
    ratingCount: raw.rating?.count ?? 0,
  }
}

export const REQUEST_TIMEOUT_MS = 6000

export async function fetchProducts(
  fetcher: typeof fetch = fetch,
  signal?: AbortSignal,
): Promise<ProductsResult> {
  const controller = new AbortController()
  const timer = setTimeout(() => controller.abort(), REQUEST_TIMEOUT_MS)
  const abortFromOutside = () => controller.abort()
  signal?.addEventListener('abort', abortFromOutside)
  try {
    const response = await fetcher(API_URL, { signal: controller.signal })
    if (!response.ok) throw new Error(`HTTP ${response.status}`)
    const data: unknown = await response.json()
    if (!Array.isArray(data) || data.length === 0) throw new Error('Resposta inválida da API')
    return { products: (data as FakeStoreProduct[]).map(normalizeProduct), source: 'api' }
  } catch (error) {
    if (signal?.aborted) throw error
    return { products: mockProducts, source: 'mock' }
  } finally {
    clearTimeout(timer)
    signal?.removeEventListener('abort', abortFromOutside)
  }
}
