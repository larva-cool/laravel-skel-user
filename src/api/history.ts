import http from './http'
import type { ApiResponse, PageQuery, PageResult } from '@/types/api'

export interface LoginHistoryItem {
  id: number
  loginAt: string
  ip: string
  device: string
  location: string
  risk: 'normal' | 'warning'
}

export function getLoginHistory(params?: PageQuery) {
  return http.get<unknown, ApiResponse<PageResult<LoginHistoryItem>>>('/user/login-history', { params })
}
