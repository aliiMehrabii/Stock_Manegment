import { redirect } from 'next/navigation'
import { headers } from 'next/headers'
import { auth } from '@/lib/auth'
import { BrandingPanel } from './(auth)/components/branding-panel'
import { SignInForm } from './(auth)/components/sign-in-form'

export default async function HomePage() {
  const session = await auth.api.getSession({ headers: await headers() })
  if (session) redirect('/dashboard')

  return (
    <div className="flex h-screen overflow-hidden">
      <div className="hidden lg:flex lg:w-2/3 flex-col" style={{ backgroundColor: '#EEEEE8' }}>
        <BrandingPanel />
      </div>
      <div className="flex w-full lg:w-1/3 items-center justify-center" style={{ backgroundColor: '#F5F5F0' }}>
        <SignInForm />
      </div>
    </div>
  )
}