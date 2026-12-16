import type { Booking, PagedResult, PageQuery } from '../types/models'
import { api, unwrap } from './api'

export type BookingPayload = Omit<Booking, 'id'> & { id?: number }

const CACHE_TTL = 30_000
let cache: { promise: Promise<Booking[]>; expiresAt: number } | null = null

export const getBookings = () => {
  if (!cache || cache.expiresAt < Date.now()) {
    const promise = api.get('/dat-phong').then(unwrap<Booking[]>)
    cache = { promise, expiresAt: Date.now() + CACHE_TTL }
    promise.catch(() => {
      if (cache?.promise === promise) cache = null
    })
  }
  return cache.promise
}

const clearCacheAfter = <T>(request: Promise<T>) =>
  request.finally(() => {
    cache = null
  })

export const getBookingsByUser = (userId: number) =>
  api.get(`/dat-phong/lay-theo-nguoi-dung/${userId}`).then(unwrap<Booking[]>)

export const createBooking = (payload: BookingPayload) =>
  clearCacheAfter(api.post('/dat-phong', payload).then(unwrap<Booking>))

export const updateBooking = (id: number, payload: BookingPayload) =>
  clearCacheAfter(api.put(`/dat-phong/${id}`, payload).then(unwrap<Booking>))

export const deleteBooking = (id: number) => clearCacheAfter(api.delete(`/dat-phong/${id}`))

// The API has no paged endpoint for bookings, so search (exact room/user id) and paging run on the client, newest first.
export const pageBookings = (bookings: Booking[], { pageIndex, pageSize, keyword = '' }: PageQuery): PagedResult<Booking> => {
  const matched = bookings
    .filter((booking) => !keyword || `${booking.maPhong}` === keyword || `${booking.maNguoiDung}` === keyword)
    .sort((a, b) => b.id - a.id)
  const start = (pageIndex - 1) * pageSize
  return { pageIndex, pageSize, totalRow: matched.length, keywords: keyword, data: matched.slice(start, start + pageSize) }
}

export const getBookingsPaged = (query: PageQuery) => getBookings().then((bookings) => pageBookings(bookings, query))
