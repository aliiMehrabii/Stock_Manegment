import { Skeleton } from '@/components/ui/skeleton'

export default function SignInLoading() {
  return (
    <div className="animate-fade-in w-full max-w-sm space-y-8 px-6">
      <div className="space-y-2">
        <Skeleton className="h-7 w-24" />
        <Skeleton className="h-4 w-64" />
      </div>
      <div className="space-y-4">
        <Skeleton className="h-10 w-full" />
        <Skeleton className="h-10 w-full" />
        <Skeleton className="h-10 w-full" />
      </div>
    </div>
  )
}