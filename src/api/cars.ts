import { http, unwrap } from './http'
import type { Car } from '../types/domain'
import type { CarInput } from './schemas'

interface CarListResponse {
  data: Car[]
  meta: {
    total: number
    page: number
    limit: number
    totalPages: number
  }
}

export function listCars(params?: Record<string, string | number | boolean | undefined>) {
  return unwrap<CarListResponse>(http.get('/cars', { params }))
}

export function createCar(payload: CarInput) {
  return unwrap<Car>(http.post('/cars', payload))
}

export function updateCar(id: string, payload: Partial<CarInput>) {
  return unwrap<Car>(http.patch(`/cars/${id}`, payload))
}

export function deleteCar(id: string) {
  return unwrap<null>(http.delete(`/cars/${id}`))
}

export function restoreCar(id: string) {
  return unwrap<Car>(http.post(`/cars/${id}/restore`))
}
