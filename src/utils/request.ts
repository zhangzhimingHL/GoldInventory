import axios from 'axios'

const service = axios.create({
  timeout: 10000
})

service.interceptors.response.use(
  response => {
    return response.data
  },
  error => {
    console.error('网络请求错误:', error)
    return Promise.reject(error)
  }
)

export const get = (url: string, params?: any) => {
  return service.get(url, { params })
}

export const post = (url: string, data?: any) => {
  return service.post(url, data)
}

export const del = (url: string, params?: any) => {
  return service.delete(url, { params })
}
