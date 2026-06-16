import http from './http'
import type { ApiResponse, PageQuery, PageResult } from '@/types/api'

export interface InviteInfo {
  code: string
  link: string
  totalInvites: number
  totalRewards: number
}

export interface InviteRecordItem {
  id: number
  nickname: string
  joinedAt: string
  rewardPoints: number
  status: 'pending' | 'settled'
}

export function getInviteInfo() {
  return http.get<unknown, ApiResponse<InviteInfo>>('/user/invites/info')
}

export function getInviteRecords(params?: PageQuery) {
  return http.get<unknown, ApiResponse<PageResult<InviteRecordItem>>>('/user/invites', { params })
}
