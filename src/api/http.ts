import axios, { type AxiosError, type InternalAxiosRequestConfig } from 'axios'
import { ElMessage } from 'element-plus'
import router from '@/router'

const timeout = Number(import.meta.env.VITE_API_TIMEOUT || 15000)

const http = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL,
  timeout,
})

http.interceptors.request.use((config: InternalAxiosRequestConfig) => {
  const token = localStorage.getItem('member_token')
  const tokenType = localStorage.getItem('member_token_type') || 'Bearer'
  if (token) {
    config.headers.Authorization = `${tokenType} ${token}`
  }
  return config
})

http.interceptors.response.use(
  (response) => response.data,
  (error: AxiosError<{ message?: string }>) => {
    if (error.response?.status === 401) {
      localStorage.removeItem('member_token')
      router.replace('/login')
    }
    ElMessage.error(error.response?.data?.message || error.message || '请求失败')
    return Promise.reject(error)
  },
)

export default http
