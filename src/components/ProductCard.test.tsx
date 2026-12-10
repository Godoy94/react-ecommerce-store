import { screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { Layout } from './Layout'
import { ProductCard } from './ProductCard'
import { Route, Routes } from 'react-router-dom'
import { makeProduct } from '../test/factories'
import { renderWithProviders } from '../test/renderWithProviders'
import { CART_STORAGE_KEY } from '../context/cartReducer'

describe('ProductCard', () => {
  it('shows the product info with price in BRL and adds it to the cart', async () => {
    const product = makeProduct({ title: 'SSD 1TB', price: 459.9 })
    renderWithProviders(
      <Routes>
        <Route element={<Layout />}>
          <Route index element={<ProductCard product={product} />} />
        </Route>
      </Routes>,
    )

    expect(screen.getByRole('link', { name: 'SSD 1TB' })).toHaveAttribute('href', '/produto/1')
    expect(screen.getByText(/R\$\s*459,90/)).toBeInTheDocument()
    expect(screen.getByLabelText(/0 itens no carrinho/)).toBeInTheDocument()

    await userEvent.click(screen.getByRole('button', { name: /adicionar ao carrinho/i }))

    expect(screen.getByLabelText(/1 item no carrinho/)).toBeInTheDocument()
    expect(JSON.parse(localStorage.getItem(CART_STORAGE_KEY)!)).toHaveLength(1)
  })
})
