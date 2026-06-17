import type { PaginationParams, PaginationResult } from '@/types/api'
import http from './http'

export interface AddressItem {
  id: number
  name: string
  country: string
  province: string
  city: string
  district: string
  address: string
  zipcode: string | null
  phone: string | number
  is_default: boolean
  created_at: string
  updated_at: string
  full_address: string
  phone_display: string
}

export interface AddressPayload {
  name: string
  phone: string
  province: string
  city: string
  district: string
  address: string
  is_default: boolean
}

export function getAddresses(params?: Partial<PaginationParams>) {
  return http.get<unknown, PaginationResult<AddressItem>>('/api/v1/user/address', { params })
}

export function createAddress(payload: AddressPayload) {
  return http.post<unknown, AddressItem>('/api/v1/user/address', payload)
}

export function getAddress(id: number) {
  return http.get<unknown, AddressItem>(`/api/v1/user/address/${id}`)
}

export function updateAddress(id: number, payload: AddressPayload) {
  return http.put<unknown, AddressItem>(`/api/v1/user/address/${id}`, payload)
}

export function deleteAddress(id: number) {
  return http.delete<unknown, void>(`/api/v1/user/address/${id}`)
}

export function setDefaultAddress(id: number) {
  return http.put<unknown, AddressItem>(`/api/v1/user/address/${id}/default`)
}
