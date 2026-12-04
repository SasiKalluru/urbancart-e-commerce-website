import { Children, cloneElement, isValidElement } from 'react'
import { cn } from '@/lib/utils'

export function FormField({
  id,
  label,
  error,
  hint,
  trailing,
  className,
  children,
}: {
  id: string
  label: string
  error?: string
  hint?: string
  trailing?: React.ReactNode
  className?: string
  children: React.ReactElement<React.InputHTMLAttributes<HTMLInputElement>>
}) {
  const describedBy = error ? `${id}-error` : hint ? `${id}-hint` : undefined
  const child = Children.only(children)
  const input = isValidElement(child)
    ? cloneElement(child, {
        id,
        'aria-invalid': Boolean(error),
        'aria-describedby': describedBy,
        className: cn(
          'h-12 w-full rounded-xl border bg-background px-4 text-sm outline-none transition-colors placeholder:text-muted-foreground focus:border-foreground focus-visible:ring-2 focus-visible:ring-ring/30',
          trailing && 'pr-11',
          error ? 'border-destructive' : 'border-input',
          child.props.className,
        ),
      })
    : child

  return (
    <div className={cn('flex flex-col gap-2', className)}>
      <label htmlFor={id} className="text-sm font-medium">
        {label}
      </label>
      <div className="relative">
        {input}
        {trailing}
      </div>
      {error ? (
        <p id={`${id}-error`} role="alert" className="text-xs text-destructive">
          {error}
        </p>
      ) : (
        hint && (
          <p id={`${id}-hint`} className="text-xs text-muted-foreground">
            {hint}
          </p>
        )
      )}
    </div>
  )
}
