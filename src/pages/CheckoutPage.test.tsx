import { screen, waitFor } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { Route, Routes } from 'react-router-dom'
import { CART_STORAGE_KEY } from '../context/cartReducer'
import { makeProduct } from '../test/factories'
import { renderWithProviders } from '../test/renderWithProviders'
import { CheckoutPage } from './CheckoutPage'
import { OrderConfirmationPage } from './OrderConfirmationPage'

function renderCheckout() {
  localStorage.setItem(
    CART_STORAGE_KEY,
    JSON.stringify([{ product: makeProduct({ id: 3, title: 'Fone Bluetooth', price: 350 }), quantity: 1 }]),
  )
  return renderWithProviders(
    <Routes>
      <Route path="/checkout" element={<CheckoutPage />} />
      <Route path="/pedido-confirmado" element={<OrderConfirmationPage />} />
      <Route path="/" element={<p>home</p>} />
    </Routes>,
    '/checkout',
  )
}

describe('CheckoutPage', () => {
  it('shows validation errors when submitting an empty form', async () => {
    renderCheckout()
    await userEvent.click(screen.getByRole('button', { name: /confirmar pedido/i }))

    expect(await screen.findByText('Informe seu nome completo')).toBeInTheDocument()
    expect(screen.getByText('Informe seu e-mail')).toBeInTheDocument()
    expect(screen.getByText('Informe seu CPF')).toBeInTheDocument()
    expect(screen.getByText('Selecione o estado')).toBeInTheDocument()
  })

  it('rejects an invalid CPF', async () => {
    renderCheckout()
    await userEvent.type(screen.getByLabelText('CPF'), '11111111111')
    await userEvent.click(screen.getByRole('button', { name: /confirmar pedido/i }))
    expect(await screen.findByText('CPF inválido')).toBeInTheDocument()
  })

  it('submits a valid form, clears the cart and shows the order confirmation', async () => {
    const user = userEvent.setup()
    renderCheckout()

    await user.type(screen.getByLabelText('Nome completo'), 'Maria Silva')
    await user.type(screen.getByLabelText('E-mail'), 'maria@email.com')
    await user.type(screen.getByLabelText('Telefone'), '11999998888')
    await user.type(screen.getByLabelText('CPF'), '52998224725')
    expect(screen.getByLabelText('CPF')).toHaveValue('529.982.247-25')
    await user.type(screen.getByLabelText('CEP'), '01310100')
    await user.type(screen.getByLabelText('Rua / Avenida'), 'Avenida Paulista')
    await user.type(screen.getByLabelText('Número'), '1000')
    await user.type(screen.getByLabelText('Cidade'), 'São Paulo')
    await user.selectOptions(screen.getByLabelText('Estado'), 'SP')
    await user.click(screen.getByRole('button', { name: /confirmar pedido/i }))

    expect(await screen.findByRole('heading', { name: /pedido confirmado/i }, { timeout: 3000 })).toBeInTheDocument()
    expect(screen.getByText(/PED-/)).toBeInTheDocument()
    expect(screen.getByText(/Fone Bluetooth/)).toBeInTheDocument()
    await waitFor(() => expect(JSON.parse(localStorage.getItem(CART_STORAGE_KEY)!)).toEqual([]))
  })

  it('asks for card details only when paying by card', async () => {
    const user = userEvent.setup()
    renderCheckout()
    expect(screen.queryByLabelText('Número do cartão')).not.toBeInTheDocument()
    await user.click(screen.getByLabelText('Cartão de crédito'))
    expect(screen.getByLabelText('Número do cartão')).toBeInTheDocument()
  })
})
