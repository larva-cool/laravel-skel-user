import type { PaginationParams, PaginationResult } from '@/types/api'
import http from './http'

export interface LoginHistoryItem {
  id: number
  ip: string
  user_agent: string
  address: string
  browser: string
  login_at: string
}

export function getLoginHistory(params?: Partial<PaginationParams>) {
  return http.get<unknown, PaginationResult<LoginHistoryItem>>('/api/v1/user/login-histories', { params })
}
