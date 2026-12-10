import { useCallback, useEffect, useMemo, useState, type ReactNode } from 'react'
import { fetchProducts, type ProductSource } from '../services/productService'
import type { Product } from '../types'
import { ProductsContext } from './productsContext'

export function ProductsProvider({ children }: { children: ReactNode }) {
  const [products, setProducts] = useState<Product[]>([])
  const [source, setSource] = useState<ProductSource | null>(null)
  const [loading, setLoading] = useState(true)
  const [attempt, setAttempt] = useState(0)

  useEffect(() => {
    const controller = new AbortController()
    setLoading(true)
    fetchProducts(fetch, controller.signal)
      .then((result) => {
        setProducts(result.products)
        setSource(result.source)
        setLoading(false)
      })
      .catch(() => {
        // aborted on unmount
      })
    return () => controller.abort()
  }, [attempt])

  const reload = useCallback(() => setAttempt((n) => n + 1), [])

  const value = useMemo(
    () => ({ products, loading, source, reload }),
    [products, loading, source, reload],
  )

  return <ProductsContext.Provider value={value}>{children}</ProductsContext.Provider>
}
