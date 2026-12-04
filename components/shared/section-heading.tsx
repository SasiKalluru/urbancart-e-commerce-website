import Link from 'next/link'
import { ArrowRight } from 'lucide-react'

export function SectionHeading({
  eyebrow,
  title,
  href,
  linkLabel,
  id,
}: {
  eyebrow?: string
  title: string
  href?: string
  linkLabel?: string
  id?: string
}) {
  return (
    <div className="mb-10 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
      <div className="flex flex-col gap-2">
        {eyebrow && <p className="text-xs tracking-widest text-muted-foreground uppercase">{eyebrow}</p>}
        <h2 id={id} className="font-serif text-4xl leading-tight text-balance md:text-5xl">
          {title}
        </h2>
      </div>
      {href && (
        <Link
          href={href}
          className="inline-flex items-center gap-1.5 text-sm font-medium underline-offset-4 hover:underline"
        >
          {linkLabel ?? 'View all'} <ArrowRight className="size-4" aria-hidden="true" />
        </Link>
      )}
    </div>
  )
}
