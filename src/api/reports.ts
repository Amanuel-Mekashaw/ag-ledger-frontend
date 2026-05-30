import { http, unwrap } from './http'
import type {
  CarReport,
  DashboardSummary,
  FinancialReport,
  InsuranceReport,
  TripReport,
} from '../types/domain'

export function getDashboardReport() {
  return unwrap<DashboardSummary>(http.get('/reports/dashboard'))
}

export function getFinancialReport(year?: number) {
  return unwrap<FinancialReport>(http.get('/reports/financial', { params: { year } }))
}

export function getTripReport() {
  return unwrap<TripReport[]>(http.get('/reports/trips'))
}

export function getCarReport() {
  return unwrap<CarReport[]>(http.get('/reports/cars'))
}

export function getInsuranceReport() {
  return unwrap<InsuranceReport>(http.get('/reports/insurances'))
}
