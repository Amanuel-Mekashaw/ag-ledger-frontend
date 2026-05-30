import { useQuery } from '@tanstack/react-query'
import {
  ArrowDownCircle,
  ArrowUpCircle,
  CarFront,
  CircleDollarSign,
} from 'lucide-react'
import { getDashboardReport } from '../api/reports'
import { SummaryCard } from '../components/domain/summary-card'
import { PageHeader } from '../components/layout/page-header'
import { Card } from '../components/ui/card'
import { formatCurrency } from '../lib/format'

export function DashboardPage() {
  const { data, isLoading } = useQuery({
    queryKey: ['dashboard-report'],
    queryFn: getDashboardReport,
  })

  return (
    <div className="space-y-6">
      <PageHeader
        eyebrow="Operations overview"
        title="Fast control across trips, money, vehicles, and insurance."
        description="The dashboard is now driven by your backend report endpoint rather than mock data, with the rest of the workspace linked to the actual CRUD routes."
      />

      {isLoading || !data ? (
        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
          {Array.from({ length: 4 }).map((_, index) => (
            <div
              key={index}
              className="h-36 animate-pulse rounded-[28px] border border-white/10 bg-white/5"
            />
          ))}
        </div>
      ) : (
        <>
          <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
            <SummaryCard
              title="Total income"
              value={formatCurrency(data.totalIncome)}
              detail={`${data.totalTrips} recorded trips`}
              icon={ArrowUpCircle}
            />
            <SummaryCard
              title="Total expense"
              value={formatCurrency(data.totalExpense)}
              detail={`${data.activeTrips} trips currently active`}
              icon={ArrowDownCircle}
            />
            <SummaryCard
              title="Total profit"
              value={formatCurrency(data.totalProfit)}
              detail={`${data.completedTrips} trips completed`}
              icon={CircleDollarSign}
            />
            <SummaryCard
              title="Fleet readiness"
              value={`${data.activeCars}/${data.totalCars}`}
              detail={`${data.insuranceExpiringSoon} insurance items expiring soon`}
              icon={CarFront}
            />
          </div>

          <div className="grid gap-4 lg:grid-cols-2">
            <Card className="space-y-3">
              <h2 className="text-lg font-semibold text-white">What changed</h2>
              <p className="text-sm leading-7 text-slate-400">
                The app shell now authenticates against your backend, pulls live
                dashboard metrics, and routes into real data-entry surfaces for
                trips, cars, insurance, income, expenses, and reporting.
              </p>
            </Card>
            <Card className="space-y-3">
              <h2 className="text-lg font-semibold text-white">Backend note</h2>
              <p className="text-sm leading-7 text-slate-400">
                Insurance file upload is implemented in the frontend, but your
                backend must mount `file.routes.ts` for `/files` or `/api/files`
                before uploads can succeed.
              </p>
            </Card>
          </div>
        </>
      )}
    </div>
  )
}
