import { Rating } from '@/components/product/rating'
import { SectionHeading } from '@/components/shared/section-heading'

const testimonials = [
  {
    quote:
      'The merino crew is the best knit I own. Two winters in and it still looks brand new — I ended up ordering it in all three colours.',
    name: 'Amelia R.',
    location: 'London',
    product: 'Merino Crew Sweater',
  },
  {
    quote:
      'Fast delivery, beautiful packaging and the trench fits perfectly. It genuinely feels like something I will keep for a decade.',
    name: 'Daniel K.',
    location: 'Toronto',
    product: 'Classic Cotton Trench',
  },
  {
    quote:
      'I wear the court sneakers almost every day. They broke in within a week and go with literally everything in my wardrobe.',
    name: 'Priya S.',
    location: 'Bengaluru',
    product: 'Leather Court Sneaker',
  },
]

export function Testimonials() {
  return (
    <section id="stories" aria-labelledby="stories-title" className="mx-auto max-w-7xl scroll-mt-24 px-4 pt-24 md:px-6">
      <SectionHeading id="stories-title" eyebrow="Customer stories" title="Loved, worn, and kept" />
      <ul className="grid gap-4 md:grid-cols-3">
        {testimonials.map((t) => (
          <li key={t.name}>
            <figure className="flex h-full flex-col gap-6 rounded-2xl border border-border bg-card p-8 shadow-sm">
              <Rating value={5} />
              <blockquote className="font-serif text-2xl leading-snug text-pretty">
                &ldquo;{t.quote}&rdquo;
              </blockquote>
              <figcaption className="mt-auto flex flex-col gap-0.5 border-t border-border pt-5 text-sm">
                <span className="font-medium">
                  {t.name} · {t.location}
                </span>
                <span className="text-muted-foreground">Purchased {t.product}</span>
              </figcaption>
            </figure>
          </li>
        ))}
      </ul>
    </section>
  )
}
