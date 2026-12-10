import type { Product } from '../types'

export function makeProduct(overrides: Partial<Product> = {}): Product {
  return {
    id: 1,
    title: 'Produto de teste',
    description: 'Descrição do produto de teste',
    price: 100,
    category: 'electronics',
    image: 'https://example.com/img.png',
    rating: 4,
    ratingCount: 10,
    ...overrides,
  }
}
