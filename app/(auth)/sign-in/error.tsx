'use client'

import { Button } from '@/components/ui/button'

export default function SignInError({ error, reset }: { error: Error; reset: () => void }) {
  return (
    <div className="animate-fade-in w-full max-w-sm space-y-4 px-6 text-center">
      <p className="text-sm text-destructive">{error.message}</p>
      <Button variant="outline" onClick={reset} className="cursor-pointer">
        تلاش مجدد
      </Button>
    </div>
  )
}