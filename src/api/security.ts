import http from './http'
import type { ApiResponse } from '@/types/api'

export interface ChangePasswordPayload {
  oldPassword: string
  newPassword: string
}

export function changePassword(payload: ChangePasswordPayload) {
  return http.post<unknown, ApiResponse<null>>('/user/security/password', payload)
}
