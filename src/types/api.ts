export type HttpMethod = 'GET' | 'POST' | 'PATCH' | 'DELETE'

export type AuthMode = 'public' | 'bearer'

export type UserRole = 'ADMIN' | 'MANAGER' | 'DRIVER' | 'ACCOUNTANT'

export interface ApiRouteDefinition {
  method: HttpMethod
  path: string
  description: string
  auth: AuthMode
  role?: UserRole
  queryParams?: string[]
  pathParams?: string[]
  requestBody?: string
}

export interface PaginatedResponse<T> {
  data: T[]
  page: number
  limit: number
  total: number
}

export interface ApiResponse<T> {
  data: T
  message?: string
}
