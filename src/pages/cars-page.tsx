import { zodResolver } from '@hookform/resolvers/zod'
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { Pencil, RotateCcw, Trash2 } from 'lucide-react'
import { useState } from 'react'
import { useForm, useWatch } from 'react-hook-form'
import {
  createCar,
  deleteCar,
  listCars,
  restoreCar,
  updateCar,
} from '../api/cars'
import { carSchema, type CarFormValues, type CarInput } from '../api/schemas'
import type { Car } from '../types/domain'
import { StatusBadge } from '../components/domain/status-badge'
import { PageHeader } from '../components/layout/page-header'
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

const defaultValues: CarFormValues = {
  plateNumber: '',
  status: 'ACTIVE',
  note: '',
}

function CarForm({
  initialValues,
  onSubmit,
  isPending,
}: {
  initialValues: CarFormValues
  onSubmit: (values: CarInput) => void
  isPending: boolean
}) {
  const form = useForm<CarFormValues, unknown, CarInput>({
    resolver: zodResolver(carSchema),
    defaultValues: initialValues,
    values: initialValues,
  })
  const status = useWatch({ control: form.control, name: 'status' })

  return (
    <form className="space-y-4" onSubmit={form.handleSubmit(onSubmit)}>
      <div className="space-y-2">
        <Label htmlFor="plateNumber">Plate number</Label>
        <Input id="plateNumber" {...form.register('plateNumber')} placeholder="AA-12345" />
      </div>
      <div className="space-y-2">
        <Label htmlFor="status">Status</Label>
        <Select
          value={status}
          onValueChange={(value) =>
            form.setValue('status', value as CarInput['status'], { shouldValidate: true })
          }
        >
          <SelectTrigger id="status">
            <SelectValue placeholder="Select status" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="ACTIVE">Active</SelectItem>
            <SelectItem value="INACTIVE">Inactive</SelectItem>
            <SelectItem value="MAINTENANCE">Maintenance</SelectItem>
            <SelectItem value="SOLD">Sold</SelectItem>
          </SelectContent>
        </Select>
      </div>
      <div className="space-y-2">
        <Label htmlFor="note">Note</Label>
        <Textarea id="note" {...form.register('note')} />
      </div>
      <Button className="w-full" type="submit" disabled={isPending}>
        {isPending ? 'Saving...' : 'Save car'}
      </Button>
    </form>
  )
}

export function CarsPage() {
  const queryClient = useQueryClient()
  const [createOpen, setCreateOpen] = useState(false)
  const [editingCar, setEditingCar] = useState<Car | null>(null)
  const [showDeleted, setShowDeleted] = useState(false)

  const carsQuery = useQuery({
    queryKey: ['cars', showDeleted],
    queryFn: () => listCars({ page: 1, limit: 100, includeDeleted: showDeleted }),
  })

  const refreshCars = () => queryClient.invalidateQueries({ queryKey: ['cars'] })

  const createMutation = useMutation({
    mutationFn: createCar,
    onSuccess: async () => {
      await refreshCars()
      setCreateOpen(false)
    },
  })

  const updateMutation = useMutation({
    mutationFn: ({ id, values }: { id: string; values: Partial<CarInput> }) =>
      updateCar(id, values),
    onSuccess: async () => {
      await refreshCars()
      setEditingCar(null)
    },
  })

  const deleteMutation = useMutation({
    mutationFn: deleteCar,
    onSuccess: refreshCars,
  })

  const restoreMutation = useMutation({
    mutationFn: restoreCar,
    onSuccess: refreshCars,
  })

  return (
    <div className="space-y-6">
      <PageHeader
        eyebrow="Cars"
        title="Fleet management with proper CRUD."
        description="Cars now support create, edit, soft-delete, and restore flows using shadcn-style dialogs instead of placeholder forms."
        actions={
          <div className="flex w-full gap-3 sm:w-auto">
            <Button variant="secondary" onClick={() => setShowDeleted((value) => !value)}>
              {showDeleted ? 'Hide deleted' : 'Show deleted'}
            </Button>
            <Button onClick={() => setCreateOpen(true)}>Add car</Button>
          </div>
        }
      />

      <div className="grid gap-4 xl:grid-cols-2">
        {(carsQuery.data?.data ?? []).map((car) => (
          <Card key={car.id} className="space-y-4">
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="text-sm text-slate-400">Plate number</p>
                <h2 className="text-xl font-semibold text-white">{car.plateNumber}</h2>
              </div>
              <StatusBadge status={car.isDeleted ? 'INACTIVE' : car.status} />
            </div>
            <p className="text-sm leading-7 text-slate-400">
              {car.note || 'No operational note added for this vehicle.'}
            </p>
            <div className="flex flex-wrap gap-3">
              <Button variant="secondary" onClick={() => setEditingCar(car)}>
                <Pencil className="h-4 w-4" />
                Edit
              </Button>
              {!car.isDeleted ? (
                <AlertDialog>
                  <AlertDialogTrigger asChild>
                    <Button variant="secondary">
                      <Trash2 className="h-4 w-4" />
                      Delete
                    </Button>
                  </AlertDialogTrigger>
                  <AlertDialogContent>
                    <AlertDialogHeader>
                      <AlertDialogTitle>Delete {car.plateNumber}?</AlertDialogTitle>
                      <AlertDialogDescription>
                        This performs a soft delete through your backend.
                      </AlertDialogDescription>
                    </AlertDialogHeader>
                    <AlertDialogFooter>
                      <AlertDialogCancel>Cancel</AlertDialogCancel>
                      <AlertDialogAction asChild>
                        <Button onClick={() => deleteMutation.mutate(car.id)}>Delete</Button>
                      </AlertDialogAction>
                    </AlertDialogFooter>
                  </AlertDialogContent>
                </AlertDialog>
              ) : (
                <Button variant="secondary" onClick={() => restoreMutation.mutate(car.id)}>
                  <RotateCcw className="h-4 w-4" />
                  Restore
                </Button>
              )}
            </div>
          </Card>
        ))}
      </div>

      <Dialog open={createOpen} onOpenChange={setCreateOpen}>
        <DialogContent>
          <DialogDismiss />
          <DialogHeader>
            <DialogTitle>Add car</DialogTitle>
            <DialogDescription>Create a new car using the backend car schema.</DialogDescription>
          </DialogHeader>
          <CarForm
            initialValues={defaultValues}
            onSubmit={(values) => createMutation.mutate(values)}
            isPending={createMutation.isPending}
          />
        </DialogContent>
      </Dialog>

      <Dialog open={Boolean(editingCar)} onOpenChange={(open) => !open && setEditingCar(null)}>
        <DialogContent>
          <DialogDismiss />
          <DialogHeader>
            <DialogTitle>Edit car</DialogTitle>
            <DialogDescription>Update plate number, status, or note.</DialogDescription>
          </DialogHeader>
          {editingCar ? (
            <CarForm
              initialValues={{
                plateNumber: editingCar.plateNumber,
                status: editingCar.status,
                note: editingCar.note ?? '',
              }}
              onSubmit={(values) =>
                updateMutation.mutate({ id: editingCar.id, values })
              }
              isPending={updateMutation.isPending}
            />
          ) : null}
        </DialogContent>
      </Dialog>
    </div>
  )
}
