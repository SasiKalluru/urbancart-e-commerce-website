'use client'

import { useState } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { CheckCircle2, Loader2, Lock, ShoppingBag } from 'lucide-react'
import { useStore } from '@/components/providers/store-provider'
import { OrderTotals } from '@/components/cart/order-totals'
import { EmptyState } from '@/components/shared/empty-state'
import { FormField } from '@/components/shared/form-field'
import { formatPrice } from '@/lib/format'
import { getProductById } from '@/lib/products'

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

const FIELDS = [
  { name: 'email', label: 'Email', autoComplete: 'email', type: 'email', span: 2 },
  { name: 'firstName', label: 'First name', autoComplete: 'given-name', span: 1 },
  { name: 'lastName', label: 'Last name', autoComplete: 'family-name', span: 1 },
  { name: 'address', label: 'Address', autoComplete: 'street-address', span: 2 },
  { name: 'city', label: 'City', autoComplete: 'address-level2', span: 1 },
  { name: 'postal', label: 'Postal code', autoComplete: 'postal-code', span: 1 },
  { name: 'card', label: 'Card number', autoComplete: 'cc-number', inputMode: 'numeric', span: 2, placeholder: '4242 4242 4242 4242' },
  { name: 'expiry', label: 'Expiry (MM/YY)', autoComplete: 'cc-exp', span: 1, placeholder: '12/28' },
  { name: 'cvc', label: 'CVC', autoComplete: 'cc-csc', inputMode: 'numeric', span: 1, placeholder: '123' },
] as const

type FieldName = (typeof FIELDS)[number]['name']
type Values = Record<FieldName, string>

function validate(v: Values): Partial<Values> {
  const e: Partial<Values> = {}
  if (!EMAIL_PATTERN.test(v.email.trim())) e.email = 'Enter a valid email.'
  for (const key of ['firstName', 'lastName', 'address', 'city', 'postal'] as const) {
    if (!v[key].trim()) e[key] = 'This field is required.'
  }
  if (v.card.replace(/\s/g, '').length < 12 || /\D/.test(v.card.replace(/\s/g, ''))) e.card = 'Enter a valid card number.'
  if (!/^(0[1-9]|1[0-2])\/\d{2}$/.test(v.expiry.trim())) e.expiry = 'Use MM/YY.'
  if (!/^\d{3,4}$/.test(v.cvc.trim())) e.cvc = '3 or 4 digits.'
  return e
}

export function CheckoutView() {
  const { cart, subtotal, clearCart, hydrated } = useStore()
  const [values, setValues] = useState<Values>(
    Object.fromEntries(FIELDS.map((f) => [f.name, ''])) as Values,
  )
  const [errors, setErrors] = useState<Partial<Values>>({})
  const [status, setStatus] = useState<'idle' | 'loading' | 'done'>('idle')
  const [orderId, setOrderId] = useState('')

  if (!hydrated) return <div className="min-h-[50vh]" aria-busy="true" />

  if (status === 'done') {
    return (
      <div role="status" className="flex flex-col items-center gap-4 rounded-3xl bg-secondary px-6 py-20 text-center text-secondary-foreground">
        <CheckCircle2 className="size-12" aria-hidden="true" />
        <h2 className="font-serif text-4xl">Thank you, {values.firstName}</h2>
        <p className="max-w-md text-sm leading-relaxed text-muted-foreground">
          Order <span className="font-medium text-foreground">{orderId}</span> is confirmed. This is a demo
          checkout — no payment was taken.
        </p>
        <Link
          href="/shop"
          className="mt-2 inline-flex h-11 items-center rounded-full bg-primary px-6 text-sm font-medium text-primary-foreground hover:opacity-90"
        >
          Keep shopping
        </Link>
      </div>
    )
  }

  if (cart.length === 0) {
    return (
      <EmptyState
        icon={<ShoppingBag className="size-6" aria-hidden="true" />}
        title="Nothing to check out"
        description="Your bag is empty. Add a few pieces first."
        actionHref="/shop"
        actionLabel="Browse the shop"
      />
    )
  }

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const next = validate(values)
    setErrors(next)
    const first = FIELDS.find((f) => next[f.name])
    if (first) {
      document.getElementById(`checkout-${first.name}`)?.focus()
      return
    }
    setStatus('loading')
    await new Promise((resolve) => setTimeout(resolve, 1200))
    setOrderId(`UC-${Math.floor(100000 + Math.random() * 900000)}`)
    clearCart()
    setStatus('done')
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  return (
    <div className="grid gap-10 lg:grid-cols-[1fr_400px]">
      <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-8">
        <fieldset className="grid grid-cols-2 gap-4">
          <legend className="mb-4 font-serif text-3xl">Contact &amp; shipping</legend>
          {FIELDS.slice(0, 6).map((f) => (
            <Field key={f.name} field={f} values={values} errors={errors} setValues={setValues} setErrors={setErrors} />
          ))}
        </fieldset>
        <fieldset className="grid grid-cols-2 gap-4">
          <legend className="mb-4 flex items-center gap-2 font-serif text-3xl">
            Payment <Lock className="size-4" aria-hidden="true" />
          </legend>
          {FIELDS.slice(6).map((f) => (
            <Field key={f.name} field={f} values={values} errors={errors} setValues={setValues} setErrors={setErrors} />
          ))}
          <p className="col-span-2 text-xs text-muted-foreground">Demo only — do not enter real card details.</p>
        </fieldset>
        <button
          type="submit"
          disabled={status === 'loading'}
          className="inline-flex h-12 items-center justify-center gap-2 rounded-full bg-primary text-sm font-medium text-primary-foreground transition-opacity hover:opacity-90 disabled:opacity-70"
        >
          {status === 'loading' && <Loader2 className="size-4 animate-spin" aria-hidden="true" />}
          Place order
        </button>
      </form>

      <aside aria-labelledby="checkout-summary" className="h-fit rounded-3xl bg-secondary p-6 text-secondary-foreground lg:sticky lg:top-28">
        <h2 id="checkout-summary" className="mb-5 font-serif text-3xl">In your bag</h2>
        <ul className="mb-6 flex flex-col gap-4">
          {cart.map((item) => {
            const product = getProductById(item.productId)
            if (!product) return null
            return (
              <li key={item.key} className="flex items-center gap-3">
                <div className="relative size-16 shrink-0 overflow-hidden rounded-lg bg-muted">
                  <Image src={product.images[0] || '/placeholder.svg'} alt="" fill sizes="64px" className="object-cover" />
                  <span className="absolute top-0.5 right-0.5 flex size-5 items-center justify-center rounded-full bg-primary text-[10px] text-primary-foreground">
                    {item.quantity}
                  </span>
                </div>
                <div className="flex-1 text-sm">
                  <p className="font-medium">{product.name}</p>
                  <p className="text-xs text-muted-foreground">
                    {item.color}
                    {item.size && ` · ${item.size}`}
                  </p>
                </div>
                <p className="text-sm tabular-nums">{formatPrice(product.price * item.quantity)}</p>
              </li>
            )
          })}
        </ul>
        <OrderTotals subtotal={subtotal} />
      </aside>
    </div>
  )
}

function Field({
  field,
  values,
  errors,
  setValues,
  setErrors,
}: {
  field: (typeof FIELDS)[number]
  values: Values
  errors: Partial<Values>
  setValues: React.Dispatch<React.SetStateAction<Values>>
  setErrors: React.Dispatch<React.SetStateAction<Partial<Values>>>
}) {
  return (
    <FormField
      id={`checkout-${field.name}`}
      label={field.label}
      error={errors[field.name]}
      className={field.span === 2 ? 'col-span-2' : 'col-span-2 sm:col-span-1'}
    >
      <input
        type={'type' in field ? field.type : 'text'}
        autoComplete={field.autoComplete}
        inputMode={'inputMode' in field ? field.inputMode : undefined}
        placeholder={'placeholder' in field ? field.placeholder : undefined}
        value={values[field.name]}
        onChange={(e) => {
          setValues((v) => ({ ...v, [field.name]: e.target.value }))
          if (errors[field.name]) setErrors((err) => ({ ...err, [field.name]: undefined }))
        }}
      />
    </FormField>
  )
}
