import type { Location, PagedResult, PageQuery } from '../types/models'
import { api, toFormData, unwrap } from './api'

export type LocationPayload = Omit<Location, 'id'> & { id?: number }

export const getLocations = () => api.get('/vi-tri').then(unwrap<Location[]>)

export const getLocationsPaged = (params: PageQuery) =>
  api.get('/vi-tri/phan-trang-tim-kiem', { params }).then(unwrap<PagedResult<Location>>)

export const getLocationById = (id: number) => api.get(`/vi-tri/${id}`).then(unwrap<Location>)

export const createLocation = (payload: LocationPayload) => api.post('/vi-tri', payload).then(unwrap<Location>)

export const updateLocation = (id: number, payload: LocationPayload) =>
  api.put(`/vi-tri/${id}`, payload).then(unwrap<Location>)

export const deleteLocation = (id: number) => api.delete(`/vi-tri/${id}`)

export const uploadLocationImage = (id: number, file: File) =>
  api.post('/vi-tri/upload-hinh-vitri', toFormData(file), { params: { maViTri: id } }).then(unwrap<Location>)
