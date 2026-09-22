import axios from 'axios'

const service = axios.create({
  timeout: 10000
})

service.interceptors.response.use(
  response => response,
  error => {
    console.error('网络请求错误:', error)
    return Promise.reject(error)
  }
)

export const get = async <T = unknown>(url: string, params?: unknown): Promise<T> => {
  const response = await service.get<T>(url, { params })
  return response.data
}

export const post = async <T = unknown>(url: string, data?: unknown): Promise<T> => {
  const response = await service.post<T>(url, data)
  return response.data
}

export const del = async <T = unknown>(url: string, params?: unknown): Promise<T> => {
  const response = await service.delete<T>(url, { params })
  return response.data
}

export const getErrorMessage = (error: unknown, fallback: string): string => {
  if (axios.isAxiosError(error)) {
    const message = error.response?.data?.message
    if (typeof message === 'string' && message.trim()) {
      return message
    }
  }
  return fallback
}
