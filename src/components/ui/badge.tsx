import { cva, type VariantProps } from 'class-variance-authority'
import type { HTMLAttributes } from 'react'
import { cn } from '../../lib/utils'

const badgeVariants = cva(
  'inline-flex items-center rounded-full px-3 py-1 text-xs font-semibold capitalize tracking-wide',
  {
    variants: {
      variant: {
        neutral: 'bg-slate-400/10 text-slate-200',
        success: 'bg-emerald-400/10 text-emerald-200',
        warning: 'bg-amber-400/10 text-amber-200',
        danger: 'bg-rose-400/10 text-rose-200',
        info: 'bg-cyan-400/10 text-cyan-200',
      },
    },
    defaultVariants: {
      variant: 'neutral',
    },
  },
)

type BadgeProps = HTMLAttributes<HTMLSpanElement> & VariantProps<typeof badgeVariants>

export function Badge({ className, variant, ...props }: BadgeProps) {
  return <span className={cn(badgeVariants({ variant }), className)} {...props} />
}
