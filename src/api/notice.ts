import http from './http'
import type { ApiResponse, PaginationParams, PaginationResult } from '@/types/api'

export interface NoticeItem {
  id: number
  title: string
  type: 'notice' | 'announcement'
  is_read: boolean
  created_at: string
}

export function getNotices(params?: Partial<PaginationParams> & { read?: string }) {
  return http.get<unknown, PaginationResult<NoticeItem>>('/api/v1/user/notifications', { params })
}

export function getUnreadNotices(params?: Partial<PaginationParams>) {
  return http.get<unknown, PaginationResult<NoticeItem>>('/api/v1/user/notifications/unread', { params })
}

export function markNoticeRead(id: number) {
  return http.post<unknown, ApiResponse<{ message: string }>>('/api/v1/user/notifications/mark-read', { id })
}

export function markAllNoticesRead() {
  return http.post<unknown, ApiResponse<{ message: string }>>('/api/v1/user/notifications/mark-all-read')
}

export function clearReadNotices() {
  return http.delete<unknown, void>('/api/v1/user/notifications/clear-read')
}
