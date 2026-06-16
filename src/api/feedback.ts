import http from './http'
import type { ApiResponse, PageQuery, PageResult } from '@/types/api'

export interface FeedbackPayload {
  category: string
  content: string
  contact?: string
}

export interface FeedbackItem extends FeedbackPayload {
  id: number
  status: 'submitted' | 'processing' | 'resolved'
  createdAt: string
}

export function submitFeedback(payload: FeedbackPayload) {
  return http.post<unknown, ApiResponse<FeedbackItem>>('/user/feedback', payload)
}

export function getFeedbackList(params?: PageQuery) {
  return http.get<unknown, ApiResponse<PageResult<FeedbackItem>>>('/user/feedback', { params })
}
