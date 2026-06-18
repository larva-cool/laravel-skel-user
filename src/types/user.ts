export interface UserGender {
  value: number
  label: string
}

export interface UserProfile {
  id: number
  username: string
  email: string | null
  phone: string | null
  name: string
  avatar: string
  is_vip: boolean
  is_password: boolean
  gender: UserGender
  birthday: string
  province_id: number | null
  city_id: number | null
  district_id: number | null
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
  scene: 'login' | 'register'
}

export interface EmailRegisterPayload {
  name: string
  email: string
  password: string
  password_confirmation: string
  device: string
  invite_code?: string
}

export interface PhoneRegisterPayload {
  name: string
  phone: string
  verify_code: string
  device: string
  invite_code?: string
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

export interface InviteRecord {
  id: number
  user_id: number
  invited_user_id: number
  invited_user_name: string
  reward_points: number
  status: 'pending' | 'settled' | 'cancelled'
  created_at: string
  settled_at: string | null
}

export interface InviteRecordsResponse {
  data: InviteRecord[]
  total: number
  page: number
  per_page: number
}
