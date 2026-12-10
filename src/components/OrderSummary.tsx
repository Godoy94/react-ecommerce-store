import { formatBRL } from '../utils/format'
import { FREE_SHIPPING_THRESHOLD } from '../utils/cart'

interface OrderSummaryProps {
  subtotal: number
  shipping: number
  total: number
}

export function OrderSummary({ subtotal, shipping, total }: OrderSummaryProps) {
  const missing = FREE_SHIPPING_THRESHOLD - subtotal
  return (
    <dl className="summary">
      <div>
        <dt>Subtotal</dt>
        <dd>{formatBRL(subtotal)}</dd>
      </div>
      <div>
        <dt>Frete</dt>
        <dd>{shipping === 0 ? 'Grátis' : formatBRL(shipping)}</dd>
      </div>
      <div className="summary__total">
        <dt>Total</dt>
        <dd>{formatBRL(total)}</dd>
      </div>
      {shipping > 0 && missing > 0 && (
        <p className="summary__hint">
          Faltam {formatBRL(missing)} para ganhar frete grátis.
        </p>
      )}
    </dl>
  )
}
