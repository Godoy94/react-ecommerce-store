import type { CartItem, Order, PaymentMethod } from '../types'
import { getShipping, getSubtotal, roundMoney } from './cart'

export function generateOrderId(random: () => number = Math.random): string {
  const part = () =>
    Math.floor(random() * 36 ** 4)
      .toString(36)
      .toUpperCase()
      .padStart(4, '0')
  return `PED-${part()}${part()}`
}

interface BuildOrderInput {
  items: CartItem[]
  customer: Order['customer']
  paymentMethod: PaymentMethod
  now?: Date
}

export function buildOrder({ items, customer, paymentMethod, now = new Date() }: BuildOrderInput): Order {
  const subtotal = getSubtotal(items)
  const shipping = getShipping(subtotal)
  return {
    id: generateOrderId(),
    createdAt: now.toISOString(),
    items,
    subtotal,
    shipping,
    total: roundMoney(subtotal + shipping),
    customer,
    paymentMethod,
  }
}
