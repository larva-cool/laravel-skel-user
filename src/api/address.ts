import http from './http'
import type { ApiResponse } from '@/types/api'

export interface AddressItem {
  id: number
  receiver: string
  mobile: string
  region: string
  detail: string
  isDefault: boolean
}

export function getAddresses() {
  return http.get<unknown, ApiResponse<AddressItem[]>>('/user/addresses')
}

export function createAddress(payload: Omit<AddressItem, 'id'>) {
  return http.post<unknown, ApiResponse<AddressItem>>('/user/addresses', payload)
}

export function updateAddress(id: number, payload: Partial<AddressItem>) {
  return http.put<unknown, ApiResponse<AddressItem>>(`/user/addresses/${id}`, payload)
}

export function deleteAddress(id: number) {
  return http.delete<unknown, ApiResponse<null>>(`/user/addresses/${id}`)
}
