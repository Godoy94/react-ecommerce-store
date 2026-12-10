import { z } from 'zod'
import { onlyDigits } from '../utils/format'
import { isValidCpf, isValidExpiry, isValidLuhn } from '../utils/validators'

export const BRAZILIAN_STATES = [
  'AC', 'AL', 'AP', 'AM', 'BA', 'CE', 'DF', 'ES', 'GO', 'MA', 'MT', 'MS', 'MG', 'PA',
  'PB', 'PR', 'PE', 'PI', 'RJ', 'RN', 'RS', 'RO', 'RR', 'SC', 'SP', 'SE', 'TO',
] as const

export const checkoutSchema = z
  .object({
    name: z
      .string()
      .trim()
      .min(1, 'Informe seu nome completo')
      .refine((v) => v === '' || v.split(/\s+/).length >= 2, 'Informe nome e sobrenome'),
    email: z.string().trim().min(1, 'Informe seu e-mail').email('E-mail inválido'),
    cpf: z
      .string()
      .min(1, 'Informe seu CPF')
      .refine((v) => v === '' || isValidCpf(v), 'CPF inválido'),
    phone: z
      .string()
      .min(1, 'Informe seu telefone')
      .refine((v) => v === '' || [10, 11].includes(onlyDigits(v).length), 'Telefone inválido'),
    cep: z
      .string()
      .min(1, 'Informe o CEP')
      .refine((v) => v === '' || onlyDigits(v).length === 8, 'CEP inválido'),
    street: z.string().trim().min(3, 'Informe o endereço'),
    number: z.string().trim().min(1, 'Informe o número'),
    complement: z.string().trim().optional(),
    city: z.string().trim().min(2, 'Informe a cidade'),
    state: z.enum(BRAZILIAN_STATES, { errorMap: () => ({ message: 'Selecione o estado' }) }),
    paymentMethod: z.enum(['pix', 'card', 'boleto']),
    cardNumber: z.string().optional(),
    cardExpiry: z.string().optional(),
    cardCvv: z.string().optional(),
  })
  .superRefine((data, ctx) => {
    if (data.paymentMethod !== 'card') return
    if (!data.cardNumber || !isValidLuhn(data.cardNumber)) {
      ctx.addIssue({ code: 'custom', path: ['cardNumber'], message: 'Número de cartão inválido' })
    }
    if (!data.cardExpiry || !isValidExpiry(data.cardExpiry)) {
      ctx.addIssue({ code: 'custom', path: ['cardExpiry'], message: 'Validade inválida' })
    }
    if (!data.cardCvv || !/^\d{3,4}$/.test(data.cardCvv)) {
      ctx.addIssue({ code: 'custom', path: ['cardCvv'], message: 'CVV inválido' })
    }
  })

export type CheckoutFormValues = z.infer<typeof checkoutSchema>
