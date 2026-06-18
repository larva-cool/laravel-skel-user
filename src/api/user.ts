import type { ApiResponse } from '@/types/api'
import type { InviteRecordsResponse, UserProfile } from '@/types/user'
import http from './http'

export interface UpdateAvatarResponse {
  message: string
  path: string
  avatar: string
}

export function getProfile() {
  return http.get<unknown, UserProfile>('/api/v1/user')
}

export interface UpdateProfilePayload extends Omit<Partial<UserProfile>, 'gender'> {
  gender?: number | null
}

export function updateProfile(payload: UpdateProfilePayload) {
  return http.post<unknown, UserProfile>('/api/v1/user/profile', payload)
}

export function updateUsername(payload: { username: string }) {
  return http.post<unknown, ApiResponse<{ message: string }>>('/api/v1/user/username', payload)
}

export function updateEmail(payload: { email: string }) {
  return http.post<unknown, ApiResponse<{ message: string }>>('/api/v1/user/email', payload)
}

export function updatePhone(payload: { phone: string }) {
  return http.post<unknown, ApiResponse<{ message: string }>>('/api/v1/user/phone', payload)
}

export function updateAvatar(payload: { avatar: File }) {
  const formData = new FormData()
  formData.append('avatar', payload.avatar)
  return http.post<unknown, UpdateAvatarResponse>('/api/v1/user/avatar', formData, {
    headers: {
      'Content-Type': 'multipart/form-data',
    },
  })
}

export function getInviteRecords(params?: { page?: number; per_page?: number }) {
  return http.get<unknown, InviteRecordsResponse>('/api/v1/user/invites', { params })
}
