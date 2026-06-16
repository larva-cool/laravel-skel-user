import http from './http'
import type { ApiResponse, PaginationParams, PaginationResult } from '@/types/api'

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

export function getFeedbackList(params?: Partial<PaginationParams>) {
  return http.get<unknown, PaginationResult<FeedbackItem>>('/user/feedback', { params })
}
