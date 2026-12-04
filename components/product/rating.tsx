import { Star } from 'lucide-react'
import { cn } from '@/lib/utils'

export function Rating({
  value,
  count,
  className,
}: {
  value: number
  count?: number
  className?: string
}) {
  return (
    <div className={cn('flex items-center gap-1.5 text-xs text-muted-foreground', className)}>
      <span className="sr-only">{`Rated ${value} out of 5${count ? `, ${count} reviews` : ''}`}</span>
      <span className="flex items-center gap-0.5" aria-hidden="true">
        {Array.from({ length: 5 }).map((_, i) => (
          <Star
            key={i}
            className={cn(
              'size-3.5',
              i < Math.round(value) ? 'fill-foreground text-foreground' : 'text-border',
            )}
          />
        ))}
      </span>
      <span aria-hidden="true">
        {value.toFixed(1)}
        {count !== undefined && ` (${count})`}
      </span>
    </div>
  )
}
