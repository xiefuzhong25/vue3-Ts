import { computed, ref } from 'vue'
import { defineStore } from 'pinia'

import type { LoginPayload } from '@/types/api'
import { clearToken, getToken, setToken } from '@/utils/auth'

const validateLoginPayload = (payload: LoginPayload) => {
  const account = payload.account.trim()
  const password = payload.password

  if (!account) {
    return '请输入账号'
  }

  if (account.length < 3) {
    return '账号至少 3 位'
  }

  if (!password) {
    return '请输入密码'
  }

  if (password.length < 6) {
    return '密码至少 6 位'
  }

  return ''
}

export const useAuthStore = defineStore('auth', () => {
  const token = ref(getToken())
  const loading = ref(false)

  const isAuthed = computed(() => Boolean(token.value))

  const login = async (payload: LoginPayload) => {
    const error = validateLoginPayload(payload)
    if (error) {
      return Promise.reject(new Error(error))
    }

    if (loading.value) {
      return Promise.resolve()
    }

    loading.value = true
    try {
      // Temporary mock login: later replace with `await loginApi(payload)`.
      const tempToken =
        typeof crypto !== 'undefined' && 'randomUUID' in crypto ? crypto.randomUUID() : String(Date.now())
      setToken(tempToken)
      token.value = tempToken
    } finally {
      loading.value = false
    }
  }

  const logout = () => {
    clearToken()
    token.value = ''
  }

  return {
    token,
    loading,
    isAuthed,
    login,
    logout,
  }
})

