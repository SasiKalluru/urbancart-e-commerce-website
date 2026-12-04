import Link from 'next/link'

export default function NotFound() {
  return (
    <div className="mx-auto flex min-h-[60vh] max-w-xl flex-col items-center justify-center gap-5 px-4 py-24 text-center">
      <p className="text-xs tracking-widest text-muted-foreground uppercase">Error 404</p>
      <h1 className="font-serif text-6xl leading-none">Page not found</h1>
      <p className="text-sm leading-relaxed text-muted-foreground">
        The page you&apos;re looking for has moved or no longer exists.
      </p>
      <Link
        href="/shop"
        className="inline-flex h-11 items-center rounded-full bg-primary px-6 text-sm font-medium text-primary-foreground hover:opacity-90"
      >
        Back to the shop
      </Link>
    </div>
  )
}
