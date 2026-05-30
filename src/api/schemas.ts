import { z } from 'zod'

export const loginSchema = z.object({
  email: z.email(),
  password: z.string().min(6),
})

export const tripSchema = z.object({
  tripNumber: z.string().min(1),
  carId: z.string().min(1),
  startLocation: z.string().min(1),
  destination: z.string().min(1),
  departureDate: z.string().optional(),
  arrivalDate: z.string().optional(),
  expectedIncome: z.coerce.number().positive().optional(),
  status: z.enum(['PLANNED', 'IN_PROGRESS', 'COMPLETED', 'CANCELLED']),
  note: z.string().optional(),
})

export const carSchema = z.object({
  plateNumber: z.string().min(2).max(20),
  status: z.enum(['ACTIVE', 'INACTIVE', 'MAINTENANCE', 'SOLD']),
  note: z.string().optional(),
})

export const insuranceSchema = z.object({
  carId: z.string().min(1),
  insuranceNumber: z.string().min(1),
  providerName: z.string().min(1),
  policyNumber: z.string().optional(),
  startDate: z.string().min(1),
  expiryDate: z.string().min(1),
  insuredAmount: z.coerce.number().positive().optional(),
  status: z.enum(['ACTIVE', 'EXPIRED', 'PENDING']),
  reminderBeforeDays: z.coerce.number().int().positive().optional(),
  note: z.string().optional(),
  fileIds: z.array(z.number()).optional(),
})

export const incomeSchema = z.object({
  tripId: z.string().min(1),
  category: z.enum(['TRIP_PAYMENT', 'BONUS', 'OTHER']),
  title: z.string().optional(),
  amount: z.coerce.number().positive(),
  paymentDate: z.string().min(1),
  paymentMethod: z.string().optional(),
  referenceNumber: z.string().optional(),
  note: z.string().optional(),
})

export const expenseSchema = z.object({
  tripId: z.string().optional(),
  carId: z.string().optional(),
  category: z.enum([
    'FUEL',
    'DRIVER_PAYMENT',
    'LOADING',
    'OFFLOADING',
    'CUSTOMS',
    'MAINTENANCE',
    'TOLL',
    'COMMISSION',
    'OTHER',
  ]),
  title: z.string().min(1),
  amount: z.coerce.number().positive(),
  expenseDate: z.string().min(1),
  paymentMethod: z.string().optional(),
  receiptUrl: z.string().optional(),
  vendorName: z.string().optional(),
  note: z.string().optional(),
})

export type LoginInput = z.output<typeof loginSchema>
export type TripInput = z.output<typeof tripSchema>
export type TripFormValues = z.input<typeof tripSchema>
export type CarInput = z.output<typeof carSchema>
export type CarFormValues = z.input<typeof carSchema>
export type InsuranceInput = z.output<typeof insuranceSchema>
export type InsuranceFormValues = z.input<typeof insuranceSchema>
export type IncomeInput = z.output<typeof incomeSchema>
export type IncomeFormValues = z.input<typeof incomeSchema>
export type ExpenseInput = z.output<typeof expenseSchema>
export type ExpenseFormValues = z.input<typeof expenseSchema>
