interface RatingProps {
  value: number
  count?: number
}

export function Rating({ value, count }: RatingProps) {
  const rounded = Math.round(value)
  return (
    <span
      className="rating"
      role="img"
      aria-label={`Avaliação ${value.toFixed(1).replace('.', ',')} de 5${count ? `, ${count} avaliações` : ''}`}
    >
      <span aria-hidden="true" className="rating__stars">
        {'★'.repeat(rounded)}
        <span className="rating__empty">{'★'.repeat(5 - rounded)}</span>
      </span>
      {count !== undefined && (
        <span aria-hidden="true" className="rating__count">
          ({count})
        </span>
      )}
    </span>
  )
}
