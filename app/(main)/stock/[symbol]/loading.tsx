import { Skeleton } from '@/components/ui/skeleton'

export default function StockLoading() {
  return (
    <div className="px-6 py-6 space-y-8 max-w-7xl mx-auto" dir="rtl">
      {/* سربرگ */}
      <div className="flex items-start justify-between gap-4">
        <div className="space-y-3">
          <Skeleton className="h-8 w-28" />
          <div className="flex items-center gap-3">
            <Skeleton className="size-10 rounded-lg" />
            <Skeleton className="h-8 w-48" />
            <Skeleton className="h-6 w-16 rounded-full" />
            <Skeleton className="h-6 w-20 rounded-full" />
          </div>
          <Skeleton className="h-4 w-32" />
        </div>
        <Skeleton className="h-10 w-36 rounded-lg mt-8" />
      </div>

      {/* کارت‌های قیمت */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {Array.from({ length: 4 }).map((_, i) => (
          <Skeleton key={i} className="h-24 rounded-xl" />
        ))}
      </div>

      {/* گرید اصلی */}
      <div className="grid grid-cols-1 xl:grid-cols-3 gap-8">
        <div className="xl:col-span-2 space-y-6">
          <Skeleton className="rounded-xl" style={{ height: 520 }} />
          <Skeleton className="rounded-xl" style={{ height: 425 }} />
          <Skeleton className="h-48 rounded-xl" />
        </div>

        <div className="xl:col-span-1 space-y-3">
          <Skeleton className="h-5 w-28" />
          {Array.from({ length: 8 }).map((_, i) => (
            <Skeleton key={i} className="h-20 rounded-xl" />
          ))}
        </div>
      </div>
    </div>
  )
}
