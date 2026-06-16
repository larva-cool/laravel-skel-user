import http from './http'
import type { ApiResponse } from '@/types/api'
import type { LoginPayload, LoginResult, UserProfile } from '@/types/user'

export function login(payload: LoginPayload) {
  return http.post<unknown, ApiResponse<LoginResult>>('/auth/login', payload)
}

export function logout() {
  return http.post<unknown, ApiResponse<null>>('/auth/logout')
}

export function getCurrentUser() {
  return http.get<unknown, ApiResponse<UserProfile>>('/auth/me')
}
