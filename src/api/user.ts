import http from './http'
import type { ApiResponse } from '@/types/api'
import type { UserProfile } from '@/types/user'

export function getProfile() {
  return http.get<unknown, ApiResponse<UserProfile>>('/user/profile')
}

export function updateProfile(payload: Partial<UserProfile>) {
  return http.put<unknown, ApiResponse<UserProfile>>('/user/profile', payload)
}
