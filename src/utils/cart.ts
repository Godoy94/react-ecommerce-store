import type { CartItem } from '../types'

export const FREE_SHIPPING_THRESHOLD = 299
export const SHIPPING_FEE = 19.9
export const MAX_QUANTITY = 20

export function getSubtotal(items: CartItem[]): number {
  return roundMoney(items.reduce((sum, item) => sum + item.product.price * item.quantity, 0))
}

export function getItemCount(items: CartItem[]): number {
  return items.reduce((sum, item) => sum + item.quantity, 0)
}

export function getShipping(subtotal: number): number {
  if (subtotal === 0 || subtotal >= FREE_SHIPPING_THRESHOLD) return 0
  return SHIPPING_FEE
}

export function getTotal(items: CartItem[]): number {
  const subtotal = getSubtotal(items)
  return roundMoney(subtotal + getShipping(subtotal))
}

export function roundMoney(value: number): number {
  return Math.round(value * 100) / 100
}
