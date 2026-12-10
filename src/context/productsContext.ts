import { createContext } from 'react'
import type { Product } from '../types'
import type { ProductSource } from '../services/productService'

export interface ProductsContextValue {
  products: Product[]
  loading: boolean
  source: ProductSource | null
  reload: () => void
}

export const ProductsContext = createContext<ProductsContextValue | null>(null)
