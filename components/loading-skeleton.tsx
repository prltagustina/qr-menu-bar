export function MenuItemSkeleton() {
  return (
    <div className="flex items-start justify-between gap-4 py-4 px-4 animate-pulse">
      <div className="flex-1 space-y-2">
        <div className="h-5 bg-muted rounded w-3/4"></div>
        <div className="h-4 bg-muted rounded w-full"></div>
        <div className="h-4 bg-muted rounded w-2/3"></div>
        <div className="flex gap-2 mt-2">
          <div className="h-5 bg-muted rounded w-16"></div>
          <div className="h-5 bg-muted rounded w-20"></div>
        </div>
      </div>
      <div className="flex-shrink-0">
        <div className="h-6 bg-muted rounded w-16"></div>
      </div>
    </div>
  )
}

export function MenuListSkeleton() {
  return (
    <div className="container max-w-2xl mx-auto px-4 pb-8">
      <div className="divide-y divide-border">
        {Array.from({ length: 5 }).map((_, i) => (
          <MenuItemSkeleton key={i} />
        ))}
      </div>
    </div>
  )
}
