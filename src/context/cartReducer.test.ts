import { makeProduct } from '../test/factories'
import { CART_STORAGE_KEY, cartReducer, loadCart } from './cartReducer'

const a = makeProduct({ id: 1 })
const b = makeProduct({ id: 2 })

describe('cartReducer', () => {
  it('adds new products and increments existing ones', () => {
    let state = cartReducer([], { type: 'add', product: a })
    state = cartReducer(state, { type: 'add', product: b, quantity: 2 })
    state = cartReducer(state, { type: 'add', product: a })
    expect(state).toEqual([
      { product: a, quantity: 2 },
      { product: b, quantity: 2 },
    ])
  })

  it('caps the quantity at the maximum', () => {
    const state = cartReducer([{ product: a, quantity: 19 }], { type: 'add', product: a, quantity: 10 })
    expect(state[0].quantity).toBe(20)
  })

  it('sets quantity and removes the item when below one', () => {
    const start = [{ product: a, quantity: 2 }]
    expect(cartReducer(start, { type: 'setQuantity', productId: 1, quantity: 5 })[0].quantity).toBe(5)
    expect(cartReducer(start, { type: 'setQuantity', productId: 1, quantity: 0 })).toEqual([])
  })

  it('removes and clears', () => {
    const start = [
      { product: a, quantity: 1 },
      { product: b, quantity: 1 },
    ]
    expect(cartReducer(start, { type: 'remove', productId: 1 })).toEqual([{ product: b, quantity: 1 }])
    expect(cartReducer(start, { type: 'clear' })).toEqual([])
  })
})

describe('loadCart', () => {
  it('returns an empty cart when nothing is stored or data is corrupted', () => {
    expect(loadCart()).toEqual([])
    localStorage.setItem(CART_STORAGE_KEY, '{not json')
    expect(loadCart()).toEqual([])
    localStorage.setItem(CART_STORAGE_KEY, JSON.stringify({ foo: 1 }))
    expect(loadCart()).toEqual([])
  })

  it('restores valid items and drops invalid ones', () => {
    localStorage.setItem(
      CART_STORAGE_KEY,
      JSON.stringify([{ product: a, quantity: 2 }, { product: null, quantity: 1 }, 'x']),
    )
    expect(loadCart()).toEqual([{ product: a, quantity: 2 }])
  })
})
