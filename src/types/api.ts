export interface ApiResponse<T = unknown> {
  code?: number
  message: string
  data?: T
}

export interface PaginationParams {
  page: number
  per_page: number
}

export interface PaginationLinks {
  first: string | null
  last: string | null
  prev: string | null
  next: string | null
}

export interface PaginationMetaLink {
  url: string | null
  label: string
  page: number | null
  active: boolean
}

export interface PaginationMeta {
  current_page: number
  from: number | null
  last_page: number
  links: PaginationMetaLink[]
  path: string
  per_page: number
  to: number | null
  total: number
}

export interface PaginationResult<T> {
  data: T[]
  links: PaginationLinks
  meta: PaginationMeta
}
