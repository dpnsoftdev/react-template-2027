import axios, {
  AxiosHeaders,
  type InternalAxiosRequestConfig,
} from 'axios'
import { env } from '@/config/env'
import { mockRefreshToken, useAuthStore } from '@/features/auth'
import { queryClient } from '@/lib/queryClient'

export interface ApiError {
  status: number
  message: string
  code?: string
  details?: unknown
}

interface RetryableAxiosRequestConfig extends InternalAxiosRequestConfig {
  _retry?: boolean
}

interface FailedQueueItem {
  resolve: (token: string) => void
  reject: (error: unknown) => void
}

type UnauthorizedHandler = () => void

let isRefreshing = false
let failedQueue: FailedQueueItem[] = []
let unauthorizedHandler: UnauthorizedHandler | null = null

export function setUnauthorizedHandler(handler: UnauthorizedHandler | null): void {
  unauthorizedHandler = handler
}

function redirectToLogin(): void {
  if (unauthorizedHandler) {
    unauthorizedHandler()
    return
  }

  if (typeof window !== 'undefined' && window.location.pathname !== '/login') {
    window.location.assign('/login')
  }
}

function processQueue(error: unknown, token: string | null = null): void {
  failedQueue.forEach((item) => {
    if (error) {
      item.reject(error)
    } else if (token) {
      item.resolve(token)
    }
  })
  failedQueue = []
}

function setAuthorizationHeader(
  config: InternalAxiosRequestConfig,
  token: string,
): void {
  config.headers = AxiosHeaders.from(config.headers)
  config.headers.set('Authorization', `Bearer ${token}`)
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
    const token = useAuthStore.getState().tokens?.accessToken
    if (token) {
      setAuthorizationHeader(config, token)
    }
    return config
  },
  (error: unknown) => Promise.reject(normalizeHttpError(error)),
)

http.interceptors.response.use(
  (response) => response.data,
  async (error: unknown) => {
    if (!axios.isAxiosError(error)) {
      return Promise.reject(normalizeHttpError(error))
    }

    const originalRequest = error.config as
      | RetryableAxiosRequestConfig
      | undefined
    const status = error.response?.status

    if (status === 401 && originalRequest && !originalRequest._retry) {
      if (isRefreshing) {
        return new Promise<string>((resolve, reject) => {
          failedQueue.push({ resolve, reject })
        })
          .then((newToken) => {
            setAuthorizationHeader(originalRequest, newToken)
            return http(originalRequest)
          })
          .catch((queueError: unknown) =>
            Promise.reject(normalizeHttpError(queueError)),
          )
      }

      originalRequest._retry = true
      isRefreshing = true

      try {
        const refreshToken = useAuthStore.getState().tokens?.refreshToken
        if (!refreshToken) {
          throw new Error('No refresh token available.')
        }

        const newTokens = await mockRefreshToken(refreshToken)
        useAuthStore.getState().setTokens(newTokens)
        processQueue(null, newTokens.accessToken)
        setAuthorizationHeader(originalRequest, newTokens.accessToken)
        return http(originalRequest)
      } catch (refreshError: unknown) {
        processQueue(refreshError, null)
        useAuthStore.getState().logout()
        queryClient.clear()
        redirectToLogin()
        return Promise.reject(normalizeHttpError(refreshError))
      } finally {
        isRefreshing = false
      }
    }

    return Promise.reject(normalizeHttpError(error))
  },
)
