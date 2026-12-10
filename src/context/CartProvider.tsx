import { useCallback, useEffect, useMemo, useReducer, type ReactNode } from 'react'
import type { Product } from '../types'
import { getItemCount, getShipping, getSubtotal, roundMoney } from '../utils/cart'
import { CartContext, type CartContextValue } from './cartContext'
import { CART_STORAGE_KEY, cartReducer, loadCart } from './cartReducer'

export function CartProvider({ children }: { children: ReactNode }) {
  const [items, dispatch] = useReducer(cartReducer, undefined, () => loadCart())

  useEffect(() => {
    try {
      localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(items))
    } catch {
      // storage may be unavailable (private mode / quota); the cart still works in memory
    }
  }, [items])

  const addItem = useCallback(
    (product: Product, quantity = 1) => dispatch({ type: 'add', product, quantity }),
    [],
  )
  const removeItem = useCallback((productId: number) => dispatch({ type: 'remove', productId }), [])
  const setQuantity = useCallback(
    (productId: number, quantity: number) => dispatch({ type: 'setQuantity', productId, quantity }),
    [],
  )
  const clear = useCallback(() => dispatch({ type: 'clear' }), [])

  const value = useMemo<CartContextValue>(() => {
    const subtotal = getSubtotal(items)
    const shipping = getShipping(subtotal)
    return {
      items,
      itemCount: getItemCount(items),
      subtotal,
      shipping,
      total: roundMoney(subtotal + shipping),
      addItem,
      removeItem,
      setQuantity,
      clear,
    }
  }, [items, addItem, removeItem, setQuantity, clear])

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>
}
