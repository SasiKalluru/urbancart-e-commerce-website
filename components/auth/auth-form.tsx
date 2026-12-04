'use client'

import { useState } from 'react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { Eye, EyeOff, Loader2 } from 'lucide-react'
import { toast } from 'sonner'
import { FormField } from '@/components/shared/form-field'

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

type Mode = 'login' | 'signup'
type Errors = Partial<Record<'name' | 'email' | 'password', string>>

export function AuthForm({ mode }: { mode: Mode }) {
  const router = useRouter()
  const [values, setValues] = useState({ name: '', email: '', password: '' })
  const [errors, setErrors] = useState<Errors>({})
  const [showPassword, setShowPassword] = useState(false)
  const [loading, setLoading] = useState(false)
  const isSignup = mode === 'signup'

  function validate(): Errors {
    const next: Errors = {}
    if (isSignup && values.name.trim().length < 2) next.name = 'Please enter your full name.'
    if (!EMAIL_PATTERN.test(values.email.trim())) next.email = 'Please enter a valid email address.'
    if (values.password.length < 8) next.password = 'Password must be at least 8 characters.'
    return next
  }

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const next = validate()
    setErrors(next)
    if (Object.keys(next).length > 0) {
      const first = Object.keys(next)[0]
      document.getElementById(`${mode}-${first}`)?.focus()
      return
    }
    setLoading(true)
    await new Promise((resolve) => setTimeout(resolve, 900))
    setLoading(false)
    toast.success(isSignup ? 'Account created' : 'Welcome back', {
      description: 'This is a UI demo — connect an auth provider to enable real accounts.',
    })
    router.push('/shop')
  }

  function set(field: keyof typeof values) {
    return (e: React.ChangeEvent<HTMLInputElement>) => {
      setValues((v) => ({ ...v, [field]: e.target.value }))
      if (errors[field]) setErrors((err) => ({ ...err, [field]: undefined }))
    }
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-5">
      {isSignup && (
        <FormField id={`${mode}-name`} label="Full name" error={errors.name}>
          <input type="text" autoComplete="name" value={values.name} onChange={set('name')} />
        </FormField>
      )}
      <FormField id={`${mode}-email`} label="Email" error={errors.email}>
        <input type="email" autoComplete="email" value={values.email} onChange={set('email')} />
      </FormField>
      <FormField
        id={`${mode}-password`}
        label="Password"
        error={errors.password}
        hint={isSignup ? 'At least 8 characters.' : undefined}
        trailing={
          <button
            type="button"
            onClick={() => setShowPassword((s) => !s)}
            aria-label={showPassword ? 'Hide password' : 'Show password'}
            className="absolute top-1/2 right-3 -translate-y-1/2 p-1 text-muted-foreground hover:text-foreground"
          >
            {showPassword ? <EyeOff className="size-4" /> : <Eye className="size-4" />}
          </button>
        }
      >
        <input
          type={showPassword ? 'text' : 'password'}
          autoComplete={isSignup ? 'new-password' : 'current-password'}
          value={values.password}
          onChange={set('password')}
        />
      </FormField>

      {!isSignup && (
        <div className="-mt-2 flex justify-end">
          <button
            type="button"
            onClick={() => toast('Password reset', { description: 'Demo only — no email was sent.' })}
            className="text-xs text-muted-foreground underline-offset-4 hover:text-foreground hover:underline"
          >
            Forgot password?
          </button>
        </div>
      )}

      <button
        type="submit"
        disabled={loading}
        className="inline-flex h-12 items-center justify-center gap-2 rounded-full bg-primary text-sm font-medium text-primary-foreground transition-opacity hover:opacity-90 disabled:opacity-70"
      >
        {loading && <Loader2 className="size-4 animate-spin" aria-hidden="true" />}
        {isSignup ? 'Create account' : 'Sign in'}
      </button>

      <p className="text-center text-sm text-muted-foreground">
        {isSignup ? 'Already have an account?' : 'New to UrbanCart?'}{' '}
        <Link href={isSignup ? '/login' : '/signup'} className="font-medium text-foreground underline-offset-4 hover:underline">
          {isSignup ? 'Sign in' : 'Create an account'}
        </Link>
      </p>
    </form>
  )
}
