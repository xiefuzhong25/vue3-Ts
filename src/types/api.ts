export interface ApiResponse<T> {
  code: number
  message: string
  data: T
}

export interface ApiListResponse<T> {
  code: number
  message: string
  data: {
    list: T[]
    total: number
  }
}

export interface DemoUser {
  id: string
  nickname: string
  mobile: string
}

export interface LoginPayload {
  account: string
  password: string
}

export interface LoginResult {
  token: string
}
