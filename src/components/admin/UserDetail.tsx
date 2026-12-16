import type { User } from '../../types/models'
import { formatDate } from '../../utils/format'
import Avatar from '../Avatar'
import DetailList from './DetailList'

const UserDetail = ({ user }: { user: User }) => (
  <DetailList
    header={<Avatar src={user.avatar} name={user.name} className="h-20 w-20 text-2xl" />}
    rows={[
      { label: 'ID', value: user.id },
      { label: 'Họ tên', value: user.name },
      { label: 'Email', value: user.email },
      { label: 'Số điện thoại', value: user.phone },
      { label: 'Ngày sinh', value: formatDate(user.birthday) },
      { label: 'Giới tính', value: user.gender ? 'Nam' : 'Nữ' },
      { label: 'Vai trò', value: user.role },
    ]}
  />
)

export default UserDetail
