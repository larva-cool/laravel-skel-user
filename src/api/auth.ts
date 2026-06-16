import http from './http'
import type { ApiResponse } from '@/types/api'
import type { LoginPayload, LoginToken, UserProfile } from '@/types/user'

export function login(payload: LoginPayload) {
  return http.post<unknown, LoginToken>('/api/v1/auth/login', payload)
}

export function logout() {
  return http.delete<unknown, ApiResponse<null>>('/api/v1/auth/tokens')
}

export function getCurrentUser() {
  return http.get<unknown, ApiResponse<UserProfile>>('/api/v1/user')
}
