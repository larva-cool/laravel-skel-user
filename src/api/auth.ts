import http from './http'
import type { ApiResponse } from '@/types/api'
import type { LoginPayload, LoginResult, UserProfile } from '@/types/user'

export type LoginResponse = ApiResponse<LoginResult> | LoginResult

export function login(payload: LoginPayload) {
  return http.post<unknown, LoginResponse>('/v1/user/login', payload)
}

export function logout() {
  return http.post<unknown, ApiResponse<null>>('/v1/user/logout')
}

export function getCurrentUser() {
  return http.get<unknown, ApiResponse<UserProfile>>('/v1/user')
}
