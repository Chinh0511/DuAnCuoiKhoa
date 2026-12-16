import type { Room } from '../../types/models'
import { AMENITIES } from '../../utils/amenities'
import { formatPrice } from '../../utils/format'
import DetailList from './DetailList'
import Thumb from './Thumb'

interface RoomDetailProps {
  room: Room
  locationName: string
}

const RoomDetail = ({ room, locationName }: RoomDetailProps) => (
  <DetailList
    header={<Thumb src={room.hinhAnh} alt={room.tenPhong} />}
    rows={[
      { label: 'ID', value: room.id },
      { label: 'Tên phòng', value: room.tenPhong },
      { label: 'Vị trí', value: locationName },
      { label: 'Khách tối đa', value: room.khach },
      { label: 'Phòng ngủ', value: room.phongNgu },
      { label: 'Giường', value: room.giuong },
      { label: 'Phòng tắm', value: room.phongTam },
      { label: 'Giá', value: formatPrice(room.giaTien) },
      { label: 'Tiện ích', value: AMENITIES.filter(({ key }) => room[key]).map(({ label }) => label).join(', ') || 'Không có' },
      { label: 'Mô tả', value: room.moTa },
    ]}
  />
)

export default RoomDetail
