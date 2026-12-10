import { makeProduct } from '../test/factories'
import { buildOrder, generateOrderId } from './order'

describe('order', () => {
  it('generates ids with the expected format', () => {
    expect(generateOrderId()).toMatch(/^PED-[0-9A-Z]{8}$/)
  })

  it('builds an order with totals', () => {
    const order = buildOrder({
      items: [{ product: makeProduct({ price: 100 }), quantity: 2 }],
      customer: { name: 'Ana Souza', email: 'ana@email.com', address: 'Rua A, 1' },
      paymentMethod: 'pix',
      now: new Date('2026-12-10T12:00:00Z'),
    })
    expect(order.subtotal).toBe(200)
    expect(order.shipping).toBeGreaterThan(0)
    expect(order.total).toBe(order.subtotal + order.shipping)
    expect(order.createdAt).toBe('2026-12-10T12:00:00.000Z')
  })
})
