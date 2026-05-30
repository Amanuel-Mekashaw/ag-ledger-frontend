import type { HTMLAttributes } from 'react'
import { cn } from '../../lib/utils'

export function Card({ className, ...props }: HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      className={cn(
        'rounded-[28px] border border-white/10 bg-white/5 p-5 shadow-[0_20px_60px_-32px_rgba(8,15,30,0.85)] backdrop-blur-sm',
        className,
      )}
      {...props}
    />
  )
}
