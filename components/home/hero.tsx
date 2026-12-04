'use client'

import Image from 'next/image'
import Link from 'next/link'
import { motion } from 'framer-motion'
import { ArrowRight } from 'lucide-react'

const ease = [0.22, 1, 0.36, 1] as const

export function Hero() {
  return (
    <section aria-labelledby="hero-title" className="px-4 pt-4 md:px-6">
      <div className="relative mx-auto flex min-h-[78svh] max-w-7xl items-end overflow-hidden rounded-3xl bg-muted">
        <motion.div
          className="absolute inset-0"
          initial={{ scale: 1.08 }}
          animate={{ scale: 1 }}
          transition={{ duration: 1.6, ease }}
        >
          <Image
            src="/images/hero.png"
            alt="A woman in a camel wool coat walking through a quiet concrete street at golden hour"
            fill
            priority
            sizes="(min-width: 1280px) 1280px, 100vw"
            className="object-cover object-[70%_center]"
          />
        </motion.div>
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-black/65 via-black/20 to-transparent md:bg-gradient-to-r md:from-black/55 md:via-black/15"
        />

        <div className="relative flex w-full flex-col gap-6 p-6 text-white md:max-w-2xl md:p-14">
          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.3, ease }}
            className="text-xs tracking-[0.25em] uppercase"
          >
            The Winter Edit — 2026
          </motion.p>
          <motion.h1
            id="hero-title"
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.45, ease }}
            className="font-serif text-5xl leading-[0.95] text-balance sm:text-6xl md:text-7xl lg:text-8xl"
          >
            Discover Your <span className="italic">Everyday</span> Style
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.65, ease }}
            className="max-w-md text-base leading-relaxed text-white/85"
          >
            Quietly considered wardrobe essentials in wool, linen and leather — designed to be worn
            daily and kept for years.
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.8, ease }}
            className="flex flex-wrap gap-3"
          >
            <Link
              href="/shop"
              className="inline-flex h-12 items-center gap-2 rounded-full bg-white px-7 text-sm font-medium text-neutral-900 transition-transform hover:scale-[1.03]"
            >
              Shop Now <ArrowRight className="size-4" aria-hidden="true" />
            </Link>
            <Link
              href="#collections"
              className="inline-flex h-12 items-center rounded-full border border-white/60 px-7 text-sm font-medium text-white backdrop-blur-sm transition-colors hover:bg-white/10"
            >
              Explore Collections
            </Link>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
