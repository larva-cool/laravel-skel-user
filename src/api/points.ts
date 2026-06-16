import http from './http'
import type { ApiResponse, PageQuery, PageResult } from '@/types/api'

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
  return http.get<unknown, ApiResponse<PointsOverview>>('/user/points/overview')
}

export function getPointsRecords(params?: PageQuery) {
  return http.get<unknown, ApiResponse<PageResult<PointsRecordItem>>>('/user/points', { params })
}
