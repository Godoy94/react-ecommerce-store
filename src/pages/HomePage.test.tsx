import { screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { render } from '@testing-library/react'
import { MemoryRouter } from 'react-router-dom'
import { CartProvider } from '../context/CartProvider'
import { ProductsContext } from '../context/productsContext'
import { makeProduct } from '../test/factories'
import { HomePage } from './HomePage'

const products = [
  makeProduct({ id: 1, title: 'Notebook Gamer', price: 5000, category: 'electronics' }),
  makeProduct({ id: 2, title: 'Colar de Prata', price: 150, category: 'jewelery' }),
  makeProduct({ id: 3, title: 'Camiseta Básica', price: 60, category: "men's clothing" }),
]

function renderHome(source: 'api' | 'mock' = 'api') {
  return render(
    <MemoryRouter>
      <ProductsContext.Provider value={{ products, loading: false, source, reload: () => {} }}>
        <CartProvider>
          <HomePage />
        </CartProvider>
      </ProductsContext.Provider>
    </MemoryRouter>,
  )
}

describe('HomePage', () => {
  it('lists products and filters by category', async () => {
    renderHome()
    expect(screen.getAllByRole('article')).toHaveLength(3)
    expect(screen.getByText('3 produtos encontrados')).toBeInTheDocument()

    await userEvent.click(screen.getByRole('button', { name: 'Joias' }))
    expect(screen.getAllByRole('article')).toHaveLength(1)
    expect(screen.getByText('Colar de Prata')).toBeInTheDocument()
  })

  it('searches by text and shows the empty state', async () => {
    renderHome()
    await userEvent.type(screen.getByLabelText('Buscar produtos'), 'camiseta')
    expect(screen.getAllByRole('article')).toHaveLength(1)

    await userEvent.clear(screen.getByLabelText('Buscar produtos'))
    await userEvent.type(screen.getByLabelText('Buscar produtos'), 'inexistente')
    expect(screen.getByText(/nenhum produto encontrado/i)).toBeInTheDocument()

    await userEvent.click(screen.getByRole('button', { name: /limpar filtros/i }))
    expect(screen.getAllByRole('article')).toHaveLength(3)
  })

  it('sorts by price', async () => {
    renderHome()
    await userEvent.selectOptions(screen.getByLabelText('Ordenar por'), 'price-asc')
    const titles = screen.getAllByRole('heading', { level: 3 }).map((h) => h.textContent)
    expect(titles).toEqual(['Camiseta Básica', 'Colar de Prata', 'Notebook Gamer'])
  })

  it('warns when the local fallback catalog is being used', () => {
    renderHome('mock')
    expect(screen.getByText(/catálogo local de demonstração/i)).toBeInTheDocument()
  })
})
