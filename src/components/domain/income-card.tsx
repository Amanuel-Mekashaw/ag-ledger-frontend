import { formatCurrency, formatDate } from '../../lib/format'
import type { Income } from '../../types/domain'
import { Card } from '../ui/card'
import { StatusBadge } from './status-badge'

interface IncomeCardProps {
  income: Income
}

export function IncomeCard({ income }: IncomeCardProps) {
  return (
    <Card className="space-y-3">
      <div className="flex items-start justify-between gap-3">
        <div>
          <p className="text-sm text-slate-400">{income.title ?? 'Income entry'}</p>
          <h3 className="text-base font-semibold text-white">{income.category}</h3>
        </div>
        <StatusBadge status={income.isDeleted ? 'INACTIVE' : 'ACTIVE'} />
      </div>
      <p className="text-2xl font-semibold text-white">
        {formatCurrency(income.amount)}
      </p>
      <div className="flex items-center justify-between text-sm text-slate-400">
        <span>{income.referenceNumber ?? income.tripId}</span>
        <span>{formatDate(income.paymentDate)}</span>
      </div>
    </Card>
  )
}
