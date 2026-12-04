export default function Loading() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-16 md:px-6" aria-busy="true" aria-label="Loading">
      <div className="mb-10 h-14 w-64 animate-pulse rounded-xl bg-muted" />
      <div className="grid grid-cols-2 gap-6 lg:grid-cols-4">
        {Array.from({ length: 8 }).map((_, i) => (
          <div key={i} className="flex flex-col gap-3">
            <div className="aspect-[4/5] animate-pulse rounded-2xl bg-muted" />
            <div className="h-4 w-3/4 animate-pulse rounded bg-muted" />
            <div className="h-4 w-1/3 animate-pulse rounded bg-muted" />
          </div>
        ))}
      </div>
    </div>
  )
}
