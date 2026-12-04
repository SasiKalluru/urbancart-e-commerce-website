import type { Metadata } from 'next'
import { AuthForm } from '@/components/auth/auth-form'
import { AuthShell } from '@/components/auth/auth-shell'

export const metadata: Metadata = { title: 'Sign in' }

export default function LoginPage() {
  return (
    <AuthShell
      title="Welcome back"
      subtitle="Sign in to track orders, save your wishlist, and check out faster."
      image="/images/cat-women.png"
      imageAlt="Womenswear in soft neutral tones"
    >
      <AuthForm mode="login" />
    </AuthShell>
  )
}
