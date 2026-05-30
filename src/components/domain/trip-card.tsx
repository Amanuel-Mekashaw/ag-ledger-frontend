import { MapPinned, Package2 } from 'lucide-react'
import { formatCurrency, formatDate } from '../../lib/format'
import type { Trip } from '../../types/domain'
import { Card } from '../ui/card'
import { StatusBadge } from './status-badge'

interface TripCardProps {
  trip: Trip
}

export function TripCard({ trip }: TripCardProps) {
  return (
    <Card className="space-y-4">
      <div className="flex items-start justify-between gap-4">
        <div className="space-y-1">
          <p className="text-sm text-cyan-200">{trip.tripNumber}</p>
          <h3 className="text-lg font-semibold text-white">
            {trip.startLocation} to {trip.destination}
          </h3>
          <p className="text-sm text-slate-400">
            {trip.car?.plateNumber ?? trip.carId}
          </p>
        </div>
        <StatusBadge status={trip.status} />
      </div>
      <div className="grid gap-3 text-sm text-slate-300">
        <div className="flex items-center gap-2">
          <MapPinned className="h-4 w-4 text-slate-500" />
          <span>
            {trip.departureDate ? formatDate(trip.departureDate) : 'No departure'} to{' '}
            {trip.arrivalDate ? formatDate(trip.arrivalDate) : 'No arrival'}
          </span>
        </div>
        <div className="flex items-center gap-2">
          <Package2 className="h-4 w-4 text-slate-500" />
          <span>{trip.containers?.length ?? 0} containers on this route</span>
        </div>
      </div>
      <div className="grid grid-cols-2 gap-3 rounded-2xl bg-slate-950/30 p-4 text-sm">
        <div>
          <p className="text-slate-500">Total income</p>
          <p className="mt-1 font-semibold text-white">
            {formatCurrency(Number(trip.totalIncome))}
          </p>
        </div>
        <div>
          <p className="text-slate-500">Total expense</p>
          <p className="mt-1 font-semibold text-white">
            {formatCurrency(Number(trip.totalExpense))}
          </p>
        </div>
      </div>
    </Card>
  )
}
