import type { LucideIcon } from 'lucide-react'
import { Card } from '../ui/card'
import { Button } from '../ui/button'

interface EmptyStateProps {
  icon: LucideIcon
  title: string
  description: string
  actionLabel: string
  onAction: () => void
}

export function EmptyState({
  icon: Icon,
  title,
  description,
  actionLabel,
  onAction,
}: EmptyStateProps) {
  return (
    <Card className="flex flex-col items-center gap-4 py-10 text-center">
      <span className="rounded-full bg-cyan-400/10 p-4 text-cyan-200">
        <Icon className="h-6 w-6" />
      </span>
      <div className="space-y-2">
        <h3 className="text-lg font-semibold text-white">{title}</h3>
        <p className="max-w-md text-sm leading-6 text-slate-400">{description}</p>
      </div>
      <Button onClick={onAction}>{actionLabel}</Button>
    </Card>
  )
}
