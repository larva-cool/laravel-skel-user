import { getCurrentUser, login as loginApi, logout as logoutApi, phoneLogin as phoneLoginApi } from '@/api/auth'
import type { LoginPayload, PhoneLoginPayload, UserProfile } from '@/types/user'
import { defineStore } from 'pinia'
import { computed, ref } from 'vue'

const TOKEN_KEY = 'member_token'
const TOKEN_TYPE_KEY = 'member_token_type'

export const useAuthStore = defineStore('auth', () => {
  const token = ref(localStorage.getItem(TOKEN_KEY) || '')
  const tokenType = ref(localStorage.getItem(TOKEN_TYPE_KEY) || 'Bearer')
  const user = ref<UserProfile | null>(null)
  const isAuthenticated = computed(() => Boolean(token.value))

  function setToken(value: string, type = 'Bearer') {
    token.value = value
    tokenType.value = type
    localStorage.setItem(TOKEN_KEY, value)
    localStorage.setItem(TOKEN_TYPE_KEY, type)
  }

  function setUser(value: UserProfile | null) {
    user.value = value
  }

  async function login(payload: LoginPayload) {
    const response = await loginApi(payload)
    setToken(response.access_token, response.token_type)
    setUser(response.user)
  }

  async function phoneLogin(payload: PhoneLoginPayload) {
    const response = await phoneLoginApi(payload)
    setToken(response.access_token, response.token_type)
    setUser(response.user)
  }

  async function fetchCurrentUser() {
    const response = await getCurrentUser()
    if (response.data) {
      setUser(response.data)
    }
  }

  async function logout() {
    if (token.value) {
      await logoutApi().catch(() => undefined)
    }
    token.value = ''
    tokenType.value = 'Bearer'
    user.value = null
    localStorage.removeItem(TOKEN_KEY)
    localStorage.removeItem(TOKEN_TYPE_KEY)
  }

  return {
    token,
    tokenType,
    user,
    isAuthenticated,
    setToken,
    setUser,
    login,
    phoneLogin,
    fetchCurrentUser,
    logout,
  }
})
