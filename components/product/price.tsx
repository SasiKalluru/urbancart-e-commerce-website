import { discountPercent, formatPrice } from '@/lib/format'
import { cn } from '@/lib/utils'

export function Price({
  price,
  compareAtPrice,
  size = 'sm',
  showDiscount = false,
}: {
  price: number
  compareAtPrice?: number
  size?: 'sm' | 'lg'
  showDiscount?: boolean
}) {
  const discount = discountPercent(price, compareAtPrice)
  return (
    <div className={cn('flex flex-wrap items-baseline gap-2', size === 'lg' ? 'text-2xl' : 'text-sm')}>
      <span className="font-medium">{formatPrice(price)}</span>
      {discount > 0 && (
        <>
          <span className={cn('text-muted-foreground line-through', size === 'lg' ? 'text-base' : 'text-xs')}>
            <span className="sr-only">Was </span>
            {formatPrice(compareAtPrice!)}
          </span>
          {showDiscount && (
            <span className="rounded-full bg-sand px-2 py-0.5 text-xs font-medium text-sand-foreground">
              Save {discount}%
            </span>
          )}
        </>
      )}
    </div>
  )
}
