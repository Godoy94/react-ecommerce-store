import { MAX_QUANTITY } from '../utils/cart'

interface QuantityControlProps {
  value: number
  label: string
  onChange: (quantity: number) => void
  min?: number
}

export function QuantityControl({ value, label, onChange, min = 1 }: QuantityControlProps) {
  return (
    <div className="qty" role="group" aria-label={`Quantidade de ${label}`}>
      <button
        type="button"
        onClick={() => onChange(value - 1)}
        disabled={value <= min}
        aria-label={`Diminuir quantidade de ${label}`}
      >
        −
      </button>
      <output aria-live="polite">{value}</output>
      <button
        type="button"
        onClick={() => onChange(value + 1)}
        disabled={value >= MAX_QUANTITY}
        aria-label={`Aumentar quantidade de ${label}`}
      >
        +
      </button>
    </div>
  )
}
