import http from './http'
import type { ApiResponse } from '@/types/api'
import type { LoginPayload, LoginToken, PhoneLoginPayload, SmsCaptchaPayload, SmsCaptchaResult, UserProfile } from '@/types/user'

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
