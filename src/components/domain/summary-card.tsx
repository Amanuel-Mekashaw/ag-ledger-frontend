import type { LucideIcon } from 'lucide-react'
import { Card } from '../ui/card'

interface SummaryCardProps {
  title: string
  value: string
  detail: string
  icon: LucideIcon
}

export function SummaryCard({
  title,
  value,
  detail,
  icon: Icon,
}: SummaryCardProps) {
  return (
    <Card className="space-y-4">
      <div className="flex items-center justify-between">
        <p className="text-sm text-slate-400">{title}</p>
        <span className="rounded-2xl bg-cyan-400/10 p-3 text-cyan-200">
          <Icon className="h-5 w-5" />
        </span>
      </div>
      <div className="space-y-1">
        <p className="text-2xl font-semibold text-white">{value}</p>
        <p className="text-sm text-slate-400">{detail}</p>
      </div>
    </Card>
  )
}
