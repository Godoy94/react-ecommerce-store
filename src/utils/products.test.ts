import { makeProduct } from '../test/factories'
import { filterAndSortProducts, getCategories } from './products'

const products = [
  makeProduct({ id: 1, title: 'Jaqueta Azul', price: 300, category: "men's clothing", rating: 3 }),
  makeProduct({ id: 2, title: 'SSD 1TB', price: 450, category: 'electronics', rating: 5 }),
  makeProduct({ id: 3, title: 'Colar de Ouro', price: 200, category: 'jewelery', rating: 4 }),
  makeProduct({ id: 4, title: 'Brinco', description: 'Peça em ouro', price: 100, category: 'jewelery', rating: 4 }),
]

describe('filterAndSortProducts', () => {
  const base = { query: '', category: '', sort: 'relevance' as const }

  it('returns everything in original order by default', () => {
    expect(filterAndSortProducts(products, base).map((p) => p.id)).toEqual([1, 2, 3, 4])
  })

  it('filters by category', () => {
    const result = filterAndSortProducts(products, { ...base, category: 'jewelery' })
    expect(result.map((p) => p.id)).toEqual([3, 4])
  })

  it('searches title and description ignoring accents and case', () => {
    expect(filterAndSortProducts(products, { ...base, query: 'OURO' }).map((p) => p.id)).toEqual([3, 4])
    expect(filterAndSortProducts(products, { ...base, query: 'peca' }).map((p) => p.id)).toEqual([4])
  })

  it('sorts by price ascending and descending', () => {
    expect(filterAndSortProducts(products, { ...base, sort: 'price-asc' }).map((p) => p.id)).toEqual([4, 3, 1, 2])
    expect(filterAndSortProducts(products, { ...base, sort: 'price-desc' }).map((p) => p.id)).toEqual([2, 1, 3, 4])
  })

  it('sorts by name and rating', () => {
    expect(filterAndSortProducts(products, { ...base, sort: 'name' }).map((p) => p.title)).toEqual([
      'Brinco',
      'Colar de Ouro',
      'Jaqueta Azul',
      'SSD 1TB',
    ])
    expect(filterAndSortProducts(products, { ...base, sort: 'rating' })[0].id).toBe(2)
  })

  it('does not mutate the input array', () => {
    const copy = [...products]
    filterAndSortProducts(products, { ...base, sort: 'price-desc' })
    expect(products).toEqual(copy)
  })

  it('lists unique categories', () => {
    expect(getCategories(products)).toEqual(["men's clothing", 'electronics', 'jewelery'])
  })
})
