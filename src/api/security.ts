import http from './http'
import type { SmsCaptchaPayload, SmsCaptchaResult } from '@/types/user'

export interface ChangePasswordPayload {
  old_password: string
  password: string
}

export interface ChangePhonePayload {
  phone: string
  verify_code: string
}

export interface SecurityActionResult {
  message: string
}

export function changePassword(payload: ChangePasswordPayload) {
  return http.post<unknown, SecurityActionResult>('/api/v1/user/password', payload)
}

export function changePhone(payload: ChangePhonePayload) {
  return http.post<unknown, SecurityActionResult>('/api/v1/user/phone', payload)
}

export function sendSecuritySmsCaptcha(payload: SmsCaptchaPayload) {
  return http.post<unknown, SmsCaptchaResult>('/api/v1/common/sms-captcha', payload)
}
