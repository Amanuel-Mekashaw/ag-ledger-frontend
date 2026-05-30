import { zodResolver } from '@hookform/resolvers/zod'
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { ArrowDownCircle, ArrowUpCircle, Pencil, RotateCcw, Trash2 } from 'lucide-react'
import { useState } from 'react'
import { useForm, useWatch } from 'react-hook-form'
import { listCars } from '../api/cars'
import {
  createExpense,
  createIncome,
  deleteExpense,
  deleteIncome,
  listExpenses,
  listIncomes,
  restoreExpense,
  restoreIncome,
  updateExpense,
  updateIncome,
} from '../api/finance'
import {
  expenseSchema,
  incomeSchema,
  type ExpenseFormValues,
  type ExpenseInput,
  type IncomeFormValues,
  type IncomeInput,
} from '../api/schemas'
import { listTrips } from '../api/trips'
import type { Expense, Income } from '../types/domain'
import { ExpenseCard } from '../components/domain/expense-card'
import { IncomeCard } from '../components/domain/income-card'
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
import { formatCurrency } from '../lib/format'

const incomeDefaults: IncomeFormValues = {
  tripId: '',
  category: 'TRIP_PAYMENT',
  title: '',
  amount: 0,
  paymentDate: '',
  paymentMethod: '',
  referenceNumber: '',
  note: '',
}

const expenseDefaults: ExpenseFormValues = {
  tripId: '',
  carId: '',
  category: 'FUEL',
  title: '',
  amount: 0,
  expenseDate: '',
  paymentMethod: '',
  receiptUrl: '',
  vendorName: '',
  note: '',
}

function IncomeForm({
  initialValues,
  trips,
  onSubmit,
  isPending,
}: {
  initialValues: IncomeFormValues
  trips: Array<{ id: string; tripNumber: string }>
  onSubmit: (values: IncomeInput) => void
  isPending: boolean
}) {
  const form = useForm<IncomeFormValues, unknown, IncomeInput>({
    resolver: zodResolver(incomeSchema),
    defaultValues: initialValues,
    values: initialValues,
  })
  const tripId = useWatch({ control: form.control, name: 'tripId' })
  const category = useWatch({ control: form.control, name: 'category' })

  return (
    <form className="space-y-4" onSubmit={form.handleSubmit(onSubmit)}>
      <div className="space-y-2">
        <Label htmlFor="tripId">Trip</Label>
        <Select
          value={tripId}
          onValueChange={(value) =>
            form.setValue('tripId', value, { shouldValidate: true })
          }
        >
          <SelectTrigger id="tripId">
            <SelectValue placeholder="Select trip" />
          </SelectTrigger>
          <SelectContent>
            {trips.map((trip) => (
              <SelectItem key={trip.id} value={trip.id}>
                {trip.tripNumber}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>
      <div className="grid gap-4 sm:grid-cols-2">
        <Input {...form.register('title')} placeholder="Title" />
        <Input {...form.register('amount')} type="number" placeholder="Amount" />
      </div>
      <div className="grid gap-4 sm:grid-cols-2">
        <Input {...form.register('paymentDate')} type="date" />
        <Select
          value={category}
          onValueChange={(value) =>
            form.setValue('category', value as IncomeInput['category'], {
              shouldValidate: true,
            })
          }
        >
          <SelectTrigger>
            <SelectValue placeholder="Select category" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="TRIP_PAYMENT">Trip payment</SelectItem>
            <SelectItem value="BONUS">Bonus</SelectItem>
            <SelectItem value="OTHER">Other</SelectItem>
          </SelectContent>
        </Select>
      </div>
      <div className="grid gap-4 sm:grid-cols-2">
        <Input {...form.register('paymentMethod')} placeholder="Payment method" />
        <Input {...form.register('referenceNumber')} placeholder="Reference number" />
      </div>
      <Textarea {...form.register('note')} placeholder="Note" />
      <Button className="w-full" type="submit" disabled={isPending}>
        {isPending ? 'Saving...' : 'Save income'}
      </Button>
    </form>
  )
}

function ExpenseForm({
  initialValues,
  trips,
  cars,
  onSubmit,
  isPending,
}: {
  initialValues: ExpenseFormValues
  trips: Array<{ id: string; tripNumber: string }>
  cars: Array<{ id: string; plateNumber: string }>
  onSubmit: (values: ExpenseInput) => void
  isPending: boolean
}) {
  const form = useForm<ExpenseFormValues, unknown, ExpenseInput>({
    resolver: zodResolver(expenseSchema),
    defaultValues: initialValues,
    values: initialValues,
  })
  const tripId = useWatch({ control: form.control, name: 'tripId' })
  const carId = useWatch({ control: form.control, name: 'carId' })
  const category = useWatch({ control: form.control, name: 'category' })

  return (
    <form className="space-y-4" onSubmit={form.handleSubmit(onSubmit)}>
      <div className="grid gap-4 sm:grid-cols-2">
        <Select
          value={tripId || '__none__'}
          onValueChange={(value) =>
            form.setValue('tripId', value === '__none__' ? '' : value, {
              shouldValidate: true,
            })
          }
        >
          <SelectTrigger>
            <SelectValue placeholder="Optional trip" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="__none__">Optional trip</SelectItem>
            {trips.map((trip) => (
              <SelectItem key={trip.id} value={trip.id}>
                {trip.tripNumber}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
        <Select
          value={carId || '__none__'}
          onValueChange={(value) =>
            form.setValue('carId', value === '__none__' ? '' : value, {
              shouldValidate: true,
            })
          }
        >
          <SelectTrigger>
            <SelectValue placeholder="Optional car" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="__none__">Optional car</SelectItem>
            {cars.map((car) => (
              <SelectItem key={car.id} value={car.id}>
                {car.plateNumber}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>
      <div className="grid gap-4 sm:grid-cols-2">
        <Input {...form.register('title')} placeholder="Title" />
        <Input {...form.register('amount')} type="number" placeholder="Amount" />
      </div>
      <div className="grid gap-4 sm:grid-cols-2">
        <Input {...form.register('expenseDate')} type="date" />
        <Select
          value={category}
          onValueChange={(value) =>
            form.setValue('category', value as ExpenseInput['category'], {
              shouldValidate: true,
            })
          }
        >
          <SelectTrigger>
            <SelectValue placeholder="Select category" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="FUEL">Fuel</SelectItem>
            <SelectItem value="DRIVER_PAYMENT">Driver payment</SelectItem>
            <SelectItem value="LOADING">Loading</SelectItem>
            <SelectItem value="OFFLOADING">Offloading</SelectItem>
            <SelectItem value="CUSTOMS">Customs</SelectItem>
            <SelectItem value="MAINTENANCE">Maintenance</SelectItem>
            <SelectItem value="TOLL">Toll</SelectItem>
            <SelectItem value="COMMISSION">Commission</SelectItem>
            <SelectItem value="OTHER">Other</SelectItem>
          </SelectContent>
        </Select>
      </div>
      <div className="grid gap-4 sm:grid-cols-2">
        <Input {...form.register('paymentMethod')} placeholder="Payment method" />
        <Input {...form.register('vendorName')} placeholder="Vendor name" />
      </div>
      <Input {...form.register('receiptUrl')} placeholder="Receipt URL" />
      <Textarea {...form.register('note')} placeholder="Note" />
      <Button className="w-full" type="submit" disabled={isPending}>
        {isPending ? 'Saving...' : 'Save expense'}
      </Button>
    </form>
  )
}

export function FinancePage() {
  const queryClient = useQueryClient()
  const [incomeOpen, setIncomeOpen] = useState(false)
  const [expenseOpen, setExpenseOpen] = useState(false)
  const [editingIncome, setEditingIncome] = useState<Income | null>(null)
  const [editingExpense, setEditingExpense] = useState<Expense | null>(null)
  const [showDeleted, setShowDeleted] = useState(false)

  const tripsQuery = useQuery({
    queryKey: ['trips-selector'],
    queryFn: () => listTrips({ page: 1, limit: 100, includeDeleted: false }),
  })
  const carsQuery = useQuery({
    queryKey: ['cars-selector'],
    queryFn: () => listCars({ page: 1, limit: 100, includeDeleted: false }),
  })

  const incomesQuery = useQuery({
    queryKey: ['incomes', showDeleted],
    queryFn: () => listIncomes({ page: 1, limit: 50, includeDeleted: showDeleted }),
  })

  const expensesQuery = useQuery({
    queryKey: ['expenses', showDeleted],
    queryFn: () =>
      listExpenses({
        page: 1,
        limit: 50,
        includeDeleted: String(showDeleted),
        transactionType: 'EXPENSE',
      }),
  })

  const refreshFinance = async () => {
    await queryClient.invalidateQueries({ queryKey: ['incomes'] })
    await queryClient.invalidateQueries({ queryKey: ['expenses'] })
  }

  const createIncomeMutation = useMutation({
    mutationFn: createIncome,
    onSuccess: async () => {
      await refreshFinance()
      setIncomeOpen(false)
    },
  })
  const updateIncomeMutation = useMutation({
    mutationFn: ({ id, values }: { id: string; values: Partial<IncomeInput> }) =>
      updateIncome(id, values),
    onSuccess: async () => {
      await refreshFinance()
      setEditingIncome(null)
    },
  })
  const deleteIncomeMutation = useMutation({
    mutationFn: deleteIncome,
    onSuccess: refreshFinance,
  })
  const restoreIncomeMutation = useMutation({
    mutationFn: restoreIncome,
    onSuccess: refreshFinance,
  })

  const createExpenseMutation = useMutation({
    mutationFn: createExpense,
    onSuccess: async () => {
      await refreshFinance()
      setExpenseOpen(false)
    },
  })
  const updateExpenseMutation = useMutation({
    mutationFn: ({ id, values }: { id: string; values: Partial<ExpenseInput> }) =>
      updateExpense(id, values),
    onSuccess: async () => {
      await refreshFinance()
      setEditingExpense(null)
    },
  })
  const deleteExpenseMutation = useMutation({
    mutationFn: deleteExpense,
    onSuccess: refreshFinance,
  })
  const restoreExpenseMutation = useMutation({
    mutationFn: restoreExpense,
    onSuccess: refreshFinance,
  })

  const incomes: Income[] = incomesQuery.data?.data ?? []
  const expenses: Expense[] = expensesQuery.data?.data ?? []
  const incomeTotal = incomes.reduce((sum, item) => sum + Number(item.amount), 0)
  const expenseTotal = expenses.reduce((sum, item) => sum + Number(item.amount), 0)

  const trips = (tripsQuery.data?.data ?? []).map((trip) => ({
    id: trip.id,
    tripNumber: trip.tripNumber,
  }))
  const cars = (carsQuery.data?.data ?? []).map((car) => ({
    id: car.id,
    plateNumber: car.plateNumber,
  }))

  return (
    <div className="space-y-6">
      <PageHeader
        eyebrow="Finance"
        title="Income and expense capture with full CRUD."
        description="Incomes and expenses now support create, edit, delete, and restore flows on top of the backend finance routes."
        actions={
          <div className="flex w-full gap-3 sm:w-auto">
            <Button variant="secondary" onClick={() => setShowDeleted((value) => !value)}>
              {showDeleted ? 'Hide deleted' : 'Show deleted'}
            </Button>
            <Button onClick={() => setIncomeOpen(true)}>New income</Button>
            <Button variant="secondary" onClick={() => setExpenseOpen(true)}>
              New expense
            </Button>
          </div>
        }
      />

      <div className="grid gap-4 md:grid-cols-2">
        <Card className="space-y-3">
          <div className="flex items-center gap-3">
            <ArrowUpCircle className="h-5 w-5 text-emerald-300" />
            <h2 className="text-lg font-semibold text-white">Income total</h2>
          </div>
          <p className="text-3xl font-semibold text-white">{formatCurrency(incomeTotal)}</p>
        </Card>
        <Card className="space-y-3">
          <div className="flex items-center gap-3">
            <ArrowDownCircle className="h-5 w-5 text-rose-300" />
            <h2 className="text-lg font-semibold text-white">Expense total</h2>
          </div>
          <p className="text-3xl font-semibold text-white">{formatCurrency(expenseTotal)}</p>
        </Card>
      </div>

      <div className="grid gap-6 xl:grid-cols-2">
        <section className="space-y-4">
          <h2 className="text-lg font-semibold text-white">Income flow</h2>
          <div className="space-y-4">
            {incomes.map((income) => (
              <Card key={income.id} className="space-y-4">
                <IncomeCard income={income} />
                <div className="flex flex-wrap gap-3">
                  <Button variant="secondary" onClick={() => setEditingIncome(income)}>
                    <Pencil className="h-4 w-4" />
                    Edit
                  </Button>
                  {!income.isDeleted ? (
                    <AlertDialog>
                      <AlertDialogTrigger asChild>
                        <Button variant="secondary">
                          <Trash2 className="h-4 w-4" />
                          Delete
                        </Button>
                      </AlertDialogTrigger>
                      <AlertDialogContent>
                        <AlertDialogHeader>
                          <AlertDialogTitle>Delete income?</AlertDialogTitle>
                          <AlertDialogDescription>
                            This performs a soft delete.
                          </AlertDialogDescription>
                        </AlertDialogHeader>
                        <AlertDialogFooter>
                          <AlertDialogCancel>Cancel</AlertDialogCancel>
                          <AlertDialogAction asChild>
                            <Button onClick={() => deleteIncomeMutation.mutate(income.id)}>
                              Delete
                            </Button>
                          </AlertDialogAction>
                        </AlertDialogFooter>
                      </AlertDialogContent>
                    </AlertDialog>
                  ) : (
                    <Button variant="secondary" onClick={() => restoreIncomeMutation.mutate(income.id)}>
                      <RotateCcw className="h-4 w-4" />
                      Restore
                    </Button>
                  )}
                </div>
              </Card>
            ))}
          </div>
        </section>

        <section className="space-y-4">
          <h2 className="text-lg font-semibold text-white">Expense flow</h2>
          <div className="space-y-4">
            {expenses.map((expense) => (
              <Card key={expense.id} className="space-y-4">
                <ExpenseCard expense={expense} />
                <div className="flex flex-wrap gap-3">
                  <Button variant="secondary" onClick={() => setEditingExpense(expense)}>
                    <Pencil className="h-4 w-4" />
                    Edit
                  </Button>
                  {!expense.isDeleted ? (
                    <AlertDialog>
                      <AlertDialogTrigger asChild>
                        <Button variant="secondary">
                          <Trash2 className="h-4 w-4" />
                          Delete
                        </Button>
                      </AlertDialogTrigger>
                      <AlertDialogContent>
                        <AlertDialogHeader>
                          <AlertDialogTitle>Delete expense?</AlertDialogTitle>
                          <AlertDialogDescription>
                            This performs a soft delete.
                          </AlertDialogDescription>
                        </AlertDialogHeader>
                        <AlertDialogFooter>
                          <AlertDialogCancel>Cancel</AlertDialogCancel>
                          <AlertDialogAction asChild>
                            <Button onClick={() => deleteExpenseMutation.mutate(expense.id)}>
                              Delete
                            </Button>
                          </AlertDialogAction>
                        </AlertDialogFooter>
                      </AlertDialogContent>
                    </AlertDialog>
                  ) : (
                    <Button variant="secondary" onClick={() => restoreExpenseMutation.mutate(expense.id)}>
                      <RotateCcw className="h-4 w-4" />
                      Restore
                    </Button>
                  )}
                </div>
              </Card>
            ))}
          </div>
        </section>
      </div>

      <Dialog open={incomeOpen} onOpenChange={setIncomeOpen}>
        <DialogContent>
          <DialogDismiss />
          <DialogHeader>
            <DialogTitle>Create income</DialogTitle>
            <DialogDescription>Capture a new income record.</DialogDescription>
          </DialogHeader>
          <IncomeForm
            initialValues={incomeDefaults}
            trips={trips}
            onSubmit={(values) => createIncomeMutation.mutate(values)}
            isPending={createIncomeMutation.isPending}
          />
        </DialogContent>
      </Dialog>

      <Dialog open={expenseOpen} onOpenChange={setExpenseOpen}>
        <DialogContent>
          <DialogDismiss />
          <DialogHeader>
            <DialogTitle>Create expense</DialogTitle>
            <DialogDescription>Capture a new expense record.</DialogDescription>
          </DialogHeader>
          <ExpenseForm
            initialValues={expenseDefaults}
            trips={trips}
            cars={cars}
            onSubmit={(values) => createExpenseMutation.mutate(values)}
            isPending={createExpenseMutation.isPending}
          />
        </DialogContent>
      </Dialog>

      <Dialog open={Boolean(editingIncome)} onOpenChange={(open) => !open && setEditingIncome(null)}>
        <DialogContent>
          <DialogDismiss />
          <DialogHeader>
            <DialogTitle>Edit income</DialogTitle>
            <DialogDescription>Update the income record.</DialogDescription>
          </DialogHeader>
          {editingIncome ? (
            <IncomeForm
              initialValues={{
                tripId: editingIncome.tripId,
                category: editingIncome.category,
                title: editingIncome.title ?? '',
                amount: Number(editingIncome.amount),
                paymentDate: editingIncome.paymentDate.slice(0, 10),
                paymentMethod: editingIncome.paymentMethod ?? '',
                referenceNumber: editingIncome.referenceNumber ?? '',
                note: editingIncome.note ?? '',
              }}
              trips={trips}
              onSubmit={(values) =>
                updateIncomeMutation.mutate({ id: editingIncome.id, values })
              }
              isPending={updateIncomeMutation.isPending}
            />
          ) : null}
        </DialogContent>
      </Dialog>

      <Dialog open={Boolean(editingExpense)} onOpenChange={(open) => !open && setEditingExpense(null)}>
        <DialogContent>
          <DialogDismiss />
          <DialogHeader>
            <DialogTitle>Edit expense</DialogTitle>
            <DialogDescription>Update the expense record.</DialogDescription>
          </DialogHeader>
          {editingExpense ? (
            <ExpenseForm
              initialValues={{
                tripId: editingExpense.tripId ?? '',
                carId: editingExpense.carId ?? '',
                category: editingExpense.category,
                title: editingExpense.title,
                amount: Number(editingExpense.amount),
                expenseDate: editingExpense.expenseDate.slice(0, 10),
                paymentMethod: editingExpense.paymentMethod ?? '',
                receiptUrl: editingExpense.receiptUrl ?? '',
                vendorName: editingExpense.vendorName ?? '',
                note: editingExpense.note ?? '',
              }}
              trips={trips}
              cars={cars}
              onSubmit={(values) =>
                updateExpenseMutation.mutate({ id: editingExpense.id, values })
              }
              isPending={updateExpenseMutation.isPending}
            />
          ) : null}
        </DialogContent>
      </Dialog>
    </div>
  )
}
