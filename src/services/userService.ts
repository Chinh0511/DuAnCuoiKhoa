import type { PagedResult, PageQuery, User, UserPayload } from '../types/models'
import { api, toFormData, unwrap } from './api'

export const getUsersPaged = (params: PageQuery) =>
  api.get('/users/phan-trang-tim-kiem', { params }).then(unwrap<PagedResult<User>>)

export const getUserById = (id: number) => api.get(`/users/${id}`).then(unwrap<User>)

export const createUser = (payload: UserPayload) => api.post('/users', payload).then(unwrap<User>)

export const updateUser = (id: number, payload: Partial<UserPayload>) =>
  api.put(`/users/${id}`, payload).then(unwrap<User>)

export const deleteUser = (id: number) => api.delete('/users', { params: { id } })

export const uploadAvatar = (file: File) => api.post('/users/upload-avatar', toFormData(file)).then(unwrap<User>)
