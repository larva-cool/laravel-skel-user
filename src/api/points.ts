import http from './http'
import type { ApiResponse, PaginationParams, PaginationResult } from '@/types/api'

export interface PointsOverview {
  balance: number
  income: number
  expense: number
}

export interface PointsRecordItem {
  id: number
  type: 'income' | 'expense'
  points: number
  source: string
  createdAt: string
  balance: number
}

export function getPointsOverview() {
  return http.get<unknown, ApiResponse<PointsOverview>>('/api/v1/user/points/overview')
}

export function getPointsRecords(params?: Partial<PaginationParams>) {
  return http.get<unknown, PaginationResult<PointsRecordItem>>('/api/v1/user/points', { params })
}
