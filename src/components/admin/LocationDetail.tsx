import type { Location } from '../../types/models'
import DetailList from './DetailList'
import Thumb from './Thumb'

const LocationDetail = ({ location }: { location: Location }) => (
  <DetailList
    header={<Thumb src={location.hinhAnh} alt={location.tenViTri} />}
    rows={[
      { label: 'ID', value: location.id },
      { label: 'Tên vị trí', value: location.tenViTri },
      { label: 'Tỉnh thành', value: location.tinhThanh },
      { label: 'Quốc gia', value: location.quocGia },
    ]}
  />
)

export default LocationDetail
