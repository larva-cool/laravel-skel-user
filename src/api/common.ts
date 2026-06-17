import http from './http'

export interface AreaItem {
  id: number
  name: string
}

export function getAreas(id?: number) {
  return http.get<unknown, AreaItem[]>('/api/v1/common/area', { params: id ? { id } : undefined })
}
