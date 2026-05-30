import { zodResolver } from '@hookform/resolvers/zod'
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { Pencil, Plus, RotateCcw, Trash2 } from 'lucide-react'
import { useState } from 'react'
import { useForm, useWatch } from 'react-hook-form'
import { listCars } from '../api/cars'
import { tripSchema, type TripFormValues, type TripInput } from '../api/schemas'
import { createTrip, deleteTrip, listTrips, restoreTrip, updateTrip } from '../api/trips'
import type { Trip } from '../types/domain'
import { EmptyState } from '../components/domain/empty-state'
import { TripCard } from '../components/domain/trip-card'
import { PageHeader } from '../components/layout/page-header'
import { SearchBar } from '../components/layout/search-bar'
import { SectionHeader } from '../components/layout/section-header'
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from '../components/ui/alert-dialog'
import { Button } from '../components/ui/button'
import { Card } from '../components/ui/card'
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogDismiss,
  DialogHeader,
  DialogTitle,
} from '../components/ui/dialog'
import { Input } from '../components/ui/input'
import { Label } from '../components/ui/label'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '../components/ui/select'
import { Textarea } from '../components/ui/textarea'

const defaultValues: TripFormValues = {
  tripNumber: '',
  carId: '',
  startLocation: '',
  destination: '',
  departureDate: '',
  arrivalDate: '',
  expectedIncome: undefined,
  status: 'PLANNED',
  note: '',
}

function TripForm({
  initialValues,
  onSubmit,
  isPending,
  cars,
}: {
  initialValues: TripFormValues
  onSubmit: (values: TripInput) => void
  isPending: boolean
  cars: Array<{ id: string; plateNumber: string }>
}) {
  const form = useForm<TripFormValues, unknown, TripInput>({
    resolver: zodResolver(tripSchema),
    defaultValues: initialValues,
    values: initialValues,
  })
  const carId = useWatch({ control: form.control, name: 'carId' })
  const status = useWatch({ control: form.control, name: 'status' })

  return (
    <form className="space-y-4" onSubmit={form.handleSubmit(onSubmit)}>
      <div className="grid gap-4 sm:grid-cols-2">
        <div className="space-y-2">
          <Label htmlFor="tripNumber">Trip number</Label>
          <Input id="tripNumber" {...form.register('tripNumber')} placeholder="TRP-2081" />
        </div>
        <div className="space-y-2">
          <Label htmlFor="carId">Car</Label>
          <Select
            value={carId}
            onValueChange={(value) =>
              form.setValue('carId', value, { shouldValidate: true })
            }
          >
            <SelectTrigger id="carId">
              <SelectValue placeholder="Select a car" />
            </SelectTrigger>
            <SelectContent>
              {cars.map((car) => (
                <SelectItem key={car.id} value={car.id}>
                  {car.plateNumber}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div className="space-y-2">
          <Label htmlFor="startLocation">Start location</Label>
          <Input id="startLocation" {...form.register('startLocation')} />
        </div>
        <div className="space-y-2">
          <Label htmlFor="destination">Destination</Label>
          <Input id="destination" {...form.register('destination')} />
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div className="space-y-2">
          <Label htmlFor="departureDate">Departure</Label>
          <Input id="departureDate" {...form.register('departureDate')} type="datetime-local" />
        </div>
        <div className="space-y-2">
          <Label htmlFor="arrivalDate">Arrival</Label>
          <Input id="arrivalDate" {...form.register('arrivalDate')} type="datetime-local" />
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div className="space-y-2">
          <Label htmlFor="expectedIncome">Expected income</Label>
          <Input id="expectedIncome" {...form.register('expectedIncome')} type="number" />
        </div>
        <div className="space-y-2">
          <Label htmlFor="status">Status</Label>
          <Select
            value={status}
            onValueChange={(value) =>
              form.setValue('status', value as TripInput['status'], { shouldValidate: true })
            }
          >
            <SelectTrigger id="status">
              <SelectValue placeholder="Select status" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="PLANNED">Planned</SelectItem>
              <SelectItem value="IN_PROGRESS">In progress</SelectItem>
              <SelectItem value="COMPLETED">Completed</SelectItem>
              <SelectItem value="CANCELLED">Cancelled</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>

      <div className="space-y-2">
        <Label htmlFor="note">Note</Label>
        <Textarea id="note" {...form.register('note')} />
      </div>

      <Button className="w-full" type="submit" disabled={isPending}>
        {isPending ? 'Saving...' : 'Save trip'}
      </Button>
    </form>
  )
}

export function TripsPage() {
  const queryClient = useQueryClient()
  const [search, setSearch] = useState('')
  const [createOpen, setCreateOpen] = useState(false)
  const [editingTrip, setEditingTrip] = useState<Trip | null>(null)
  const [showDeleted, setShowDeleted] = useState(false)

  const tripsQuery = useQuery({
    queryKey: ['trips', search, showDeleted],
    queryFn: () =>
      listTrips({
        page: 1,
        limit: 50,
        search: search || undefined,
        includeDeleted: showDeleted,
      }),
  })

  const carsQuery = useQuery({
    queryKey: ['cars-selector'],
    queryFn: () => listCars({ page: 1, limit: 100, includeDeleted: false }),
  })

  const refreshTrips = () => queryClient.invalidateQueries({ queryKey: ['trips'] })

  const createMutation = useMutation({
    mutationFn: createTrip,
    onSuccess: async () => {
      await refreshTrips()
      setCreateOpen(false)
    },
  })

  const updateMutation = useMutation({
    mutationFn: ({ id, values }: { id: string; values: Partial<TripInput> }) =>
      updateTrip(id, values),
    onSuccess: async () => {
      await refreshTrips()
      setEditingTrip(null)
    },
  })

  const deleteMutation = useMutation({
    mutationFn: deleteTrip,
    onSuccess: refreshTrips,
  })

  const restoreMutation = useMutation({
    mutationFn: restoreTrip,
    onSuccess: refreshTrips,
  })

  const trips = tripsQuery.data?.data ?? []
  const cars = (carsQuery.data?.data ?? []).map((car) => ({
    id: car.id,
    plateNumber: car.plateNumber,
  }))

  return (
    <div className="space-y-6">
      <PageHeader
        eyebrow="Trips"
        title="Dispatch and route execution with full CRUD."
        description="Trips now support create, edit, soft-delete, restore, and backend search, all through the actual trip routes."
        actions={
          <div className="flex w-full gap-3 sm:w-auto">
            <Button variant="secondary" onClick={() => setShowDeleted((value) => !value)}>
              {showDeleted ? 'Hide deleted' : 'Show deleted'}
            </Button>
            <Button onClick={() => setCreateOpen(true)}>New trip</Button>
          </div>
        }
      />

      <Card className="space-y-4">
        <SectionHeader
          title="Search trips"
          description="Search by trip number using the backend trip filter."
        />
        <SearchBar value={search} onChange={setSearch} />
      </Card>

      <section className="space-y-4">
        <SectionHeader
          title="Live trip board"
          description="Touch-friendly cards with direct edit, delete, and restore actions."
          action={
            <Button variant="secondary" onClick={() => setCreateOpen(true)}>
              <Plus className="h-4 w-4" />
              Create
            </Button>
          }
        />
        {trips.length > 0 ? (
          <div className="grid gap-4 xl:grid-cols-2">
            {trips.map((trip) => (
              <Card key={trip.id} className="space-y-4">
                <TripCard trip={trip} />
                <div className="flex flex-wrap gap-3">
                  <Button variant="secondary" onClick={() => setEditingTrip(trip)}>
                    <Pencil className="h-4 w-4" />
                    Edit
                  </Button>
                  {!trip.isDeleted ? (
                    <AlertDialog>
                      <AlertDialogTrigger asChild>
                        <Button variant="secondary">
                          <Trash2 className="h-4 w-4" />
                          Delete
                        </Button>
                      </AlertDialogTrigger>
                      <AlertDialogContent>
                        <AlertDialogHeader>
                          <AlertDialogTitle>Delete {trip.tripNumber}?</AlertDialogTitle>
                          <AlertDialogDescription>
                            This performs a soft delete and preserves restore support.
                          </AlertDialogDescription>
                        </AlertDialogHeader>
                        <AlertDialogFooter>
                          <AlertDialogCancel>Cancel</AlertDialogCancel>
                          <AlertDialogAction asChild>
                            <Button onClick={() => deleteMutation.mutate(trip.id)}>Delete</Button>
                          </AlertDialogAction>
                        </AlertDialogFooter>
                      </AlertDialogContent>
                    </AlertDialog>
                  ) : (
                    <Button variant="secondary" onClick={() => restoreMutation.mutate(trip.id)}>
                      <RotateCcw className="h-4 w-4" />
                      Restore
                    </Button>
                  )}
                </div>
              </Card>
            ))}
          </div>
        ) : (
          <EmptyState
            icon={Plus}
            title="No trips found"
            description="Create your first trip or adjust the search query."
            actionLabel="Create trip"
            onAction={() => setCreateOpen(true)}
          />
        )}
      </section>

      <Dialog open={createOpen} onOpenChange={setCreateOpen}>
        <DialogContent>
          <DialogDismiss />
          <DialogHeader>
            <DialogTitle>Create trip</DialogTitle>
            <DialogDescription>
              Built from the backend CreateTrip schema.
            </DialogDescription>
          </DialogHeader>
          <TripForm
            initialValues={defaultValues}
            onSubmit={(values) => createMutation.mutate(values)}
            isPending={createMutation.isPending}
            cars={cars}
          />
        </DialogContent>
      </Dialog>

      <Dialog open={Boolean(editingTrip)} onOpenChange={(open) => !open && setEditingTrip(null)}>
        <DialogContent>
          <DialogDismiss />
          <DialogHeader>
            <DialogTitle>Edit trip</DialogTitle>
            <DialogDescription>Update trip details and route status.</DialogDescription>
          </DialogHeader>
          {editingTrip ? (
            <TripForm
              initialValues={{
                tripNumber: editingTrip.tripNumber,
                carId: editingTrip.carId,
                startLocation: editingTrip.startLocation,
                destination: editingTrip.destination,
                departureDate: editingTrip.departureDate
                  ? editingTrip.departureDate.slice(0, 16)
                  : '',
                arrivalDate: editingTrip.arrivalDate
                  ? editingTrip.arrivalDate.slice(0, 16)
                  : '',
                expectedIncome: editingTrip.expectedIncome ?? undefined,
                status: editingTrip.status,
                note: editingTrip.note ?? '',
              }}
              onSubmit={(values) =>
                updateMutation.mutate({ id: editingTrip.id, values })
              }
              isPending={updateMutation.isPending}
              cars={cars}
            />
          ) : null}
        </DialogContent>
      </Dialog>
    </div>
  )
}
