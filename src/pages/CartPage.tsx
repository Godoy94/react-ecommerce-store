import { Link } from 'react-router-dom'
import { OrderSummary } from '../components/OrderSummary'
import { QuantityControl } from '../components/QuantityControl'
import { useCart } from '../hooks/useCart'
import { formatBRL } from '../utils/format'

export function CartPage() {
  const { items, subtotal, shipping, total, setQuantity, removeItem, clear } = useCart()

  if (items.length === 0) {
    return (
      <div className="empty">
        <h1>Seu carrinho está vazio</h1>
        <p>Que tal dar uma olhada nas nossas ofertas?</p>
        <Link to="/" className="btn btn--primary">
          Ver produtos
        </Link>
      </div>
    )
  }

  return (
    <>
      <h1>Carrinho</h1>
      <div className="cart">
        <ul className="cart__list" aria-label="Itens do carrinho">
          {items.map(({ product, quantity }) => (
            <li key={product.id} className="cart__item">
              <Link to={`/produto/${product.id}`} className="cart__thumb">
                <img src={product.image} alt="" />
              </Link>
              <div className="cart__info">
                <Link to={`/produto/${product.id}`} className="cart__name">
                  {product.title}
                </Link>
                <span className="cart__unit">{formatBRL(product.price)} cada</span>
                <button type="button" className="link-button" onClick={() => removeItem(product.id)}>
                  Remover
                  <span className="sr-only"> {product.title}</span>
                </button>
              </div>
              <QuantityControl
                value={quantity}
                label={product.title}
                onChange={(q) => setQuantity(product.id, q)}
              />
              <strong className="cart__line-total">{formatBRL(product.price * quantity)}</strong>
            </li>
          ))}
        </ul>
        <aside className="cart__aside" aria-label="Resumo do pedido">
          <h2>Resumo</h2>
          <OrderSummary subtotal={subtotal} shipping={shipping} total={total} />
          <Link to="/checkout" className="btn btn--primary btn--block">
            Finalizar compra
          </Link>
          <button type="button" className="btn btn--block" onClick={clear}>
            Esvaziar carrinho
          </button>
        </aside>
      </div>
    </>
  )
}
