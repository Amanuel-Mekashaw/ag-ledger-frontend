import { cn } from '../../lib/utils'

type StatusValue = string

const statusStyles: Record<string, string> = {
  ACTIVE: 'bg-emerald-400/10 text-emerald-200',
  INACTIVE: 'bg-slate-400/10 text-slate-200',
  MAINTENANCE: 'bg-violet-400/10 text-violet-200',
  SOLD: 'bg-slate-400/10 text-slate-200',
  EXPIRED: 'bg-rose-400/10 text-rose-200',
  PENDING: 'bg-amber-400/10 text-amber-200',
  PLANNED: 'bg-sky-400/10 text-sky-200',
  IN_PROGRESS: 'bg-cyan-400/10 text-cyan-200',
  COMPLETED: 'bg-emerald-400/10 text-emerald-200',
  CANCELLED: 'bg-rose-400/10 text-rose-200',
  expiring_soon: 'bg-orange-400/10 text-orange-200',
}

interface StatusBadgeProps {
  status: StatusValue
}

export function StatusBadge({ status }: StatusBadgeProps) {
  return (
    <span
      className={cn(
        'inline-flex rounded-full px-3 py-1 text-xs font-semibold capitalize tracking-wide',
        statusStyles[status] ?? 'bg-slate-400/10 text-slate-200',
      )}
    >
      {status.replaceAll('_', ' ').toLowerCase()}
    </span>
  )
}
