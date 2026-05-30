import { ArrowUpRight } from 'lucide-react'
import { Card } from '../ui/card'

interface AnalyticsCardProps {
  title: string
  value: string
  delta: string
  caption: string
}

export function AnalyticsCard({
  title,
  value,
  delta,
  caption,
}: AnalyticsCardProps) {
  return (
    <Card className="space-y-4">
      <div className="flex items-center justify-between">
        <p className="text-sm text-slate-400">{title}</p>
        <span className="inline-flex items-center gap-1 rounded-full bg-emerald-400/10 px-3 py-1 text-xs font-semibold text-emerald-200">
          <ArrowUpRight className="h-3.5 w-3.5" />
          {delta}
        </span>
      </div>
      <div>
        <p className="text-3xl font-semibold text-white">{value}</p>
        <p className="mt-2 text-sm text-slate-400">{caption}</p>
      </div>
    </Card>
  )
}
