import type { ApiResponse, PaginationParams, PaginationResult } from '@/types/api'
import http from './http'

export interface TokenItem {
  id: number
  name: string
  device: string
  platform: string
  browser: string
  ip: string
  last_used_at: string
  created_at: string
  is_current: boolean
}

export function getTokens(params?: Partial<PaginationParams>) {
  return http.get<unknown, PaginationResult<TokenItem>>('/api/v1/auth/tokens', { params })
}

export function revokeToken(id: number) {
  return http.delete<unknown, ApiResponse<null>>(`/api/v1/auth/tokens/${id}`)
}
