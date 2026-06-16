export interface UserProfile {
  id?: number
  nickname?: string
  avatar?: string
  mobile?: string
  email?: string
  points?: number
  checkedInToday?: boolean
}

export interface LoginPayload {
  account: string
  password: string
}

export interface LoginResult {
  token?: string
  access_token?: string
  token_type?: string
  expires_in?: number
  user?: UserProfile
}
