import type { Product, ProductFilters, SortOption } from '../types'
import { normalizeText } from './format'

export const CATEGORY_LABELS: Record<string, string> = {
  electronics: 'Eletrônicos',
  jewelery: 'Joias',
  "men's clothing": 'Moda masculina',
  "women's clothing": 'Moda feminina',
}

export const SORT_OPTIONS: { value: SortOption; label: string }[] = [
  { value: 'relevance', label: 'Relevância' },
  { value: 'price-asc', label: 'Menor preço' },
  { value: 'price-desc', label: 'Maior preço' },
  { value: 'name', label: 'Nome (A-Z)' },
  { value: 'rating', label: 'Melhor avaliados' },
]

export function getCategoryLabel(category: string): string {
  return CATEGORY_LABELS[category] ?? category
}

export function getCategories(products: Product[]): string[] {
  return Array.from(new Set(products.map((p) => p.category)))
}

export function isSortOption(value: string | null): value is SortOption {
  return SORT_OPTIONS.some((o) => o.value === value)
}

export function filterAndSortProducts(products: Product[], filters: ProductFilters): Product[] {
  const query = normalizeText(filters.query)

  const filtered = products.filter((product) => {
    const matchesCategory = !filters.category || product.category === filters.category
    const matchesQuery =
      !query ||
      normalizeText(product.title).includes(query) ||
      normalizeText(product.description).includes(query)
    return matchesCategory && matchesQuery
  })

  const sorted = [...filtered]
  switch (filters.sort) {
    case 'price-asc':
      sorted.sort((a, b) => a.price - b.price)
      break
    case 'price-desc':
      sorted.sort((a, b) => b.price - a.price)
      break
    case 'name':
      sorted.sort((a, b) => a.title.localeCompare(b.title, 'pt-BR'))
      break
    case 'rating':
      sorted.sort((a, b) => b.rating - a.rating || b.ratingCount - a.ratingCount)
      break
    default:
      break
  }
  return sorted
}
