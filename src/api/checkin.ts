import http from './http'
import type { ApiResponse, PaginationResult } from '@/types/api'

export interface CheckinRecord {
  id: number
  date: string
  points: number
  remark: string
}

export function checkinToday() {
  return http.post<unknown, ApiResponse<CheckinRecord>>('/user/checkin')
}

export function getCheckinRecords() {
  return http.get<unknown, PaginationResult<CheckinRecord>>('/user/checkin/records')
}
