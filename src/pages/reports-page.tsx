import { useQuery } from '@tanstack/react-query'
import { Download } from 'lucide-react'
import {
  getCarReport,
  getDashboardReport,
  getFinancialReport,
  getInsuranceReport,
  getTripReport,
} from '../api/reports'
import { PageHeader } from '../components/layout/page-header'
import { Button } from '../components/ui/button'
import { Card } from '../components/ui/card'
import { formatCurrency, formatDate } from '../lib/format'
import { downloadSimplePdf } from '../lib/pdf'

export function ReportsPage() {
  const dashboardQuery = useQuery({
    queryKey: ['dashboard-report'],
    queryFn: getDashboardReport,
  })
  const financialQuery = useQuery({
    queryKey: ['financial-report'],
    queryFn: () => getFinancialReport(new Date().getFullYear()),
  })
  const tripsQuery = useQuery({
    queryKey: ['trip-report'],
    queryFn: getTripReport,
  })
  const carsQuery = useQuery({
    queryKey: ['car-report'],
    queryFn: getCarReport,
  })
  const insuranceQuery = useQuery({
    queryKey: ['insurance-report'],
    queryFn: getInsuranceReport,
  })

  return (
    <div className="space-y-6">
      <PageHeader
        eyebrow="Reports"
        title="Analytics you can export without leaving the workspace."
        description="Reports are driven by your actual backend report routes. Each report block can be downloaded as a PDF for sharing or filing."
      />

      <div className="grid gap-4 lg:grid-cols-2">
        <Card className="space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-lg font-semibold text-white">Dashboard report</h2>
            <Button
              variant="secondary"
              onClick={() =>
                dashboardQuery.data &&
                downloadSimplePdf('dashboard-report', [
                  {
                    heading: 'Summary',
                    lines: [
                      `Total income: ${formatCurrency(dashboardQuery.data.totalIncome)}`,
                      `Total expense: ${formatCurrency(dashboardQuery.data.totalExpense)}`,
                      `Total profit: ${formatCurrency(dashboardQuery.data.totalProfit)}`,
                      `Total trips: ${dashboardQuery.data.totalTrips}`,
                      `Active trips: ${dashboardQuery.data.activeTrips}`,
                      `Active cars: ${dashboardQuery.data.activeCars}`,
                    ],
                  },
                ])
              }
            >
              <Download className="h-4 w-4" />
              PDF
            </Button>
          </div>
          {dashboardQuery.data ? (
            <div className="grid grid-cols-2 gap-3 text-sm text-slate-300">
              <p>Income: {formatCurrency(dashboardQuery.data.totalIncome)}</p>
              <p>Expense: {formatCurrency(dashboardQuery.data.totalExpense)}</p>
              <p>Profit: {formatCurrency(dashboardQuery.data.totalProfit)}</p>
              <p>Trips: {dashboardQuery.data.totalTrips}</p>
            </div>
          ) : null}
        </Card>

        <Card className="space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-lg font-semibold text-white">Financial report</h2>
            <Button
              variant="secondary"
              onClick={() =>
                financialQuery.data &&
                downloadSimplePdf('financial-report', [
                  {
                    heading: `Year ${financialQuery.data.year}`,
                    lines: financialQuery.data.monthlySummary.map(
                      (item) =>
                        `${item.month}: income ${formatCurrency(item.income)}, expense ${formatCurrency(item.expense)}, profit ${formatCurrency(item.profit)}`,
                    ),
                  },
                ])
              }
            >
              <Download className="h-4 w-4" />
              PDF
            </Button>
          </div>
          <div className="space-y-2 text-sm text-slate-300">
            {(financialQuery.data?.monthlySummary ?? []).slice(0, 4).map((item) => (
              <p key={item.month}>
                {item.month}: {formatCurrency(item.profit)}
              </p>
            ))}
          </div>
        </Card>
      </div>

      <div className="grid gap-4 lg:grid-cols-3">
        <Card className="space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-lg font-semibold text-white">Trip analytics</h2>
            <Button
              variant="secondary"
              onClick={() =>
                tripsQuery.data &&
                downloadSimplePdf('trip-report', [
                  {
                    heading: 'Trips',
                    lines: tripsQuery.data.map(
                      (trip) =>
                        `${trip.tripNumber}: ${trip.startLocation} to ${trip.destination}, profit ${formatCurrency(trip.netProfit)}`,
                    ),
                  },
                ])
              }
            >
              <Download className="h-4 w-4" />
              PDF
            </Button>
          </div>
          <div className="space-y-2 text-sm text-slate-300">
            {(tripsQuery.data ?? []).slice(0, 4).map((trip) => (
              <p key={trip.id}>
                {trip.tripNumber}: {formatCurrency(trip.netProfit)}
              </p>
            ))}
          </div>
        </Card>

        <Card className="space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-lg font-semibold text-white">Car analytics</h2>
            <Button
              variant="secondary"
              onClick={() =>
                carsQuery.data &&
                downloadSimplePdf('car-report', [
                  {
                    heading: 'Cars',
                    lines: carsQuery.data.map(
                      (car) =>
                        `${car.plateNumber}: trips ${car.tripsCount}, profit ${formatCurrency(car.profit)}`,
                    ),
                  },
                ])
              }
            >
              <Download className="h-4 w-4" />
              PDF
            </Button>
          </div>
          <div className="space-y-2 text-sm text-slate-300">
            {(carsQuery.data ?? []).slice(0, 4).map((car) => (
              <p key={car.carId}>
                {car.plateNumber}: {formatCurrency(car.profit)}
              </p>
            ))}
          </div>
        </Card>

        <Card className="space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-lg font-semibold text-white">Insurance report</h2>
            <Button
              variant="secondary"
              onClick={() =>
                insuranceQuery.data &&
                downloadSimplePdf('insurance-report', [
                  {
                    heading: 'Expiring soon',
                    lines: insuranceQuery.data.expiringSoon.map(
                      (item) =>
                        `${item.carPlateNumber}: ${item.providerName}, expires ${formatDate(item.expiryDate)}`,
                    ),
                  },
                ])
              }
            >
              <Download className="h-4 w-4" />
              PDF
            </Button>
          </div>
          <div className="space-y-2 text-sm text-slate-300">
            <p>Active: {insuranceQuery.data?.activeCount ?? 0}</p>
            <p>Expired: {insuranceQuery.data?.expiredCount ?? 0}</p>
            <p>Expiring soon: {insuranceQuery.data?.expiringSoonCount ?? 0}</p>
          </div>
        </Card>
      </div>
    </div>
  )
}
