import { isValidCpf, isValidExpiry, isValidLuhn } from './validators'

describe('validators', () => {
  it('validates CPF check digits', () => {
    expect(isValidCpf('529.982.247-25')).toBe(true)
    expect(isValidCpf('529.982.247-24')).toBe(false)
    expect(isValidCpf('111.111.111-11')).toBe(false)
    expect(isValidCpf('123')).toBe(false)
  })

  it('validates card numbers with Luhn', () => {
    expect(isValidLuhn('4111 1111 1111 1111')).toBe(true)
    expect(isValidLuhn('4111 1111 1111 1112')).toBe(false)
    expect(isValidLuhn('1234')).toBe(false)
  })

  it('validates card expiry against the current date', () => {
    const now = new Date(2026, 11, 10)
    expect(isValidExpiry('12/26', now)).toBe(true)
    expect(isValidExpiry('11/26', now)).toBe(false)
    expect(isValidExpiry('13/30', now)).toBe(false)
    expect(isValidExpiry('1230', now)).toBe(false)
  })
})
