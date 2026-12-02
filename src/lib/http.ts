import axios, { type InternalAxiosRequestConfig } from 'axios'
import { env } from '@/config/env'

export interface ApiError {
  status: number
  message: string
  code?: string
  details?: unknown
}

function getAccessToken(): string | null {
  if (typeof window === 'undefined') {
    return null
  }
  return window.localStorage.getItem('access_token')
}

function normalizeHttpError(error: unknown): ApiError {
  if (axios.isAxiosError(error)) {
    const status = error.response?.status ?? 0
    const responseData = error.response?.data as
      | { message?: string; code?: string }
      | undefined

    return {
      status,
      message:
        responseData?.message ??
        error.message ??
        'An unexpected network error occurred.',
      code: responseData?.code ?? error.code,
      details: error.response?.data,
    }
  }

  if (error instanceof Error) {
    return {
      status: 0,
      message: error.message,
    }
  }

  return {
    status: 0,
    message: 'An unknown error occurred.',
    details: error,
  }
}

export const http = axios.create({
  baseURL: env.VITE_API_BASE_URL,
  timeout: 15000,
  headers: {
    'Content-Type': 'application/json',
  },
})

http.interceptors.request.use(
  (config: InternalAxiosRequestConfig) => {
    const token = getAccessToken()
    if (token) {
      config.headers.Authorization = `Bearer ${token}`
    }
    return config
  },
  (error: unknown) => Promise.reject(normalizeHttpError(error)),
)

http.interceptors.response.use(
  (response) => response.data,
  (error: unknown) => Promise.reject(normalizeHttpError(error)),
)
