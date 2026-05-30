import axios from 'axios'
import { env } from '../config/env'
import { clearTokens, getAccessToken, getRefreshToken, setTokens } from '../lib/storage'

export interface ApiEnvelope<T> {
  success: boolean
  message: string
  data: T
}

export const http = axios.create({
  baseURL: env.apiBaseUrl,
  headers: {
    'Content-Type': 'application/json',
  },
})

http.interceptors.request.use((config) => {
  const token = getAccessToken()
  if (token) {
    config.headers.Authorization = `Bearer ${token}`
  }
  return config
})

let refreshPromise: Promise<string | null> | null = null

http.interceptors.response.use(
  (response) => response,
  async (error) => {
    const originalRequest = error.config
    if (error.response?.status !== 401 || originalRequest?._retry) {
      return Promise.reject(error)
    }

    if (!refreshPromise) {
      const refreshToken = getRefreshToken()
      if (!refreshToken) {
        clearTokens()
        return Promise.reject(error)
      }

      refreshPromise = axios
        .post<ApiEnvelope<{ accessToken: string; refreshToken: string }>>(
          `${env.apiBaseUrl}/auth/refresh`,
          { refreshToken },
        )
        .then((response) => {
          const tokens = response.data.data
          setTokens(tokens.accessToken, tokens.refreshToken)
          return tokens.accessToken
        })
        .catch((refreshError) => {
          clearTokens()
          throw refreshError
        })
        .finally(() => {
          refreshPromise = null
        })
    }

    const accessToken = await refreshPromise
    if (!accessToken) {
      return Promise.reject(error)
    }

    originalRequest._retry = true
    originalRequest.headers.Authorization = `Bearer ${accessToken}`
    return http(originalRequest)
  },
)

export async function unwrap<T>(request: Promise<{ data: ApiEnvelope<T> }>) {
  const response = await request
  return response.data.data
}
