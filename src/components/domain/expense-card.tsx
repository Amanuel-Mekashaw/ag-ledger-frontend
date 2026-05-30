import { formatCurrency, formatDate } from '../../lib/format'
import type { Expense } from '../../types/domain'
import { Card } from '../ui/card'
import { StatusBadge } from './status-badge'

interface ExpenseCardProps {
  expense: Expense
}

export function ExpenseCard({ expense }: ExpenseCardProps) {
  return (
    <Card className="space-y-3">
      <div className="flex items-start justify-between gap-3">
        <div>
          <p className="text-sm text-slate-400">{expense.category}</p>
          <h3 className="text-base font-semibold text-white">
            {expense.title}
          </h3>
        </div>
        <StatusBadge status={expense.isDeleted ? 'INACTIVE' : 'ACTIVE'} />
      </div>
      <p className="text-2xl font-semibold text-white">
        {formatCurrency(expense.amount)}
      </p>
      <div className="flex items-center justify-between text-sm text-slate-400">
        <span>{expense.car?.plateNumber ?? expense.carId ?? 'General expense'}</span>
        <span>{formatDate(expense.expenseDate)}</span>
      </div>
    </Card>
  )
}
