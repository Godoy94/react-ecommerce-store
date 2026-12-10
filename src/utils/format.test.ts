import { formatBRL, maskCep, maskCpf, maskCardNumber, maskExpiry, maskPhone, normalizeText } from './format'

describe('format utils', () => {
  it('formats values in BRL', () => {
    expect(formatBRL(1234.5).replace(/\s/g, ' ')).toBe('R$ 1.234,50')
  })

  it('masks CPF progressively', () => {
    expect(maskCpf('12345678901')).toBe('123.456.789-01')
    expect(maskCpf('123456')).toBe('123.456')
  })

  it('masks CEP, phone, card and expiry', () => {
    expect(maskCep('01310100')).toBe('01310-100')
    expect(maskPhone('11999998888')).toBe('(11) 99999-8888')
    expect(maskPhone('1133334444')).toBe('(11) 3333-4444')
    expect(maskCardNumber('4111111111111111')).toBe('4111 1111 1111 1111')
    expect(maskExpiry('1228')).toBe('12/28')
  })

  it('normalizes text removing accents and case', () => {
    expect(normalizeText('  Eletrônicos ')).toBe('eletronicos')
  })
})
