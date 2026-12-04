import Image from 'next/image'
import Link from 'next/link'
import { ArrowRight } from 'lucide-react'

export function PromoBanner() {
  return (
    <section aria-labelledby="promo-title" className="mx-auto max-w-7xl px-4 pt-24 md:px-6">
      <div className="grid overflow-hidden rounded-3xl bg-sand text-sand-foreground md:grid-cols-2">
        <div className="flex flex-col justify-center gap-6 p-8 md:p-14">
          <p className="text-xs tracking-[0.25em] uppercase">Limited time</p>
          <h2 id="promo-title" className="font-serif text-5xl leading-[0.95] text-balance md:text-6xl">
            Layers for the <span className="italic">cold months</span>
          </h2>
          <p className="max-w-sm text-base leading-relaxed opacity-80">
            Up to 20% off cashmere, merino and outerwear. Free shipping on every order over $150 —
            through the end of December.
          </p>
          <Link
            href="/shop?sort=popular"
            className="inline-flex h-12 w-fit items-center gap-2 rounded-full bg-primary px-7 text-sm font-medium text-primary-foreground transition-opacity hover:opacity-90"
          >
            Shop the sale <ArrowRight className="size-4" aria-hidden="true" />
          </Link>
        </div>
        <div className="relative min-h-80 md:min-h-[30rem]">
          <Image
            src="/images/promo.png"
            alt="Folded cashmere and merino knitwear in warm neutral tones"
            fill
            sizes="(min-width: 768px) 50vw, 100vw"
            className="object-cover"
          />
        </div>
      </div>
    </section>
  )
}
