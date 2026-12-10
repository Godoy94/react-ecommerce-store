import { useEffect, useState } from 'react'
import { useCart } from '../hooks/useCart'
import type { Product } from '../types'

interface AddToCartButtonProps {
  product: Product
  quantity?: number
  className?: string
}

export function AddToCartButton({ product, quantity = 1, className = '' }: AddToCartButtonProps) {
  const { addItem } = useCart()
  const [added, setAdded] = useState(false)

  useEffect(() => {
    if (!added) return
    const timer = setTimeout(() => setAdded(false), 1500)
    return () => clearTimeout(timer)
  }, [added])

  return (
    <button
      type="button"
      className={`btn btn--primary ${className}`}
      onClick={() => {
        addItem(product, quantity)
        setAdded(true)
      }}
    >
      {added ? 'Adicionado ✓' : 'Adicionar ao carrinho'}
      <span className="sr-only" role="status">
        {added ? `${product.title} adicionado ao carrinho` : ''}
      </span>
    </button>
  )
}
