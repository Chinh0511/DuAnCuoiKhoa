import { useState } from 'react'
import { toast } from 'sonner'
import { getBookings } from '../../services/bookingService'
import { isBookingOverlap } from '../../utils/booking'
import { getErrorMessage } from '../../utils/format'
import type { SearchQuery } from '../../utils/searchQuery'

const NO_ROOMS: ReadonlySet<number> = new Set()

interface BusyResult {
  checkIn: string
  checkOut: string
  ids: ReadonlySet<number>
}

// Instant book keeps only rooms with no booking overlapping the searched dates; a result for other dates is ignored.
export const useInstantBook = ({ checkIn, checkOut }: SearchQuery) => {
  const [result, setResult] = useState<BusyResult | null>(null)
  const isOn = result !== null && result.checkIn === checkIn && result.checkOut === checkOut

  const toggle = async () => {
    if (isOn) return setResult(null)
    if (!checkIn || !checkOut) return toast.info('Chọn ngày nhận/trả phòng để lọc phòng đặt ngay')
    try {
      const bookings = await getBookings()
      const ids = new Set(bookings.filter((item) => isBookingOverlap(item, checkIn, checkOut)).map((item) => item.maPhong))
      setResult({ checkIn, checkOut, ids })
    } catch (error) {
      toast.error(getErrorMessage(error))
    }
  }

  return { isOn, busyIds: isOn ? result.ids : NO_ROOMS, toggle }
}
