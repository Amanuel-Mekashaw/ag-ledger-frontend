import { FilePlus2, Filter, ShieldAlert, Truck } from 'lucide-react'
import { Button } from '../ui/button'

interface QuickActionsProps {
  onCreateTrip: () => void
  onOpenFilters: () => void
}

export function QuickActions({
  onCreateTrip,
  onOpenFilters,
}: QuickActionsProps) {
  return (
    <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
      <Button variant="secondary" className="justify-start gap-3" onClick={onCreateTrip}>
        <FilePlus2 className="h-4 w-4" />
        New trip
      </Button>
      <Button variant="secondary" className="justify-start gap-3" onClick={onOpenFilters}>
        <Filter className="h-4 w-4" />
        Filter board
      </Button>
      <Button variant="secondary" className="justify-start gap-3">
        <Truck className="h-4 w-4" />
        Assign vehicle
      </Button>
      <Button variant="secondary" className="justify-start gap-3">
        <ShieldAlert className="h-4 w-4" />
        Review insurance
      </Button>
    </div>
  )
}
