import { computed, ref } from 'vue'
import { defineStore } from 'pinia'
import { login as loginApi, logout as logoutApi } from '@/api/auth'
import type { LoginPayload, LoginResult, UserProfile } from '@/types/user'

const TOKEN_KEY = 'member_token'

function unwrapLoginResult(response: LoginResult | { data?: LoginResult }): LoginResult {
  if ('data' in response && response.data) {
    return response.data
  }

  return response as LoginResult
}

export const useAuthStore = defineStore('auth', () => {
  const token = ref(localStorage.getItem(TOKEN_KEY) || '')
  const user = ref<UserProfile | null>(null)
  const isAuthenticated = computed(() => Boolean(token.value))

  function setToken(value: string) {
    token.value = value
    localStorage.setItem(TOKEN_KEY, value)
  }

  function setUser(value: UserProfile | null) {
    user.value = value
  }

  async function login(payload: LoginPayload) {
    const response = await loginApi(payload)
    const result = unwrapLoginResult(response)
    const accessToken = result.access_token || result.token

    if (!accessToken) {
      throw new Error('登录响应缺少 token')
    }

    setToken(accessToken)
    setUser(result.user || null)
  }

  async function logout() {
    if (token.value) {
      await logoutApi().catch(() => undefined)
    }
    token.value = ''
    user.value = null
    localStorage.removeItem(TOKEN_KEY)
  }

  return {
    token,
    user,
    isAuthenticated,
    setToken,
    setUser,
    login,
    logout,
  }
})
