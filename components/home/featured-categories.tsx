'use client'

import Image from 'next/image'
import Link from 'next/link'
import { motion } from 'framer-motion'
import { ArrowUpRight } from 'lucide-react'
import { categories } from '@/lib/products'
import { SectionHeading } from '@/components/shared/section-heading'
import { cn } from '@/lib/utils'

export function FeaturedCategories() {
  return (
    <section id="collections" aria-labelledby="collections-title" className="mx-auto max-w-7xl scroll-mt-24 px-4 pt-24 md:px-6">
      <SectionHeading id="collections-title" eyebrow="Collections" title="Shop by category" href="/shop" linkLabel="Shop everything" />
      <ul className="grid grid-cols-2 gap-4 md:grid-cols-6 md:grid-rows-2">
        {categories.map((category, index) => (
          <motion.li
            key={category.id}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.5, delay: index * 0.07, ease: 'easeOut' }}
            className={cn(
              index === 0 && 'col-span-2 md:col-span-3 md:row-span-2',
              index === 1 && 'md:col-span-3',
              index > 1 && 'md:col-span-1 last:col-span-2 md:last:col-span-1',
            )}
          >
            <Link
              href={`/shop?category=${category.id}`}
              className={cn(
                'group relative flex h-full min-h-56 overflow-hidden rounded-2xl bg-muted shadow-sm',
                index === 0 && 'min-h-80 md:min-h-[34rem]',
              )}
            >
              <Image
                src={category.image}
                alt=""
                fill
                sizes={index === 0 ? '(min-width: 768px) 50vw, 100vw' : '(min-width: 768px) 25vw, 50vw'}
                className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
              />
              <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/5 to-transparent" />
              <div className="relative mt-auto flex w-full items-end justify-between gap-2 p-5 text-white">
                <div>
                  <h3 className={cn('font-serif leading-none', index === 0 ? 'text-4xl md:text-5xl' : 'text-2xl md:text-3xl')}>
                    {category.name}
                  </h3>
                  <p className={cn('mt-2 text-xs text-white/80', index > 1 && 'md:hidden')}>{category.description}</p>
                </div>
                <span className="flex size-9 shrink-0 items-center justify-center rounded-full bg-white/15 backdrop-blur transition-colors group-hover:bg-white group-hover:text-neutral-900">
                  <ArrowUpRight className="size-4" aria-hidden="true" />
                </span>
              </div>
            </Link>
          </motion.li>
        ))}
      </ul>
    </section>
  )
}
