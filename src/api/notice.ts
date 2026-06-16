import http from './http'
import type { ApiResponse, PageQuery, PageResult } from '@/types/api'

export interface NoticeItem {
  id: number
  title: string
  type: 'notice' | 'announcement'
  isRead: boolean
  createdAt: string
}

export function getNotices(params?: PageQuery) {
  return http.get<unknown, ApiResponse<PageResult<NoticeItem>>>('/user/notices', { params })
}

export function getNoticeDetail(id: number) {
  return http.get<unknown, ApiResponse<NoticeItem & { content: string }>>(`/user/notices/${id}`)
}

export function markNoticeRead(id: number) {
  return http.post<unknown, ApiResponse<null>>(`/user/notices/${id}/read`)
}
