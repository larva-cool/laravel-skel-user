import type { ApiResponse } from '@/types/api'
import type { EmailRegisterPayload, LoginPayload, LoginToken, PhoneLoginPayload, PhoneRegisterPayload, SmsCaptchaPayload, SmsCaptchaResult, UserProfile } from '@/types/user'
import http from './http'

export function login(payload: LoginPayload) {
  return http.post<unknown, LoginToken>('/api/v1/auth/login', payload)
}

export function phoneLogin(payload: PhoneLoginPayload) {
  return http.post<unknown, LoginToken>('/api/v1/auth/phone-login', payload)
}

export function sendSmsCaptcha(payload: SmsCaptchaPayload) {
  return http.post<unknown, SmsCaptchaResult>('/api/v1/common/sms-captcha', payload)
}

export function logout() {
  return http.delete<unknown, ApiResponse<null>>('/api/v1/auth/tokens')
}

export function getCurrentUser() {
  return http.get<unknown, ApiResponse<UserProfile>>('/api/v1/user')
}

export function emailRegister(payload: EmailRegisterPayload) {
  return http.post<unknown, LoginToken>('/api/v1/register', payload)
}

export function phoneRegister(payload: PhoneRegisterPayload) {
  return http.post<unknown, LoginToken>('/api/v1/register/phone-register', payload)
}

export function checkAccountExists(payload: { account: string }) {
  return http.post<unknown, { exists: boolean }>('/api/v1/register/exists', payload)
}
