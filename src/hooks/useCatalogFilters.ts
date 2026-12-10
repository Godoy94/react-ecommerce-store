import { useCallback, useMemo } from 'react'
import { useSearchParams } from 'react-router-dom'
import type { ProductFilters } from '../types'
import { isSortOption } from '../utils/products'

/** Keeps the catalog filters in the URL so searches are shareable and survive navigation. */
export function useCatalogFilters() {
  const [params, setParams] = useSearchParams()

  const sortParam = params.get('ordem')
  const filters = useMemo<ProductFilters>(
    () => ({
      query: params.get('q') ?? '',
      category: params.get('categoria') ?? '',
      sort: isSortOption(sortParam) ? sortParam : 'relevance',
    }),
    [params, sortParam],
  )

  const setFilters = useCallback(
    (changes: Partial<ProductFilters>) => {
      const next = { ...filters, ...changes }
      const search = new URLSearchParams()
      if (next.query) search.set('q', next.query)
      if (next.category) search.set('categoria', next.category)
      if (next.sort !== 'relevance') search.set('ordem', next.sort)
      setParams(search, { replace: true })
    },
    [filters, setParams],
  )

  return { filters, setFilters }
}
