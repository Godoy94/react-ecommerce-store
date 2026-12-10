export interface Product {
  id: number
  title: string
  description: string
  /** Price in BRL */
  price: number
  category: string
  image: string
  rating: number
  ratingCount: number
}

export interface CartItem {
  product: Product
  quantity: number
}

export type SortOption = 'relevance' | 'price-asc' | 'price-desc' | 'name' | 'rating'

export interface ProductFilters {
  query: string
  category: string
  sort: SortOption
}

export type PaymentMethod = 'pix' | 'card' | 'boleto'

export interface Order {
  id: string
  createdAt: string
  items: CartItem[]
  subtotal: number
  shipping: number
  total: number
  customer: {
    name: string
    email: string
    address: string
  }
  paymentMethod: PaymentMethod
}
