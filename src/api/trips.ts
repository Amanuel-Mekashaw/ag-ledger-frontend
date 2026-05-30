import { http, unwrap } from './http'
import type { Trip } from '../types/domain'
import type { TripInput } from './schemas'

interface TripListResponse {
  data: Trip[]
  total: number
}

export function listTrips(params?: Record<string, string | number | boolean | undefined>) {
  return unwrap<TripListResponse>(http.get('/trips', { params }))
}

export function getTrip(id: string) {
  return unwrap<Trip>(http.get(`/trips/${id}`))
}

export function createTrip(payload: TripInput) {
  return unwrap<Trip>(http.post('/trips', payload))
}

export function updateTrip(id: string, payload: Partial<TripInput>) {
  return unwrap<Trip>(http.patch(`/trips/${id}`, payload))
}

export function deleteTrip(id: string) {
  return unwrap<null>(http.delete(`/trips/${id}`))
}

export function restoreTrip(id: string) {
  return unwrap<Trip>(http.post(`/trips/${id}/restore`))
}
