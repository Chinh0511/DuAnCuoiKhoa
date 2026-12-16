import type { Booking } from '../../types/models'
import { formatDate } from '../../utils/format'
import DetailList from './DetailList'

const BookingDetail = ({ booking }: { booking: Booking }) => (
  <DetailList
    rows={[
      { label: 'ID', value: booking.id },
      { label: 'Mã phòng', value: booking.maPhong },
      { label: 'Mã người dùng', value: booking.maNguoiDung },
      { label: 'Ngày đến', value: formatDate(booking.ngayDen) },
      { label: 'Ngày đi', value: formatDate(booking.ngayDi) },
      { label: 'Số khách', value: booking.soLuongKhach },
    ]}
  />
)

export default BookingDetail
