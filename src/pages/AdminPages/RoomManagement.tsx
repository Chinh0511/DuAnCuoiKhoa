import { useEffect, useMemo } from 'react'
import { toast } from 'sonner'
import AdminListPage from '../../components/admin/AdminListPage'
import type { Column } from '../../components/admin/DataTable'
import RoomForm from '../../components/admin/forms/RoomForm'
import RoomDetail from '../../components/admin/RoomDetail'
import Thumb from '../../components/admin/Thumb'
import { useAdminList } from '../../hooks/useAdminList'
import { useLocations } from '../../hooks/useLocations'
import { deleteRoom, getRoomsPaged } from '../../services/roomService'
import type { Room } from '../../types/models'
import { formatPrice } from '../../utils/format'

const RoomManagement = () => {
  const list = useAdminList(getRoomsPaged, deleteRoom)
  const { data: locations, isLoading: isLoadingLocations, error: locationError } = useLocations()

  useEffect(() => {
    if (locationError) toast.error(locationError)
  }, [locationError])

  const locationNames = useMemo(() => new Map(locations.map((location) => [location.id, location.tenViTri])), [locations])

  const columns = useMemo<Column<Room>[]>(
    () => [
      { key: 'id', title: 'ID', render: (room) => room.id },
      { key: 'image', title: 'Hình ảnh', render: (room) => <Thumb src={room.hinhAnh} alt={room.tenPhong} /> },
      { key: 'name', title: 'Tên phòng', render: (room) => <span className="font-medium">{room.tenPhong}</span> },
      { key: 'location', title: 'Vị trí', render: (room) => locationNames.get(room.maViTri) ?? `#${room.maViTri}` },
      { key: 'guests', title: 'Khách tối đa', render: (room) => room.khach },
      { key: 'price', title: 'Giá', render: (room) => formatPrice(room.giaTien) },
    ],
    [locationNames],
  )

  return (
    <AdminListPage
      title="Quản lý thông tin phòng"
      addLabel="Thêm phòng"
      searchPlaceholder="Nhập vào tên phòng"
      formTitle={(room) => (room ? 'SỬA PHÒNG' : 'THÊM PHÒNG')}
      viewTitle="Thông tin phòng"
      formSize="lg"
      getItemLabel={(room) => room.tenPhong}
      list={list}
      columns={columns}
      deleteMessage={`Bạn có chắc muốn xóa phòng "${list.deleting?.tenPhong ?? ''}"?`}
      renderForm={(room) => <RoomForm item={room} locations={locations} isLoadingLocations={isLoadingLocations} onSaved={list.handleSaved} onCancel={list.closeForm} />}
      renderView={(room) => <RoomDetail room={room} locationName={locationNames.get(room.maViTri) ?? `#${room.maViTri}`} />}
    />
  )
}

export default RoomManagement
