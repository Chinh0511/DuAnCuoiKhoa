import type { Booking, Comment } from '../types/models'
import { countNights, isRangeOverlap, toApiDate, toDateOnly } from './date'
import { formatDate } from './format'
import { DATE_ERRORS } from './searchQuery'

const SERVICE_FEE_RATE = 0.1

export const STAR_VALUES = [1, 2, 3, 4, 5]

export interface BookingDraft {
  checkIn: string
  checkOut: string
  guests: number
}

interface BookingLimits {
  maxGuests: number
  today: string
}

export const calculatePrice = (pricePerNight: number, nights: number) => {
  const subtotal = pricePerNight * nights
  const serviceFee = Math.round(subtotal * SERVICE_FEE_RATE)
  return { subtotal, serviceFee, total: subtotal + serviceFee }
}

export const isBookingOverlap = (booking: Booking, checkIn: string, checkOut: string) =>
  isRangeOverlap(checkIn, checkOut, toDateOnly(booking.ngayDen), toDateOnly(booking.ngayDi))

export const findConflict = (bookings: Booking[], checkIn: string, checkOut: string) =>
  bookings.find((booking) => isBookingOverlap(booking, checkIn, checkOut))

// yyyy-mm-dd strings order chronologically with plain string comparison.
export const getUpcomingBookings = (bookings: Booking[], today: string) =>
  bookings
    .filter((booking) => toDateOnly(booking.ngayDi) > today)
    .sort((a, b) => toDateOnly(a.ngayDen).localeCompare(toDateOnly(b.ngayDen)))

export const validateBooking = ({ checkIn, checkOut, guests }: BookingDraft, { maxGuests, today }: BookingLimits) => {
  if (!checkIn || !checkOut) return 'Vui lòng chọn ngày nhận phòng và trả phòng'
  if (checkIn < today) return DATE_ERRORS.pastCheckIn
  if (!(countNights(checkIn, checkOut) >= 1)) return DATE_ERRORS.checkOutBeforeCheckIn
  if (!Number.isInteger(guests) || guests < 1 || guests > maxGuests) return `Số khách phải từ 1 đến ${maxGuests}`
  return ''
}

export const buildBookingPayload = (draft: BookingDraft, roomId: number, userId: number) => ({
  maPhong: roomId,
  ngayDen: toApiDate(draft.checkIn),
  ngayDi: toApiDate(draft.checkOut),
  soLuongKhach: draft.guests,
  maNguoiDung: userId,
})

export const getAverageRating = (comments: Comment[]) =>
  comments.length ? comments.reduce((sum, comment) => sum + comment.saoBinhLuan, 0) / comments.length : 0

export const formatApiDate = (value: string) => formatDate(toDateOnly(value) || value)

export const formatRating = (rating: number) => rating.toFixed(2).replace('.', ',')

export const sortNewestFirst = (comments: Comment[]) =>
  [...comments].sort((a, b) => toDateOnly(b.ngayBinhLuan).localeCompare(toDateOnly(a.ngayBinhLuan)))
