import axios, { AxiosError } from 'axios'

import { TOKEN_EXPIRED_CODE, SUCCESS_CODE, HTTP_STATUS_MESSAGE } from '@/constants/http'
import type { ApiResponse } from '@/types/api'
import { clearToken, getToken } from '@/utils/auth'

import type { RequestConfig, RequestInternalConfig } from './types'

const timeout = Number(import.meta.env.VITE_APP_REQUEST_TIMEOUT || 10000)

const service = axios.create({
  baseURL: import.meta.env.VITE_APP_BASE_API,
  timeout,
})

const showMessage = (message: string) => {
  window.console.warn(`[request] ${message}`)
}

service.interceptors.request.use(
  (config: RequestInternalConfig) => {
    const token = getToken()

    if (token) {
      config.headers.Authorization = `Bearer ${token}`
    }

    return config
  },
  (error: AxiosError) => Promise.reject(error),
)

service.interceptors.response.use(
  (response) => response,
  (error: AxiosError) => {
    const status = error.response?.status
    const message = status ? HTTP_STATUS_MESSAGE[status] ?? `请求异常: ${status}` : '网络连接失败'

    showMessage(message)
    return Promise.reject({
      code: status ?? -1,
      message,
      data: null,
    })
  },
)

export const request = async <T = unknown>(config: RequestConfig) => {
  const response = await service.request<ApiResponse<T>>(config)
  const payload = response.data

  if (payload.code === SUCCESS_CODE) {
    return payload
  }

  if (payload.code === TOKEN_EXPIRED_CODE) {
    clearToken()
  }

  showMessage(payload.message || '请求失败')
  return Promise.reject(payload)
}

export default service
