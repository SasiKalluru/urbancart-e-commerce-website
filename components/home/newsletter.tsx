'use client'

import { useState } from 'react'
import { Check, Loader2 } from 'lucide-react'
import { toast } from 'sonner'

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

export function Newsletter() {
  const [email, setEmail] = useState('')
  const [error, setError] = useState('')
  const [status, setStatus] = useState<'idle' | 'loading' | 'done'>('idle')

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (!EMAIL_PATTERN.test(email.trim())) {
      setError('Please enter a valid email address.')
      return
    }
    setError('')
    setStatus('loading')
    await new Promise((resolve) => setTimeout(resolve, 900))
    setStatus('done')
    toast.success('You’re on the list', { description: 'Demo only — no email was actually sent.' })
  }

  return (
    <section aria-labelledby="newsletter-title" className="mx-auto max-w-7xl px-4 pt-24 md:px-6">
      <div className="flex flex-col items-center gap-6 rounded-3xl bg-primary px-6 py-16 text-center text-primary-foreground md:py-20">
        <p className="text-xs tracking-[0.25em] uppercase opacity-70">The UrbanCart letter</p>
        <h2 id="newsletter-title" className="max-w-2xl font-serif text-4xl leading-tight text-balance md:text-6xl">
          New arrivals, early access &amp; <span className="italic">10% off</span> your first order
        </h2>
        {status === 'done' ? (
          <p role="status" className="flex items-center gap-2 text-sm">
            <Check className="size-4" aria-hidden="true" /> Thanks — you&apos;re subscribed with {email}.
          </p>
        ) : (
          <form onSubmit={handleSubmit} noValidate className="flex w-full max-w-md flex-col gap-2">
            <div className="flex flex-col gap-2 sm:flex-row">
              <label htmlFor="newsletter-email" className="sr-only">
                Email address
              </label>
              <input
                id="newsletter-email"
                type="email"
                autoComplete="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@example.com"
                aria-invalid={Boolean(error)}
                aria-describedby={error ? 'newsletter-error' : undefined}
                className="h-12 flex-1 rounded-full border border-primary-foreground/25 bg-transparent px-5 text-sm text-primary-foreground outline-none placeholder:text-primary-foreground/50 focus:border-primary-foreground"
              />
              <button
                type="submit"
                disabled={status === 'loading'}
                className="inline-flex h-12 items-center justify-center gap-2 rounded-full bg-primary-foreground px-7 text-sm font-medium text-primary transition-opacity hover:opacity-90 disabled:opacity-70"
              >
                {status === 'loading' && <Loader2 className="size-4 animate-spin" aria-hidden="true" />}
                Subscribe
              </button>
            </div>
            {error && (
              <p id="newsletter-error" role="alert" className="text-left text-xs text-sand sm:pl-5">
                {error}
              </p>
            )}
          </form>
        )}
        <p className="text-xs opacity-60">Unsubscribe anytime. We respect your inbox.</p>
      </div>
    </section>
  )
}
