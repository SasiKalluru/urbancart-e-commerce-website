import { FREE_SHIPPING_THRESHOLD, formatPrice } from '@/lib/format'

export function getTotals(subtotal: number) {
  const shipping = subtotal === 0 || subtotal >= FREE_SHIPPING_THRESHOLD ? 0 : 12
  const tax = Math.round(subtotal * 0.08 * 100) / 100
  return { subtotal, shipping, tax, total: subtotal + shipping + tax }
}

export function OrderTotals({ subtotal }: { subtotal: number }) {
  const totals = getTotals(subtotal)
  const remaining = Math.max(0, FREE_SHIPPING_THRESHOLD - subtotal)
  const progress = Math.min(100, (subtotal / FREE_SHIPPING_THRESHOLD) * 100)

  return (
    <div className="flex flex-col gap-5">
      <div className="flex flex-col gap-2">
        <p className="text-sm">
          {remaining > 0 ? (
            <>
              You&apos;re <span className="font-medium">{formatPrice(remaining)}</span> away from free shipping
            </>
          ) : (
            'You’ve unlocked free shipping'
          )}
        </p>
        <div
          className="h-1.5 overflow-hidden rounded-full bg-muted"
          role="progressbar"
          aria-label="Progress to free shipping"
          aria-valuemin={0}
          aria-valuemax={100}
          aria-valuenow={Math.round(progress)}
        >
          <div className="h-full rounded-full bg-primary transition-all duration-500" style={{ width: `${progress}%` }} />
        </div>
      </div>
      <dl className="flex flex-col gap-3 text-sm">
        <Row label="Subtotal" value={formatPrice(totals.subtotal)} />
        <Row label="Shipping" value={totals.shipping === 0 ? 'Free' : formatPrice(totals.shipping)} />
        <Row label="Estimated tax" value={formatPrice(totals.tax)} />
        <div className="flex items-center justify-between border-t border-border pt-4 text-base font-medium">
          <dt>Total</dt>
          <dd className="tabular-nums">{formatPrice(totals.total)}</dd>
        </div>
      </dl>
    </div>
  )
}

function Row({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex items-center justify-between">
      <dt className="text-muted-foreground">{label}</dt>
      <dd className="tabular-nums">{value}</dd>
    </div>
  )
}
