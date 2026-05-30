export type UserRole = 'ADMIN' | 'USER'
export type CarStatus = 'ACTIVE' | 'INACTIVE' | 'MAINTENANCE' | 'SOLD'
export type InsuranceStatus = 'ACTIVE' | 'EXPIRED' | 'PENDING'
export type TripStatus = 'PLANNED' | 'IN_PROGRESS' | 'COMPLETED' | 'CANCELLED'
export type IncomeCategory = 'TRIP_PAYMENT' | 'BONUS' | 'OTHER'
export type ExpenseCategory =
  | 'FUEL'
  | 'DRIVER_PAYMENT'
  | 'LOADING'
  | 'OFFLOADING'
  | 'CUSTOMS'
  | 'MAINTENANCE'
  | 'TOLL'
  | 'COMMISSION'
  | 'OTHER'

export interface AuthUser {
  id: string
  fullName: string
  email: string
  role: UserRole
  isActive: boolean
  createdAt: string
  updatedAt: string
}

export interface FileRecord {
  id: number
  originalFileName: string
  path: string
  mimeType: string
  size: number
  createdAt: string
  isDeleted: boolean
  insuranceId?: string | null
}

export interface Car {
  id: string
  plateNumber: string
  status: CarStatus
  note?: string | null
  isDeleted: boolean
  deletedAt?: string | null
  createdAt: string
  updatedAt: string
  insurances?: Insurance[]
}

export interface Insurance {
  id: string
  insuranceNumber: string
  carId: string
  providerName: string
  policyNumber?: string | null
  startDate: string
  expiryDate: string
  insuredAmount?: number | null
  status: InsuranceStatus
  reminderBeforeDays?: number | null
  note?: string | null
  isDeleted: boolean
  deletedAt?: string | null
  createdAt: string
  updatedAt: string
  car?: Car
  files?: FileRecord[]
}

export interface Container {
  id: string
  tripId: string
  containerNumber: string
  note?: string | null
  isDeleted: boolean
  createdAt: string
  updatedAt: string
}

export interface Income {
  id: string
  tripId: string
  category: IncomeCategory
  title?: string | null
  amount: number
  paymentDate: string
  paymentMethod?: string | null
  referenceNumber?: string | null
  note?: string | null
  isDeleted: boolean
  deletedAt?: string | null
  createdAt: string
  updatedAt: string
}

export interface Expense {
  id: string
  tripId?: string | null
  carId?: string | null
  category: ExpenseCategory
  title: string
  amount: number
  expenseDate: string
  paymentMethod?: string | null
  receiptUrl?: string | null
  vendorName?: string | null
  note?: string | null
  isDeleted: boolean
  deletedAt?: string | null
  createdAt: string
  updatedAt: string
  car?: Car | null
  trip?: Trip | null
}

export interface Trip {
  id: string
  tripNumber: string
  carId: string
  startLocation: string
  destination: string
  departureDate?: string | null
  arrivalDate?: string | null
  expectedIncome?: number | null
  totalIncome: number
  totalExpense: number
  netProfit: number
  status: TripStatus
  note?: string | null
  isDeleted: boolean
  deletedAt?: string | null
  createdAt: string
  updatedAt: string
  car?: Car
  containers?: Container[]
  incomes?: Income[]
  expenses?: Expense[]
}

export interface PaginationMeta {
  total: number
  page?: number
  limit?: number
  totalPages?: number
}

export interface DashboardSummary {
  totalIncome: number
  totalExpense: number
  totalProfit: number
  totalTrips: number
  activeTrips: number
  completedTrips: number
  totalCars: number
  activeCars: number
  insuranceExpiringSoon: number
}

export interface FinancialMonthlySummary {
  month: string
  income: number
  expense: number
  profit: number
}

export interface FinancialReport {
  year: number
  totalIncome: number
  totalExpense: number
  totalProfit: number
  monthlySummary: FinancialMonthlySummary[]
  incomeByCategory: Record<string, number>
  expenseByCategory: Record<string, number>
}

export interface TripReport {
  id: string
  tripNumber: string
  carPlateNumber: string
  startLocation: string
  destination: string
  status: TripStatus
  expectedIncome?: number | null
  totalIncome: number
  totalExpense: number
  netProfit: number
  durationDays?: number | null
  containersCount: number
  containers: string[]
}

export interface CarReport {
  carId: string
  plateNumber: string
  status: CarStatus
  tripsCount: number
  revenue: number
  tripExpenses: number
  directExpenses: number
  totalExpenses: number
  profit: number
}

export interface InsuranceReportItem {
  id: string
  carPlateNumber: string
  providerName: string
  policyNumber?: string | null
  startDate: string
  expiryDate: string
  insuredAmount?: number | null
  status: InsuranceStatus
  daysRemaining: number
}

export interface InsuranceReport {
  activeCount: number
  expiredCount: number
  expiringSoonCount: number
  active: InsuranceReportItem[]
  expired: InsuranceReportItem[]
  expiringSoon: InsuranceReportItem[]
}
