import type { SmsCaptchaPayload, SmsCaptchaResult } from '@/types/user'
import http from './http'

export interface ChangePasswordPayload {
  old_password: string
  password: string
}

export interface ChangePhonePayload {
  phone: string
  verify_code: string
}

export interface ChangeEmailPayload {
  email: string
  verify_code: string
}

export interface MailCaptchaPayload {
  email: string
}

export interface MailCaptchaResult {
  hash: string
  wait_time: number
  email: string
  verify_code?: string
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

export function changeEmail(payload: ChangeEmailPayload) {
  return http.post<unknown, SecurityActionResult>('/api/v1/user/email', payload)
}

export function sendSecuritySmsCaptcha(payload: SmsCaptchaPayload) {
  return http.post<unknown, SmsCaptchaResult>('/api/v1/common/sms-captcha', payload)
}

export function sendSecurityMailCaptcha(payload: MailCaptchaPayload) {
  return http.post<unknown, MailCaptchaResult>('/api/v1/common/mail-captcha', payload)
}
