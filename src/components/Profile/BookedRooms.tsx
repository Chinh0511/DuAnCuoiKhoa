import { useCallback } from 'react'
import { Link } from 'react-router-dom'
import { useFetch } from '../../hooks/useFetch'
import { getBookingsByUser } from '../../services/bookingService'
import { getRoomById } from '../../services/roomService'
import type { Booking, Room } from '../../types/models'
import { countNights } from '../../utils/date'
import { formatDate, formatPrice } from '../../utils/format'
import EmptyState from '../EmptyState'

interface BookedStay {
  booking: Booking
  room: Room
}

const loadStays = async (userId: number) => {
  const bookings = await getBookingsByUser(userId)
  const roomIds = [...new Set(bookings.map((booking) => booking.maPhong))]
  const results = await Promise.allSettled(roomIds.map(getRoomById))
  const rooms = new Map<number, Room>()
  results.forEach((result) => result.status === 'fulfilled' && rooms.set(result.value.id, result.value))
  const stays = bookings.flatMap((booking) => {
    const room = rooms.get(booking.maPhong)
    return room ? [{ booking, room }] : []
  })
  return stays.sort((a, b) => new Date(b.booking.ngayDen).getTime() - new Date(a.booking.ngayDen).getTime())
}

const StaySkeleton = () => (
  <div className="flex animate-pulse gap-4 rounded-2xl border border-line p-3">
    <div className="h-24 w-28 shrink-0 rounded-xl bg-soft sm:w-40" />
    <div className="flex-1 space-y-3 py-1">
      <div className="h-4 w-2/3 rounded bg-soft" />
      <div className="h-3 w-1/2 rounded bg-soft" />
      <div className="h-3 w-1/3 rounded bg-soft" />
    </div>
  </div>
)

const StayItem = ({ booking, room }: BookedStay) => {
  const nights = Math.max(1, countNights(booking.ngayDen, booking.ngayDi))
  return (
    <li>
      <Link
        to={`/room/${room.id}`}
        className="flex gap-4 rounded-2xl border border-line p-3 transition-shadow hover:shadow-md focus-visible:outline-2 focus-visible:outline-primary"
      >
        {room.hinhAnh ? (
          <img src={room.hinhAnh} alt={room.tenPhong} loading="lazy" className="h-24 w-28 shrink-0 rounded-xl object-cover sm:w-40" />
        ) : (
          <div className="h-24 w-28 shrink-0 rounded-xl bg-soft sm:w-40" aria-hidden />
        )}
        <div className="min-w-0 flex-1">
          <h3 className="truncate font-semibold">{room.tenPhong}</h3>
          <p className="mt-1 text-sm text-muted">
            {formatDate(booking.ngayDen)} → {formatDate(booking.ngayDi)} · {nights} đêm
          </p>
          <p className="text-sm text-muted">{booking.soLuongKhach} khách</p>
          <p className="mt-1 font-semibold">{formatPrice(room.giaTien * nights)}</p>
        </div>
      </Link>
    </li>
  )
}

const StayList = ({ stays }: { stays: BookedStay[] }) =>
  stays.length === 0 ? (
    <div className="space-y-4 text-center">
      <EmptyState title="Bạn chưa đặt phòng nào" />
      <Link to="/" className="btn-primary inline-flex">
        Khám phá ngay
      </Link>
    </div>
  ) : (
    <ul className="space-y-4">
      {stays.map((stay) => (
        <StayItem key={stay.booking.id} {...stay} />
      ))}
    </ul>
  )

const StaySection = ({ userId }: { userId: number }) => {
  const fetchStays = useCallback(() => loadStays(userId), [userId])
  const { data, isLoading, error, reload } = useFetch(fetchStays, [])

  if (isLoading) {
    return (
      <div className="space-y-4">
        <StaySkeleton />
        <StaySkeleton />
      </div>
    )
  }
  if (error) {
    return (
      <div role="alert" className="flex flex-wrap items-center gap-3 text-primary">
        <span>{error}</span>
        <button type="button" className="btn-outline" onClick={reload}>
          Thử lại
        </button>
      </div>
    )
  }
  return <StayList stays={data} />
}

const BookedRooms = ({ userId }: { userId: number }) => (
  <section className="mt-10 border-t border-line pt-8">
    <h2 className="mb-4 text-xl font-semibold">Phòng đã thuê</h2>
    <StaySection userId={userId} />
  </section>
)

export default BookedRooms
