import AdminListPage from '../../components/admin/AdminListPage'
import type { Column } from '../../components/admin/DataTable'
import LocationForm from '../../components/admin/forms/LocationForm'
import LocationDetail from '../../components/admin/LocationDetail'
import Thumb from '../../components/admin/Thumb'
import { useAdminList } from '../../hooks/useAdminList'
import { deleteLocation, getLocationsPaged } from '../../services/locationService'
import type { Location } from '../../types/models'

const columns: Column<Location>[] = [
  { key: 'id', title: 'ID', render: (location) => location.id },
  { key: 'image', title: 'Hình ảnh', render: (location) => <Thumb src={location.hinhAnh} alt={location.tenViTri} /> },
  { key: 'name', title: 'Tên vị trí', render: (location) => <span className="font-medium">{location.tenViTri}</span> },
  { key: 'province', title: 'Tỉnh thành', render: (location) => location.tinhThanh },
  { key: 'country', title: 'Quốc gia', render: (location) => location.quocGia },
]

const LocationManagement = () => {
  const list = useAdminList(getLocationsPaged, deleteLocation)

  return (
    <AdminListPage
      title="Quản lý thông tin vị trí"
      addLabel="Thêm vị trí"
      searchPlaceholder="Nhập vào tên vị trí"
      formTitle={(location) => (location ? 'SỬA VỊ TRÍ' : 'THÊM VỊ TRÍ')}
      viewTitle="Thông tin vị trí"
      getItemLabel={(location) => location.tenViTri}
      list={list}
      columns={columns}
      deleteMessage={`Bạn có chắc muốn xóa vị trí "${list.deleting?.tenViTri ?? ''}"?`}
      renderForm={(location) => <LocationForm item={location} onSaved={list.handleSaved} onCancel={list.closeForm} />}
      renderView={(location) => <LocationDetail location={location} />}
    />
  )
}

export default LocationManagement
