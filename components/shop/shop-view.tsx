'use client'

import { useMemo, useState } from 'react'
import { usePathname, useRouter, useSearchParams } from 'next/navigation'
import { SearchX, SlidersHorizontal, X } from 'lucide-react'
import { Sheet, SheetContent, SheetHeader, SheetTitle } from '@/components/ui/sheet'
import { ProductGrid } from '@/components/product/product-grid'
import { EmptyState } from '@/components/shared/empty-state'
import { categories, PRICE_MAX, PRICE_MIN, products } from '@/lib/products'
import type { CategoryId, SortOption } from '@/lib/types'
import { ShopFilters } from './shop-filters'

const SORT_OPTIONS: { value: SortOption; label: string }[] = [
  { value: 'popular', label: 'Most popular' },
  { value: 'newest', label: 'Newest' },
  { value: 'price-asc', label: 'Price: low to high' },
  { value: 'price-desc', label: 'Price: high to low' },
]

const CATEGORY_IDS = categories.map((c) => c.id)

export function ShopView() {
  const router = useRouter()
  const pathname = usePathname()
  const searchParams = useSearchParams()
  const [filtersOpen, setFiltersOpen] = useState(false)

  const selected = (searchParams.get('category')?.split(',') ?? []).filter((c): c is CategoryId =>
    CATEGORY_IDS.includes(c as CategoryId),
  )
  const sortParam = searchParams.get('sort') as SortOption | null
  const sort: SortOption = SORT_OPTIONS.some((o) => o.value === sortParam) ? sortParam! : 'popular'
  const query = searchParams.get('q')?.trim() ?? ''
  const min = Number(searchParams.get('min') ?? PRICE_MIN)
  const max = Number(searchParams.get('max') ?? PRICE_MAX)
  const price: [number, number] = [
    Number.isFinite(min) ? min : PRICE_MIN,
    Number.isFinite(max) ? max : PRICE_MAX,
  ]

  function update(changes: Record<string, string | null>) {
    const params = new URLSearchParams(searchParams.toString())
    for (const [key, value] of Object.entries(changes)) {
      if (value === null || value === '') params.delete(key)
      else params.set(key, value)
    }
    const qs = params.toString()
    router.replace(qs ? `${pathname}?${qs}` : pathname, { scroll: false })
  }

  function toggleCategory(id: CategoryId) {
    const next = selected.includes(id) ? selected.filter((c) => c !== id) : [...selected, id]
    update({ category: next.join(',') || null })
  }

  function setPrice([lo, hi]: [number, number]) {
    update({ min: lo === PRICE_MIN ? null : String(lo), max: hi === PRICE_MAX ? null : String(hi) })
  }

  function reset() {
    router.replace(pathname, { scroll: false })
  }

  const searched = useMemo(() => {
    if (!query) return products
    const q = query.toLowerCase()
    return products.filter(
      (p) => p.name.toLowerCase().includes(q) || p.description.toLowerCase().includes(q) || p.category.includes(q),
    )
  }, [query])

  const counts = useMemo(() => {
    const result = Object.fromEntries(CATEGORY_IDS.map((id) => [id, 0])) as Record<CategoryId, number>
    for (const p of searched) result[p.category] += 1
    return result
  }, [searched])

  const results = useMemo(() => {
    const filtered = searched.filter(
      (p) =>
        (selected.length === 0 || selected.includes(p.category)) && p.price >= price[0] && p.price <= price[1],
    )
    const sorted = [...filtered]
    if (sort === 'popular') sorted.sort((a, b) => b.popularity - a.popularity)
    if (sort === 'newest') sorted.sort((a, b) => b.createdAt.localeCompare(a.createdAt))
    if (sort === 'price-asc') sorted.sort((a, b) => a.price - b.price)
    if (sort === 'price-desc') sorted.sort((a, b) => b.price - a.price)
    return sorted
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [searched, selected.join(','), price[0], price[1], sort])

  const title =
    selected.length === 1 ? categories.find((c) => c.id === selected[0])!.name : query ? 'Search results' : 'Shop all'

  const filterProps = { selected, onToggleCategory: toggleCategory, price, onPriceChange: setPrice, counts, onReset: reset }

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 md:px-6 md:py-16">
      <header className="mb-10 flex flex-col gap-3">
        <p className="text-xs tracking-widest text-muted-foreground uppercase">UrbanCart</p>
        <h1 className="font-serif text-5xl leading-none md:text-7xl">{title}</h1>
        {query && (
          <p className="flex items-center gap-2 text-sm text-muted-foreground">
            Showing results for &ldquo;{query}&rdquo;
            <button
              type="button"
              onClick={() => update({ q: null })}
              className="inline-flex items-center gap-1 rounded-full bg-muted px-2.5 py-1 text-xs text-foreground"
            >
              Clear <X className="size-3" aria-hidden="true" />
            </button>
          </p>
        )}
      </header>

      <div className="flex gap-12">
        <aside aria-label="Filters" className="hidden w-60 shrink-0 lg:block">
          <div className="sticky top-28">
            <ShopFilters {...filterProps} />
          </div>
        </aside>

        <div className="flex min-w-0 flex-1 flex-col gap-8">
          <div className="flex items-center justify-between gap-4 border-b border-border pb-4">
            <p className="text-sm text-muted-foreground" aria-live="polite">
              {results.length} {results.length === 1 ? 'product' : 'products'}
            </p>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => setFiltersOpen(true)}
                className="inline-flex h-10 items-center gap-2 rounded-full border border-input px-4 text-sm lg:hidden"
              >
                <SlidersHorizontal className="size-4" aria-hidden="true" /> Filters
              </button>
              <label htmlFor="sort" className="sr-only">
                Sort products
              </label>
              <select
                id="sort"
                value={sort}
                onChange={(e) => update({ sort: e.target.value === 'popular' ? null : e.target.value })}
                className="h-10 rounded-full border border-input bg-background px-4 text-sm"
              >
                {SORT_OPTIONS.map((o) => (
                  <option key={o.value} value={o.value}>
                    {o.label}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {results.length > 0 ? (
            <ProductGrid products={results} className="lg:grid-cols-3" />
          ) : (
            <EmptyState
              icon={<SearchX className="size-6" aria-hidden="true" />}
              title="Nothing matches yet"
              description="Try removing a filter, widening the price range, or searching for something else."
              actionLabel="Reset filters"
              onAction={reset}
            />
          )}
        </div>
      </div>

      <Sheet open={filtersOpen} onOpenChange={setFiltersOpen}>
        <SheetContent side="left" className="overflow-y-auto">
          <SheetHeader>
            <SheetTitle className="font-serif text-3xl font-normal">Filters</SheetTitle>
          </SheetHeader>
          <div className="px-4 pb-8">
            <ShopFilters {...filterProps} />
          </div>
        </SheetContent>
      </Sheet>
    </div>
  )
}
