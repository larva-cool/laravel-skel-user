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
  device: string
}

export interface LoginToken {
  token_id: number
  token_type: string
  access_token: string
  expires_in: number,
  user: UserProfile,
}
