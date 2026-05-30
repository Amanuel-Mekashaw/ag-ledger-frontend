import { zodResolver } from '@hookform/resolvers/zod'
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { AlertTriangle, FileUp, Pencil, RotateCcw, Trash2 } from 'lucide-react'
import { useState } from 'react'
import { useForm, useWatch } from 'react-hook-form'
import { listCars } from '../api/cars'
import {
  createInsurance,
  deleteInsurance,
  listInsurances,
  restoreInsurance,
  updateInsurance,
  uploadInsuranceFile,
} from '../api/insurances'
import {
  insuranceSchema,
  type InsuranceFormValues,
  type InsuranceInput,
} from '../api/schemas'
import type { Insurance } from '../types/domain'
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
import { formatCurrency, formatDate } from '../lib/format'

const defaultValues: InsuranceFormValues = {
  carId: '',
  insuranceNumber: '',
  providerName: '',
  policyNumber: '',
  startDate: '',
  expiryDate: '',
  insuredAmount: undefined,
  status: 'ACTIVE',
  reminderBeforeDays: 30,
  note: '',
  fileIds: [],
}

function InsuranceForm({
  initialValues,
  cars,
  onSubmit,
  isPending,
  uploadedFiles,
  onUpload,
  uploadPending,
}: {
  initialValues: InsuranceFormValues
  cars: Array<{ id: string; plateNumber: string }>
  onSubmit: (values: InsuranceInput) => void
  isPending: boolean
  uploadedFiles: number[]
  onUpload: (file: File) => void
  uploadPending: boolean
}) {
  const form = useForm<InsuranceFormValues, unknown, InsuranceInput>({
    resolver: zodResolver(insuranceSchema),
    defaultValues: initialValues,
    values: initialValues,
  })
  const carId = useWatch({ control: form.control, name: 'carId' })
  const status = useWatch({ control: form.control, name: 'status' })

  return (
    <form
      className="space-y-4"
      onSubmit={form.handleSubmit((values) =>
        onSubmit({ ...values, fileIds: uploadedFiles }),
      )}
    >
      <div className="grid gap-4 sm:grid-cols-2">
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
        <div className="space-y-2">
          <Label htmlFor="insuranceNumber">Insurance number</Label>
          <Input id="insuranceNumber" {...form.register('insuranceNumber')} />
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div className="space-y-2">
          <Label htmlFor="providerName">Provider</Label>
          <Input id="providerName" {...form.register('providerName')} />
        </div>
        <div className="space-y-2">
          <Label htmlFor="policyNumber">Policy number</Label>
          <Input id="policyNumber" {...form.register('policyNumber')} />
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div className="space-y-2">
          <Label htmlFor="startDate">Start date</Label>
          <Input id="startDate" {...form.register('startDate')} type="date" />
        </div>
        <div className="space-y-2">
          <Label htmlFor="expiryDate">Expiry date</Label>
          <Input id="expiryDate" {...form.register('expiryDate')} type="date" />
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div className="space-y-2">
          <Label htmlFor="insuredAmount">Insured amount</Label>
          <Input id="insuredAmount" {...form.register('insuredAmount')} type="number" />
        </div>
        <div className="space-y-2">
          <Label htmlFor="reminderBeforeDays">Reminder days</Label>
          <Input id="reminderBeforeDays" {...form.register('reminderBeforeDays')} type="number" />
        </div>
      </div>

      <div className="space-y-2">
        <Label htmlFor="status">Status</Label>
        <Select
          value={status}
          onValueChange={(value) =>
            form.setValue('status', value as InsuranceInput['status'], {
              shouldValidate: true,
            })
          }
        >
          <SelectTrigger id="status">
            <SelectValue placeholder="Select status" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="ACTIVE">Active</SelectItem>
            <SelectItem value="PENDING">Pending</SelectItem>
            <SelectItem value="EXPIRED">Expired</SelectItem>
          </SelectContent>
        </Select>
      </div>

      <div className="space-y-2">
        <Label>Insurance file</Label>
        <label className="flex cursor-pointer items-center justify-center gap-2 rounded-2xl border border-dashed border-white/15 bg-slate-950/30 px-4 py-4 text-sm text-slate-300">
          <FileUp className="h-4 w-4" />
          <span>{uploadPending ? 'Uploading...' : `Upload file (${uploadedFiles.length})`}</span>
          <input
            type="file"
            className="hidden"
            onChange={(event) => {
              const file = event.target.files?.[0]
              if (file) onUpload(file)
            }}
          />
        </label>
      </div>

      <div className="space-y-2">
        <Label htmlFor="note">Note</Label>
        <Textarea id="note" {...form.register('note')} />
      </div>

      <Button className="w-full" type="submit" disabled={isPending}>
        {isPending ? 'Saving...' : 'Save insurance'}
      </Button>
    </form>
  )
}

export function InsurancesPage() {
  const queryClient = useQueryClient()
  const [createOpen, setCreateOpen] = useState(false)
  const [editingInsurance, setEditingInsurance] = useState<Insurance | null>(null)
  const [showDeleted, setShowDeleted] = useState(false)
  const [uploadedFiles, setUploadedFiles] = useState<number[]>([])
  const [uploadMessage, setUploadMessage] = useState<string | null>(null)

  const carsQuery = useQuery({
    queryKey: ['cars-selector'],
    queryFn: () => listCars({ page: 1, limit: 100, includeDeleted: false }),
  })

  const insurancesQuery = useQuery({
    queryKey: ['insurances', showDeleted],
    queryFn: () => listInsurances({ page: 1, limit: 100, includeDeleted: showDeleted }),
  })

  const refreshInsurances = () =>
    queryClient.invalidateQueries({ queryKey: ['insurances'] })

  const createMutation = useMutation({
    mutationFn: createInsurance,
    onSuccess: async () => {
      await refreshInsurances()
      setUploadedFiles([])
      setCreateOpen(false)
    },
  })

  const updateMutation = useMutation({
    mutationFn: ({ id, values }: { id: string; values: Partial<InsuranceInput> }) =>
      updateInsurance(id, values),
    onSuccess: async () => {
      await refreshInsurances()
      setUploadedFiles([])
      setEditingInsurance(null)
    },
  })

  const deleteMutation = useMutation({
    mutationFn: deleteInsurance,
    onSuccess: refreshInsurances,
  })

  const restoreMutation = useMutation({
    mutationFn: restoreInsurance,
    onSuccess: refreshInsurances,
  })

  const uploadMutation = useMutation({
    mutationFn: (file: File) => uploadInsuranceFile(file),
    onSuccess: (file) => {
      setUploadedFiles((current) => [...current, file.id])
      setUploadMessage(`Uploaded ${file.originalFileName}`)
    },
    onError: () => {
      setUploadMessage(
        'Upload failed. Your backend still needs to mount the file route before this can succeed.',
      )
    },
  })

  const cars = (carsQuery.data?.data ?? []).map((car) => ({
    id: car.id,
    plateNumber: car.plateNumber,
  }))

  return (
    <div className="space-y-6">
      <PageHeader
        eyebrow="Insurance"
        title="Insurance records with create, edit, delete, and restore."
        description="This section now handles the full insurance lifecycle and keeps the file-linking flow aligned with your Prisma schema."
        actions={
          <div className="flex w-full gap-3 sm:w-auto">
            <Button variant="secondary" onClick={() => setShowDeleted((value) => !value)}>
              {showDeleted ? 'Hide deleted' : 'Show deleted'}
            </Button>
            <Button onClick={() => setCreateOpen(true)}>Add insurance</Button>
          </div>
        }
      />

      {uploadMessage ? (
        <Card className="flex items-start gap-3">
          <AlertTriangle className="mt-1 h-5 w-5 text-amber-300" />
          <p className="text-sm leading-7 text-slate-300">{uploadMessage}</p>
        </Card>
      ) : null}

      <div className="grid gap-4 xl:grid-cols-2">
        {(insurancesQuery.data?.data ?? []).map((insurance) => (
          <Card key={insurance.id} className="space-y-4">
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="text-sm text-slate-400">{insurance.providerName}</p>
                <h2 className="text-lg font-semibold text-white">
                  {insurance.insuranceNumber}
                </h2>
                <p className="text-sm text-slate-400">
                  {insurance.car?.plateNumber ?? insurance.carId}
                </p>
              </div>
              <StatusBadge status={insurance.isDeleted ? 'INACTIVE' : insurance.status} />
            </div>
            <div className="grid grid-cols-2 gap-3 rounded-2xl bg-slate-950/30 p-4 text-sm">
              <div>
                <p className="text-slate-500">Coverage</p>
                <p className="mt-1 font-semibold text-white">
                  {insurance.insuredAmount
                    ? formatCurrency(Number(insurance.insuredAmount))
                    : 'Not set'}
                </p>
              </div>
              <div>
                <p className="text-slate-500">Expiry</p>
                <p className="mt-1 font-semibold text-white">
                  {formatDate(insurance.expiryDate)}
                </p>
              </div>
            </div>
            <div className="flex flex-wrap gap-3">
              <Button variant="secondary" onClick={() => {
                setUploadedFiles((insurance.files ?? []).map((file) => file.id))
                setEditingInsurance(insurance)
              }}>
                <Pencil className="h-4 w-4" />
                Edit
              </Button>
              {!insurance.isDeleted ? (
                <AlertDialog>
                  <AlertDialogTrigger asChild>
                    <Button variant="secondary">
                      <Trash2 className="h-4 w-4" />
                      Delete
                    </Button>
                  </AlertDialogTrigger>
                  <AlertDialogContent>
                    <AlertDialogHeader>
                      <AlertDialogTitle>
                        Delete {insurance.insuranceNumber}?
                      </AlertDialogTitle>
                      <AlertDialogDescription>
                        This performs a soft delete through the insurance API.
                      </AlertDialogDescription>
                    </AlertDialogHeader>
                    <AlertDialogFooter>
                      <AlertDialogCancel>Cancel</AlertDialogCancel>
                      <AlertDialogAction asChild>
                        <Button onClick={() => deleteMutation.mutate(insurance.id)}>
                          Delete
                        </Button>
                      </AlertDialogAction>
                    </AlertDialogFooter>
                  </AlertDialogContent>
                </AlertDialog>
              ) : (
                <Button variant="secondary" onClick={() => restoreMutation.mutate(insurance.id)}>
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
            <DialogTitle>Add insurance</DialogTitle>
            <DialogDescription>Create a new insurance record.</DialogDescription>
          </DialogHeader>
          <InsuranceForm
            initialValues={defaultValues}
            cars={cars}
            onSubmit={(values) => createMutation.mutate(values)}
            isPending={createMutation.isPending}
            uploadedFiles={uploadedFiles}
            onUpload={(file) => uploadMutation.mutate(file)}
            uploadPending={uploadMutation.isPending}
          />
        </DialogContent>
      </Dialog>

      <Dialog
        open={Boolean(editingInsurance)}
        onOpenChange={(open) => !open && setEditingInsurance(null)}
      >
        <DialogContent>
          <DialogDismiss />
          <DialogHeader>
            <DialogTitle>Edit insurance</DialogTitle>
            <DialogDescription>Update policy details and linked files.</DialogDescription>
          </DialogHeader>
          {editingInsurance ? (
            <InsuranceForm
              initialValues={{
                carId: editingInsurance.carId,
                insuranceNumber: editingInsurance.insuranceNumber,
                providerName: editingInsurance.providerName,
                policyNumber: editingInsurance.policyNumber ?? '',
                startDate: editingInsurance.startDate.slice(0, 10),
                expiryDate: editingInsurance.expiryDate.slice(0, 10),
                insuredAmount: editingInsurance.insuredAmount ?? undefined,
                status: editingInsurance.status,
                reminderBeforeDays: editingInsurance.reminderBeforeDays ?? 30,
                note: editingInsurance.note ?? '',
                fileIds: (editingInsurance.files ?? []).map((file) => file.id),
              }}
              cars={cars}
              onSubmit={(values) =>
                updateMutation.mutate({ id: editingInsurance.id, values })
              }
              isPending={updateMutation.isPending}
              uploadedFiles={uploadedFiles}
              onUpload={(file) => uploadMutation.mutate(file)}
              uploadPending={uploadMutation.isPending}
            />
          ) : null}
        </DialogContent>
      </Dialog>
    </div>
  )
}
