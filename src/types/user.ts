export interface UserProfile {
  id: number
  nickname: string
  avatar?: string
  mobile?: string
  email?: string
  points: number
  checkedInToday: boolean
}

export interface LoginPayload {
  account: string
  password: string
}

export interface LoginResult {
  token: string
  user: UserProfile
}
