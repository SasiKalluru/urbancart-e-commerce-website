import type { Metadata } from 'next'
import { AuthForm } from '@/components/auth/auth-form'
import { AuthShell } from '@/components/auth/auth-shell'

export const metadata: Metadata = { title: 'Create account' }

export default function SignupPage() {
  return (
    <AuthShell
      title="Join UrbanCart"
      subtitle="Create an account for early access to new arrivals and 10% off your first order."
      image="/images/cat-men.png"
      imageAlt="Menswear essentials laid out in warm light"
    >
      <AuthForm mode="signup" />
    </AuthShell>
  )
}
