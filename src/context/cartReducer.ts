import type { CartItem, Product } from '../types'
import { MAX_QUANTITY } from '../utils/cart'

export type CartAction =
  | { type: 'add'; product: Product; quantity?: number }
  | { type: 'remove'; productId: number }
  | { type: 'setQuantity'; productId: number; quantity: number }
  | { type: 'clear' }

export const CART_STORAGE_KEY = 'react-ecommerce-store:cart'

function clamp(quantity: number): number {
  return Math.min(MAX_QUANTITY, Math.max(1, Math.floor(quantity)))
}

export function cartReducer(state: CartItem[], action: CartAction): CartItem[] {
  switch (action.type) {
    case 'add': {
      const quantity = action.quantity ?? 1
      const existing = state.find((item) => item.product.id === action.product.id)
      if (existing) {
        return state.map((item) =>
          item.product.id === action.product.id
            ? { ...item, quantity: clamp(item.quantity + quantity) }
            : item,
        )
      }
      return [...state, { product: action.product, quantity: clamp(quantity) }]
    }
    case 'remove':
      return state.filter((item) => item.product.id !== action.productId)
    case 'setQuantity': {
      if (action.quantity < 1) return state.filter((item) => item.product.id !== action.productId)
      return state.map((item) =>
        item.product.id === action.productId ? { ...item, quantity: clamp(action.quantity) } : item,
      )
    }
    case 'clear':
      return []
    default:
      return state
  }
}

export function loadCart(storage: Pick<Storage, 'getItem'> = localStorage): CartItem[] {
  try {
    const raw = storage.getItem(CART_STORAGE_KEY)
    if (!raw) return []
    const parsed: unknown = JSON.parse(raw)
    if (!Array.isArray(parsed)) return []
    return parsed.filter(
      (item): item is CartItem =>
        typeof item === 'object' &&
        item !== null &&
        typeof item.quantity === 'number' &&
        item.quantity > 0 &&
        typeof item.product === 'object' &&
        item.product !== null &&
        typeof item.product.id === 'number' &&
        typeof item.product.price === 'number',
    )
  } catch {
    return []
  }
}
