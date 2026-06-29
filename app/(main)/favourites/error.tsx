'use client'

import { TriangleAlertIcon } from 'lucide-react'
import { Button } from '@/components/ui/button'

export default function FavouritesError({ reset }: { error: Error; reset: () => void }) {
  return (
    <div className="animate-fade-in flex flex-col items-center justify-center gap-4 py-24 text-center px-6">
      <TriangleAlertIcon className="size-12 text-muted-foreground/40" />
      <div className="space-y-1">
        <p className="text-base font-medium text-zinc-700">خطایی رخ داده است</p>
        <p className="text-sm text-muted-foreground">بارگیری علاقه‌مندی‌ها ناموفق بود. لطفاً دوباره تلاش کنید.</p>
      </div>
      <Button variant="outline" onClick={reset} className="cursor-pointer">
        تلاش مجدد
      </Button>
    </div>
  )
}