import { http, unwrap } from './http'
import type { LoginInput } from './schemas'
import type { AuthUser } from '../types/domain'

interface LoginResponse {
  user: AuthUser
  accessToken: string
  refreshToken: string
}

export function login(payload: LoginInput) {
  return unwrap<LoginResponse>(http.post('/auth/login', payload))
}

export function getMe() {
  return unwrap<AuthUser>(http.get('/auth/me'))
}

export function logout(refreshToken: string) {
  return unwrap(http.post('/auth/logout', { refreshToken }))
}

export type { LoginResponse }
