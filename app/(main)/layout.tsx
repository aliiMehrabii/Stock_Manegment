import { redirect } from 'next/navigation'
import { headers } from 'next/headers'
import { auth } from '@/lib/auth'
import { Navbar } from './components/navbar'

export default async function MainLayout({ children }: { children: React.ReactNode }) {
  const session = await auth.api.getSession({ headers: await headers() })
  if (!session) redirect('/sign-in')

  return (
    <div className="flex flex-col h-screen overflow-hidden" style={{ backgroundColor: '#F5F5F0' }}>
      <Navbar user={session.user} />
      <main className="flex-1 overflow-y-auto" dir="rtl">
        {children}
      </main>
    </div>
  )
}
