import { makeProduct } from '../test/factories'
import { getItemCount, getShipping, getSubtotal, getTotal, SHIPPING_FEE } from './cart'

const items = [
  { product: makeProduct({ id: 1, price: 10.1 }), quantity: 3 },
  { product: makeProduct({ id: 2, price: 20.2 }), quantity: 1 },
]

describe('cart totals', () => {
  it('computes subtotal without floating point drift', () => {
    expect(getSubtotal(items)).toBe(50.5)
  })

  it('counts items by quantity', () => {
    expect(getItemCount(items)).toBe(4)
  })

  it('charges shipping below the free threshold only', () => {
    expect(getShipping(0)).toBe(0)
    expect(getShipping(50)).toBe(SHIPPING_FEE)
    expect(getShipping(299)).toBe(0)
  })

  it('computes the total with shipping', () => {
    expect(getTotal(items)).toBe(70.4)
  })
})
