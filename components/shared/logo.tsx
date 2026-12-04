import Link from 'next/link'
import { cn } from '@/lib/utils'

export function Logo({ className }: { className?: string }) {
  return (
    <Link
      href="/"
      aria-label="UrbanCart home"
      className={cn('font-serif text-2xl leading-none tracking-tight', className)}
    >
      Urban<span className="italic">Cart</span>
    </Link>
  )
}
