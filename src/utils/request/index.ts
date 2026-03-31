import type { ApiResponse } from '@/types/api'

import service, { request } from './service'
import type { RequestConfig } from './types'

export { request, service }
export type { RequestConfig }

export const get = <T = unknown>(url: string, config?: RequestConfig) =>
  request<T>({
    ...config,
    method: 'get',
    url,
  })

export const post = <T = unknown, D = unknown>(url: string, data?: D, config?: RequestConfig<D>) =>
  request<T>({
    ...config,
    method: 'post',
    url,
    data,
  })

export const put = <T = unknown, D = unknown>(url: string, data?: D, config?: RequestConfig<D>) =>
  request<T>({
    ...config,
    method: 'put',
    url,
    data,
  })

export const del = <T = unknown>(url: string, config?: RequestConfig) =>
  request<T>({
    ...config,
    method: 'delete',
    url,
  })

export { del as deleteRequest }

export type RequestResult<T> = Promise<ApiResponse<T>>
