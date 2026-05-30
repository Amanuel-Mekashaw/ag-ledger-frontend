import type { ApiRouteDefinition } from '../types/api'

export const routeOverview: Record<string, ApiRouteDefinition[]> = {
  auth: [
    { method: 'POST', path: '/auth/register', description: 'Register a new user', auth: 'public', requestBody: 'CreateUserInput' },
    { method: 'POST', path: '/auth/login', description: 'Login and obtain tokens', auth: 'public', requestBody: 'email, password' },
    { method: 'POST', path: '/auth/refresh', description: 'Refresh access token', auth: 'public', requestBody: 'refreshToken' },
    { method: 'GET', path: '/auth/me', description: 'Get current user profile', auth: 'bearer' },
    { method: 'POST', path: '/auth/reset-password', description: 'Reset password', auth: 'bearer', requestBody: 'newPassword' },
  ],
  users: [
    { method: 'POST', path: '/admin/users/', description: 'Create new user', auth: 'bearer', role: 'ADMIN', requestBody: 'CreateUserInput' },
    { method: 'PATCH', path: '/admin/users/:id', description: 'Update user', auth: 'bearer', role: 'ADMIN', requestBody: 'UpdateUserInput', pathParams: ['id'] },
    { method: 'DELETE', path: '/admin/users/:id', description: 'Soft-delete user', auth: 'bearer', role: 'ADMIN', pathParams: ['id'] },
    { method: 'GET', path: '/admin/users/', description: 'List all users', auth: 'bearer', role: 'ADMIN' },
    { method: 'GET', path: '/admin/users/:id', description: 'Get user details', auth: 'bearer', role: 'ADMIN', pathParams: ['id'] },
  ],
  cars: [
    { method: 'POST', path: '/cars/', description: 'Create car', auth: 'bearer', requestBody: 'CreateCarInput' },
    { method: 'GET', path: '/cars/', description: 'List cars', auth: 'bearer', queryParams: ['page', 'limit', 'search', 'status', 'includeDeleted'] },
    { method: 'GET', path: '/cars/:id', description: 'Get car details', auth: 'bearer', pathParams: ['id'] },
    { method: 'PATCH', path: '/cars/:id', description: 'Update car', auth: 'bearer', requestBody: 'UpdateCarInput', pathParams: ['id'] },
    { method: 'DELETE', path: '/cars/:id', description: 'Soft-delete car', auth: 'bearer', pathParams: ['id'] },
    { method: 'POST', path: '/cars/:id/restore', description: 'Restore car', auth: 'bearer', pathParams: ['id'] },
  ],
  insurances: [
    { method: 'GET', path: '/insurances/', description: 'List insurances', auth: 'bearer', queryParams: ['page', 'limit', 'carId', 'status', 'includeDeleted'] },
  ],
  trips: [
    { method: 'POST', path: '/trips/', description: 'Create trip', auth: 'bearer', requestBody: 'CreateTripInput' },
    { method: 'GET', path: '/trips/', description: 'List trips', auth: 'bearer', queryParams: ['page', 'limit', 'carId', 'status', 'search', 'includeDeleted'] },
    { method: 'GET', path: '/trips/:id', description: 'Get trip', auth: 'bearer', pathParams: ['id'] },
    { method: 'PATCH', path: '/trips/:id', description: 'Update trip', auth: 'bearer', requestBody: 'UpdateTripInput', pathParams: ['id'] },
    { method: 'DELETE', path: '/trips/:id', description: 'Soft-delete trip', auth: 'bearer', pathParams: ['id'] },
  ],
  containers: [
    { method: 'GET', path: '/containers/', description: 'List containers', auth: 'bearer', queryParams: ['page', 'limit', 'tripId', 'includeDeleted'] },
  ],
  incomes: [
    { method: 'GET', path: '/incomes/', description: 'List incomes', auth: 'bearer', queryParams: ['page', 'limit', 'tripId', 'category', 'includeDeleted'] },
    { method: 'GET', path: '/incomes/byrange', description: 'Get incomes by date range', auth: 'bearer', queryParams: ['from', 'to'] },
  ],
  expenses: [
    { method: 'GET', path: '/expenses/', description: 'List expenses', auth: 'bearer', queryParams: ['page', 'limit', 'tripId', 'carId', 'category', 'includeDeleted'] },
    { method: 'GET', path: '/expenses/byrange', description: 'Get expenses by date range', auth: 'bearer', queryParams: ['from', 'to'] },
  ],
  reports: [
    { method: 'GET', path: '/reports/dashboard', description: 'Dashboard summary', auth: 'bearer' },
    { method: 'GET', path: '/reports/financial', description: 'Financial report', auth: 'bearer', queryParams: ['period', 'year', 'month'] },
    { method: 'GET', path: '/reports/trip/:id', description: 'Trip financial report', auth: 'bearer', pathParams: ['id'] },
    { method: 'GET', path: '/reports/car/:id', description: 'Car analytics', auth: 'bearer', pathParams: ['id'] },
    { method: 'GET', path: '/reports/insurance', description: 'Insurance status report', auth: 'bearer', queryParams: ['status'] },
  ],
}
