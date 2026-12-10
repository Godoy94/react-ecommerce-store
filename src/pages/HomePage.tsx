import { useMemo } from 'react'
import { ProductCard } from '../components/ProductCard'
import { ProductFilters } from '../components/ProductFilters'
import { useCatalogFilters } from '../hooks/useCatalogFilters'
import { useProducts } from '../hooks/useProducts'
import { filterAndSortProducts, getCategories } from '../utils/products'

export function HomePage() {
  const { products, loading, source, reload } = useProducts()
  const { filters, setFilters } = useCatalogFilters()

  const categories = useMemo(() => getCategories(products), [products])
  const visible = useMemo(() => filterAndSortProducts(products, filters), [products, filters])

  return (
    <>
      <section className="hero">
        <h1>Tudo o que você procura, em um só lugar</h1>
        <p>Eletrônicos, moda e joias com frete grátis acima de R$ 299,00.</p>
      </section>

      {source === 'mock' && (
        <div className="notice" role="status">
          Não foi possível carregar a API agora. Exibindo o catálogo local de demonstração.{' '}
          <button type="button" className="link-button" onClick={reload}>
            Tentar novamente
          </button>
        </div>
      )}

      {loading ? (
        <div className="grid" aria-busy="true" aria-label="Carregando produtos">
          {Array.from({ length: 8 }, (_, i) => (
            <div key={i} className="card card--skeleton" />
          ))}
        </div>
      ) : (
        <>
          <ProductFilters
            filters={filters}
            categories={categories}
            onChange={setFilters}
            resultCount={visible.length}
          />
          {visible.length === 0 ? (
            <div className="empty">
              <p>Nenhum produto encontrado para sua busca.</p>
              <button
                type="button"
                className="btn"
                onClick={() => setFilters({ query: '', category: '', sort: 'relevance' })}
              >
                Limpar filtros
              </button>
            </div>
          ) : (
            <div className="grid">
              {visible.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          )}
        </>
      )}
    </>
  )
}
