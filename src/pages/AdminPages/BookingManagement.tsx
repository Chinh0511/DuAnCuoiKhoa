import AdminListPage from '../../components/admin/AdminListPage'
import type { Column } from '../../components/admin/DataTable'
import BookingDetail from '../../components/admin/BookingDetail'
import BookingForm from '../../components/admin/forms/BookingForm'
import { useAdminList } from '../../hooks/useAdminList'
import { deleteBooking, getBookingsPaged } from '../../services/bookingService'
import type { Booking } from '../../types/models'
import { formatDate } from '../../utils/format'

const columns: Column<Booking>[] = [
  { key: 'id', title: 'ID', render: (booking) => booking.id },
  { key: 'room', title: 'Mã phòng', render: (booking) => booking.maPhong },
  { key: 'user', title: 'Mã người dùng', render: (booking) => booking.maNguoiDung },
  { key: 'from', title: 'Ngày đến', render: (booking) => formatDate(booking.ngayDen) },
  { key: 'to', title: 'Ngày đi', render: (booking) => formatDate(booking.ngayDi) },
  { key: 'guests', title: 'Số khách', render: (booking) => booking.soLuongKhach },
]

const BookingManagement = () => {
  const list = useAdminList(getBookingsPaged, deleteBooking)

  return (
    <AdminListPage
      title="Quản lý đặt phòng"
      addLabel="Thêm đặt phòng"
      searchPlaceholder="Nhập mã phòng hoặc mã người dùng"
      formTitle={(booking) => (booking ? 'SỬA ĐẶT PHÒNG' : 'THÊM ĐẶT PHÒNG')}
      viewTitle="Thông tin đặt phòng"
      getItemLabel={(booking) => `đặt phòng ${booking.id}`}
      list={list}
      columns={columns}
      deleteMessage={`Bạn có chắc muốn xóa đặt phòng #${list.deleting?.id ?? ''}?`}
      renderForm={(booking) => <BookingForm item={booking} onSaved={list.handleSaved} onCancel={list.closeForm} />}
      renderView={(booking) => <BookingDetail booking={booking} />}
    />
  )
}

export default BookingManagement
