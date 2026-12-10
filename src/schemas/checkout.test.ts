import { checkoutSchema } from './checkout'

const valid = {
  name: 'Maria Silva',
  email: 'maria@email.com',
  cpf: '529.982.247-25',
  phone: '(11) 99999-8888',
  cep: '01310-100',
  street: 'Avenida Paulista',
  number: '1000',
  city: 'São Paulo',
  state: 'SP',
  paymentMethod: 'pix',
}

describe('checkoutSchema', () => {
  it('accepts valid data without card info for pix', () => {
    expect(checkoutSchema.safeParse(valid).success).toBe(true)
  })

  it('reports invalid fields with pt-BR messages', () => {
    const result = checkoutSchema.safeParse({ ...valid, name: 'Maria', email: 'x', cpf: '111.111.111-11', cep: '123' })
    expect(result.success).toBe(false)
    if (!result.success) {
      const messages = result.error.issues.map((i) => i.message)
      expect(messages).toEqual(
        expect.arrayContaining(['Informe nome e sobrenome', 'E-mail inválido', 'CPF inválido', 'CEP inválido']),
      )
    }
  })

  it('requires card details only when paying by card', () => {
    const missing = checkoutSchema.safeParse({ ...valid, paymentMethod: 'card' })
    expect(missing.success).toBe(false)

    const ok = checkoutSchema.safeParse({
      ...valid,
      paymentMethod: 'card',
      cardNumber: '4111 1111 1111 1111',
      cardExpiry: '12/99',
      cardCvv: '123',
    })
    expect(ok.success).toBe(true)
  })
})
