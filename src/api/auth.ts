import type { LoginPayload, LoginResult } from '@/types/api'
import { post } from '@/utils/request'

// Backend prefix is controlled by VITE_APP_BASE_API (/api by default).
export const loginApi = (payload: LoginPayload) =>
  post<LoginResult, LoginPayload>('/auth/login', payload)

