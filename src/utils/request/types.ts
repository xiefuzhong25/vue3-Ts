import type { AxiosRequestConfig, InternalAxiosRequestConfig } from 'axios'

export interface RequestConfig<T = unknown> extends AxiosRequestConfig<T> {
  showErrorMessage?: boolean
}

export interface RequestInternalConfig<T = unknown> extends InternalAxiosRequestConfig<T> {
  showErrorMessage?: boolean
}
