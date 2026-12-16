import axios from 'axios'
import type { ApiResponse } from '../types/models'
import { getToken } from '../utils/storage'

if (!import.meta.env.VITE_API_URL) throw new Error('Missing VITE_API_URL in .env')

export const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL,
  timeout: 20000,
})

api.interceptors.request.use((config) => {
  config.headers.tokenCybersoft = import.meta.env.VITE_TOKEN_CYBERSOFT
  const token = getToken()
  if (token) config.headers.token = token
  return config
})

let unauthorizedHandler = () => {}

export const onUnauthorized = (handler: () => void) => {
  unauthorizedHandler = handler
}

api.interceptors.response.use(undefined, (error) => {
  if (error.response?.status === 401 && getToken()) unauthorizedHandler()
  return Promise.reject(error)
})

export const unwrap = <T>(response: { data: ApiResponse<T> }) => response.data.content

export const toFormData = (file: File) => {
  const formData = new FormData()
  formData.append('formFile', file)
  return formData
}
