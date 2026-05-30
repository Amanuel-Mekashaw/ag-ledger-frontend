import type { ReactNode } from 'react'
import { cn } from '../../lib/utils'

interface StickyActionBarProps {
  className?: string
  children: ReactNode
}

export function StickyActionBar({
  className,
  children,
}: StickyActionBarProps) {
  return (
    <div
      className={cn(
        'sticky top-0 z-20 -mx-1 rounded-[26px] border border-white/10 bg-slate-950/70 px-3 py-3 backdrop-blur',
        className,
      )}
    >
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        {children}
      </div>
    </div>
  )
}
