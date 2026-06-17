import http from './http'
import type { ApiResponse } from '@/types/api'
import type { UserProfile } from '@/types/user'

export function getProfile() {
  return http.get<unknown, ApiResponse<UserProfile>>('/api/v1/user')
}

export function updateProfile(payload: Partial<UserProfile>) {
  return http.post<unknown, ApiResponse<UserProfile>>('/api/v1/user/profile', payload)
}

export function updateUsername(payload: { username: string }) {
  return http.post<unknown, ApiResponse<UserProfile>>('/api/v1/user/username', payload)
}

export function updateEmail(payload: { email: string }) {
  return http.post<unknown, ApiResponse<{ message: string }>>('/api/v1/user/email', payload)
}

export function updatePhone(payload: { phone: string }) {
  return http.post<unknown, ApiResponse<{ message: string }>>('/api/v1/user/phone', payload)
}

export function updateAvatar(payload: { avatar: string }) {
  return http.post<unknown, ApiResponse<UserProfile>>('/api/v1/user/avatar', payload)
}
