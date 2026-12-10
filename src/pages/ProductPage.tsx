import { useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { AddToCartButton } from '../components/AddToCartButton'
import { QuantityControl } from '../components/QuantityControl'
import { Rating } from '../components/Rating'
import { useProducts } from '../hooks/useProducts'
import { formatBRL } from '../utils/format'
import { getCategoryLabel } from '../utils/products'

export function ProductPage() {
  const { id } = useParams()
  const { products, loading } = useProducts()
  const [quantity, setQuantity] = useState(1)

  if (loading) return <p aria-busy="true">Carregando produto...</p>

  const product = products.find((p) => String(p.id) === id)
  if (!product) {
    return (
      <div className="empty">
        <h1>Produto não encontrado</h1>
        <Link to="/" className="btn">
          Voltar para a vitrine
        </Link>
      </div>
    )
  }

  return (
    <article className="detail">
      <nav aria-label="Você está em" className="breadcrumb">
        <Link to="/">Produtos</Link>
        <span aria-hidden="true"> / </span>
        <Link to={`/?categoria=${encodeURIComponent(product.category)}`}>
          {getCategoryLabel(product.category)}
        </Link>
      </nav>
      <div className="detail__grid">
        <div className="detail__media">
          <img src={product.image} alt={product.title} />
        </div>
        <div className="detail__info">
          <span className="tag">{getCategoryLabel(product.category)}</span>
          <h1>{product.title}</h1>
          <Rating value={product.rating} count={product.ratingCount} />
          <p className="detail__price">{formatBRL(product.price)}</p>
          <p className="card__installments">ou 3x de {formatBRL(product.price / 3)} sem juros</p>
          <p className="detail__description">{product.description}</p>
          <div className="detail__actions">
            <QuantityControl value={quantity} label={product.title} onChange={setQuantity} />
            <AddToCartButton product={product} quantity={quantity} />
          </div>
          <Link to="/carrinho" className="link">
            Ir para o carrinho
          </Link>
        </div>
      </div>
    </article>
  )
}
