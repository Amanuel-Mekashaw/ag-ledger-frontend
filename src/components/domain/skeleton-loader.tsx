export function SkeletonLoader() {
  return (
    <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
      {Array.from({ length: 4 }).map((_, index) => (
        <div
          key={index}
          className="h-40 animate-pulse rounded-[28px] border border-white/10 bg-white/5"
        />
      ))}
    </div>
  )
}
