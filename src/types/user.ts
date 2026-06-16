export interface UserGender {
  value: number
  label: string
}

export interface UserProfile {
  id: number
  username: string
  email: string
  phone: string
  name: string
  avatar: string
  gender: UserGender
  birthday: string
  website: string
  intro: string
  bio: string
  invite_code: string
  vip_expires_at: string
  register_time: string
}

export interface LoginPayload {
  account: string
  password: string
  device: string
}

export interface PhoneLoginPayload {
  phone: string
  verify_code: number
  device: string
}

export interface SmsCaptchaPayload {
  phone: string
  scene: 'login'
}

export interface SmsCaptchaResult {
  hash: string
  wait_time: number
  phone: string
  scene: string
  verify_code?: string
}

export interface LoginToken {
  token_id: number
  token_type: string
  access_token: string
  expires_in: number
  user: UserProfile
}
