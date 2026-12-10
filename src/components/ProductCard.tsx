import { Link } from 'react-router-dom'
import type { Product } from '../types'
import { formatBRL } from '../utils/format'
import { getCategoryLabel } from '../utils/products'
import { AddToCartButton } from './AddToCartButton'
import { Rating } from './Rating'

export function ProductCard({ product }: { product: Product }) {
  return (
    <article className="card">
      <Link to={`/produto/${product.id}`} className="card__media" aria-label={`Ver detalhes de ${product.title}`}>
        <img src={product.image} alt="" loading="lazy" />
      </Link>
      <div className="card__body">
        <span className="tag">{getCategoryLabel(product.category)}</span>
        <h3 className="card__title">
          <Link to={`/produto/${product.id}`}>{product.title}</Link>
        </h3>
        <Rating value={product.rating} count={product.ratingCount} />
        <p className="card__price">{formatBRL(product.price)}</p>
        <p className="card__installments">
          ou 3x de {formatBRL(product.price / 3)} sem juros
        </p>
        <AddToCartButton product={product} className="btn--block" />
      </div>
    </article>
  )
}
