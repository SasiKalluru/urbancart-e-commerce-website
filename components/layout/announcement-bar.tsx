'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'
import { AnimatePresence, motion } from 'framer-motion'

const messages = [
  { text: 'Free shipping on orders over $150', href: '/shop' },
  { text: 'Winter edit — up to 20% off selected pieces', href: '/shop?sort=popular' },
  { text: 'Free 30-day returns on every order', href: '/shop' },
]

export function AnnouncementBar() {
  const [index, setIndex] = useState(0)

  useEffect(() => {
    const id = window.setInterval(() => setIndex((i) => (i + 1) % messages.length), 4500)
    return () => window.clearInterval(id)
  }, [])

  const message = messages[index]

  return (
    <div className="bg-primary text-primary-foreground" role="region" aria-label="Store announcements">
      <div className="mx-auto flex h-9 max-w-7xl items-center justify-center overflow-hidden px-4 text-xs tracking-wide">
        <AnimatePresence mode="wait">
          <motion.div
            key={index}
            initial={{ y: 12, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: -12, opacity: 0 }}
            transition={{ duration: 0.3 }}
          >
            <Link href={message.href} className="underline-offset-4 hover:underline">
              {message.text}
            </Link>
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  )
}
