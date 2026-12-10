import { screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { CART_STORAGE_KEY } from '../context/cartReducer'
import { makeProduct } from '../test/factories'
import { renderWithProviders } from '../test/renderWithProviders'
import { CartPage } from './CartPage'

describe('CartPage', () => {
  it('shows an empty state', () => {
    renderWithProviders(<CartPage />)
    expect(screen.getByRole('heading', { name: /carrinho está vazio/i })).toBeInTheDocument()
  })

  it('restores items from localStorage and updates quantity, totals and removal', async () => {
    const product = makeProduct({ id: 5, title: 'Colar Ouro', price: 100 })
    localStorage.setItem(CART_STORAGE_KEY, JSON.stringify([{ product, quantity: 1 }]))
    renderWithProviders(<CartPage />)

    expect(screen.getByRole('link', { name: 'Colar Ouro' })).toBeInTheDocument()
    expect(screen.getByText(/R\$\s*119,90/)).toBeInTheDocument() // 100 + frete 19,90

    await userEvent.click(screen.getByRole('button', { name: /aumentar quantidade/i }))
    expect(screen.getByRole('group', { name: /quantidade de colar ouro/i })).toHaveTextContent('2')
    expect(screen.getByText(/R\$\s*219,90/)).toBeInTheDocument() // 200 + frete 19,90
  })

  it('removes an item', async () => {
    const product = makeProduct({ id: 5, title: 'Colar Ouro', price: 400 })
    localStorage.setItem(CART_STORAGE_KEY, JSON.stringify([{ product, quantity: 1 }]))
    renderWithProviders(<CartPage />)

    expect(screen.getByText('Grátis')).toBeInTheDocument()
    await userEvent.click(screen.getByRole('button', { name: /remover/i }))
    expect(screen.getByRole('heading', { name: /carrinho está vazio/i })).toBeInTheDocument()
    expect(JSON.parse(localStorage.getItem(CART_STORAGE_KEY)!)).toEqual([])
  })
})
