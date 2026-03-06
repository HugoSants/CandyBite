export function LoadingSkeleton({ rows = 8 }: { rows?: number }) {
  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
      {Array.from({ length: rows }).map((_, i) => (
        <div
          key={i}
          className="overflow-hidden rounded-2xl bg-surface shadow-soft-sm"
          aria-label="Carregando"
        >
          <div className="h-40 w-full animate-pulse bg-black/10 dark:bg-white/10" />
          <div className="space-y-3 p-4">
            <div className="h-4 w-2/3 animate-pulse rounded bg-black/10 dark:bg-white/10" />
            <div className="h-3 w-1/2 animate-pulse rounded bg-black/10 dark:bg-white/10" />
            <div className="flex gap-2">
              <div className="h-6 w-16 animate-pulse rounded-full bg-black/10 dark:bg-white/10" />
              <div className="h-6 w-20 animate-pulse rounded-full bg-black/10 dark:bg-white/10" />
            </div>
          </div>
        </div>
      ))}
    </div>
  )
}
