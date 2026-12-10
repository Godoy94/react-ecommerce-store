import { Link, Navigate, useLocation } from 'react-router-dom'
import { OrderSummary } from '../components/OrderSummary'
import type { Order, PaymentMethod } from '../types'
import { formatBRL } from '../utils/format'

const PAYMENT_LABELS: Record<PaymentMethod, string> = {
  pix: 'Pix',
  card: 'Cartão de crédito',
  boleto: 'Boleto bancário',
}

export function OrderConfirmationPage() {
  const location = useLocation()
  const order = (location.state as { order?: Order } | null)?.order

  if (!order) return <Navigate to="/" replace />

  return (
    <section className="confirmation" aria-labelledby="titulo-pedido">
      <div className="confirmation__icon" aria-hidden="true">✓</div>
      <h1 id="titulo-pedido">Pedido confirmado!</h1>
      <p>
        Obrigado, <strong>{order.customer.name}</strong>! Enviamos os detalhes para{' '}
        <strong>{order.customer.email}</strong>.
      </p>
      <p className="confirmation__id">
        Número do pedido: <strong>{order.id}</strong>
      </p>

      <div className="confirmation__box">
        <h2>Itens</h2>
        <ul className="mini-list">
          {order.items.map(({ product, quantity }) => (
            <li key={product.id}>
              <span>
                {quantity}× {product.title}
              </span>
              <span>{formatBRL(product.price * quantity)}</span>
            </li>
          ))}
        </ul>
        <OrderSummary subtotal={order.subtotal} shipping={order.shipping} total={order.total} />
        <p>
          <strong>Pagamento:</strong> {PAYMENT_LABELS[order.paymentMethod]}
        </p>
        <p>
          <strong>Entrega em:</strong> {order.customer.address}
        </p>
      </div>

      <Link to="/" className="btn btn--primary">
        Continuar comprando
      </Link>
    </section>
  )
}
