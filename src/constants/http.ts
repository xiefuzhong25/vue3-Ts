export const HTTP_STATUS_MESSAGE: Record<number, string> = {
  400: '请求参数错误',
  401: '登录状态已失效',
  403: '无访问权限',
  404: '请求资源不存在',
  500: '服务异常，请稍后再试',
  502: '网关错误',
  503: '服务不可用',
  504: '请求超时',
}

export const SUCCESS_CODE = 0
export const TOKEN_EXPIRED_CODE = 401
