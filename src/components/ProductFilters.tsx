import type { ProductFilters as Filters, SortOption } from '../types'
import { getCategoryLabel, SORT_OPTIONS } from '../utils/products'

interface ProductFiltersProps {
  filters: Filters
  categories: string[]
  onChange: (changes: Partial<Filters>) => void
  resultCount: number
}

export function ProductFilters({ filters, categories, onChange, resultCount }: ProductFiltersProps) {
  return (
    <section className="filters" aria-label="Filtros">
      <div className="field filters__search">
        <label htmlFor="busca">Buscar produtos</label>
        <input
          id="busca"
          type="search"
          placeholder="Ex.: jaqueta, SSD, colar..."
          value={filters.query}
          onChange={(e) => onChange({ query: e.target.value })}
        />
      </div>
      <div className="field">
        <label htmlFor="ordenar">Ordenar por</label>
        <select
          id="ordenar"
          value={filters.sort}
          onChange={(e) => onChange({ sort: e.target.value as SortOption })}
        >
          {SORT_OPTIONS.map((o) => (
            <option key={o.value} value={o.value}>
              {o.label}
            </option>
          ))}
        </select>
      </div>
      <div className="chips" role="group" aria-label="Categorias">
        <button
          type="button"
          className={`chip ${filters.category === '' ? 'chip--active' : ''}`}
          aria-pressed={filters.category === ''}
          onClick={() => onChange({ category: '' })}
        >
          Todas
        </button>
        {categories.map((category) => (
          <button
            key={category}
            type="button"
            className={`chip ${filters.category === category ? 'chip--active' : ''}`}
            aria-pressed={filters.category === category}
            onClick={() => onChange({ category })}
          >
            {getCategoryLabel(category)}
          </button>
        ))}
      </div>
      <p className="filters__count" role="status">
        {resultCount} {resultCount === 1 ? 'produto encontrado' : 'produtos encontrados'}
      </p>
    </section>
  )
}
