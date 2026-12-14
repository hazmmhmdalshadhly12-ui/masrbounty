import { Skeleton } from '@/components/ui/skeleton';

export default function Loading() {
  return (
    <div aria-busy="true" aria-label="جارٍ تحميل صفحة عن المنصة">
      {/* Hero band */}
      <div className="border-b border-navy-800/60 bg-navy">
        <div className="container py-14 md:py-16">
          <Skeleton className="h-3 w-24 bg-white/15" />
          <Skeleton className="mt-4 h-9 w-80 max-w-full bg-white/15" />
          <Skeleton className="mt-3 h-4 w-96 max-w-full bg-white/15" />
          <div className="mt-6 flex gap-3">
            <Skeleton className="h-11 w-36 bg-amber-400/30" />
            <Skeleton className="h-11 w-32 bg-white/15" />
          </div>
        </div>
      </div>
      {/* Body sections */}
      <div className="container py-8 md:py-12">
        <Skeleton className="h-3 w-20" />
        <Skeleton className="mt-3 h-7 w-56" />
        <div className="mt-5 space-y-3">
          <Skeleton className="h-4 w-full max-w-3xl" />
          <Skeleton className="h-4 w-full max-w-2xl" />
          <Skeleton className="h-4 w-full max-w-3xl" />
        </div>
        <div className="mt-8 grid gap-4 md:grid-cols-2">
          {Array.from({ length: 2 }).map((_, i) => (
            <Skeleton key={i} className="h-44 w-full rounded-2xl" />
          ))}
        </div>
        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {Array.from({ length: 5 }).map((_, i) => (
            <Skeleton key={i} className="h-40 w-full rounded-2xl" />
          ))}
        </div>
      </div>
    </div>
  );
}
