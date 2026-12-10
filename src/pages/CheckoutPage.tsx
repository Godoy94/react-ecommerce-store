import { zodResolver } from '@hookform/resolvers/zod'
import { useForm } from 'react-hook-form'
import { Link, useNavigate } from 'react-router-dom'
import { FormField } from '../components/FormField'
import { OrderSummary } from '../components/OrderSummary'
import { useCart } from '../hooks/useCart'
import { BRAZILIAN_STATES, checkoutSchema, type CheckoutFormValues } from '../schemas/checkout'
import {
  formatBRL,
  maskCardNumber,
  maskCep,
  maskCpf,
  maskExpiry,
  maskPhone,
  onlyDigits,
} from '../utils/format'
import { buildOrder } from '../utils/order'

type MaskName = 'cpf' | 'phone' | 'cep' | 'cardNumber' | 'cardExpiry' | 'cardCvv'

const masks: Record<MaskName, (value: string) => string> = {
  cpf: maskCpf,
  phone: maskPhone,
  cep: maskCep,
  cardNumber: maskCardNumber,
  cardExpiry: maskExpiry,
  cardCvv: (v) => onlyDigits(v).slice(0, 4),
}

export function CheckoutPage() {
  const { items, subtotal, shipping, total, clear } = useCart()
  const navigate = useNavigate()

  const {
    register,
    handleSubmit,
    watch,
    formState: { errors, isSubmitting },
  } = useForm<CheckoutFormValues>({
    resolver: zodResolver(checkoutSchema),
    defaultValues: { paymentMethod: 'pix', state: undefined },
    mode: 'onBlur',
  })

  const paymentMethod = watch('paymentMethod')

  const field = (name: MaskName) =>
    register(name, {
      onChange: (event) => {
        event.target.value = masks[name](event.target.value)
      },
    })

  if (items.length === 0) {
    return (
      <div className="empty">
        <h1>Não há nada para finalizar</h1>
        <p>Adicione produtos ao carrinho antes de continuar.</p>
        <Link to="/" className="btn btn--primary">
          Ver produtos
        </Link>
      </div>
    )
  }

  const onSubmit = async (values: CheckoutFormValues) => {
    // Simulates the payment gateway round trip.
    await new Promise((resolve) => setTimeout(resolve, 800))
    const order = buildOrder({
      items,
      paymentMethod: values.paymentMethod,
      customer: {
        name: values.name,
        email: values.email,
        address: `${values.street}, ${values.number}${values.complement ? ` - ${values.complement}` : ''}, ${values.city}/${values.state}, CEP ${values.cep}`,
      },
    })
    clear()
    navigate('/pedido-confirmado', { state: { order }, replace: true })
  }

  return (
    <>
      <h1>Finalizar compra</h1>
      <div className="cart">
        <form className="form" onSubmit={handleSubmit(onSubmit)} noValidate aria-label="Dados de entrega e pagamento">
          <fieldset>
            <legend>Dados pessoais</legend>
            <FormField id="name" label="Nome completo" error={errors.name?.message} className="span-2">
              {(a11y) => <input {...a11y} autoComplete="name" {...register('name')} />}
            </FormField>
            <FormField id="email" label="E-mail" error={errors.email?.message}>
              {(a11y) => <input {...a11y} type="email" autoComplete="email" {...register('email')} />}
            </FormField>
            <FormField id="phone" label="Telefone" error={errors.phone?.message}>
              {(a11y) => (
                <input {...a11y} type="tel" inputMode="tel" autoComplete="tel" placeholder="(11) 99999-9999" {...field('phone')} />
              )}
            </FormField>
            <FormField id="cpf" label="CPF" error={errors.cpf?.message}>
              {(a11y) => <input {...a11y} inputMode="numeric" placeholder="000.000.000-00" {...field('cpf')} />}
            </FormField>
          </fieldset>

          <fieldset>
            <legend>Endereço de entrega</legend>
            <FormField id="cep" label="CEP" error={errors.cep?.message}>
              {(a11y) => (
                <input {...a11y} inputMode="numeric" autoComplete="postal-code" placeholder="00000-000" {...field('cep')} />
              )}
            </FormField>
            <FormField id="street" label="Rua / Avenida" error={errors.street?.message} className="span-2">
              {(a11y) => <input {...a11y} autoComplete="address-line1" {...register('street')} />}
            </FormField>
            <FormField id="number" label="Número" error={errors.number?.message}>
              {(a11y) => <input {...a11y} {...register('number')} />}
            </FormField>
            <FormField id="complement" label="Complemento (opcional)" error={errors.complement?.message}>
              {(a11y) => <input {...a11y} autoComplete="address-line2" {...register('complement')} />}
            </FormField>
            <FormField id="city" label="Cidade" error={errors.city?.message}>
              {(a11y) => <input {...a11y} autoComplete="address-level2" {...register('city')} />}
            </FormField>
            <FormField id="state" label="Estado" error={errors.state?.message}>
              {(a11y) => (
                <select {...a11y} defaultValue="" autoComplete="address-level1" {...register('state')}>
                  <option value="" disabled>
                    Selecione
                  </option>
                  {BRAZILIAN_STATES.map((uf) => (
                    <option key={uf} value={uf}>
                      {uf}
                    </option>
                  ))}
                </select>
              )}
            </FormField>
          </fieldset>

          <fieldset>
            <legend>Pagamento</legend>
            <div className="payment span-2" role="radiogroup" aria-label="Forma de pagamento">
              {(
                [
                  ['pix', 'Pix'],
                  ['card', 'Cartão de crédito'],
                  ['boleto', 'Boleto bancário'],
                ] as const
              ).map(([value, label]) => (
                <label key={value} className="radio">
                  <input type="radio" value={value} {...register('paymentMethod')} />
                  {label}
                </label>
              ))}
            </div>
            {paymentMethod === 'card' && (
              <>
                <FormField id="cardNumber" label="Número do cartão" error={errors.cardNumber?.message} className="span-2">
                  {(a11y) => (
                    <input {...a11y} inputMode="numeric" autoComplete="cc-number" placeholder="0000 0000 0000 0000" {...field('cardNumber')} />
                  )}
                </FormField>
                <FormField id="cardExpiry" label="Validade" error={errors.cardExpiry?.message}>
                  {(a11y) => <input {...a11y} inputMode="numeric" autoComplete="cc-exp" placeholder="MM/AA" {...field('cardExpiry')} />}
                </FormField>
                <FormField id="cardCvv" label="CVV" error={errors.cardCvv?.message}>
                  {(a11y) => <input {...a11y} inputMode="numeric" autoComplete="cc-csc" placeholder="123" {...field('cardCvv')} />}
                </FormField>
              </>
            )}
            <p className="muted span-2">
              Ambiente de demonstração: nenhum dado é enviado ou armazenado.
            </p>
          </fieldset>

          <button type="submit" className="btn btn--primary btn--lg" disabled={isSubmitting}>
            {isSubmitting ? 'Processando...' : `Confirmar pedido • ${formatBRL(total)}`}
          </button>
        </form>

        <aside className="cart__aside" aria-label="Resumo do pedido">
          <h2>Resumo</h2>
          <ul className="mini-list">
            {items.map(({ product, quantity }) => (
              <li key={product.id}>
                <span>
                  {quantity}× {product.title}
                </span>
                <span>{formatBRL(product.price * quantity)}</span>
              </li>
            ))}
          </ul>
          <OrderSummary subtotal={subtotal} shipping={shipping} total={total} />
        </aside>
      </div>
    </>
  )
}
