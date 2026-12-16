import AdminListPage from '../../components/admin/AdminListPage'
import type { Column } from '../../components/admin/DataTable'
import UserForm from '../../components/admin/forms/UserForm'
import UserDetail from '../../components/admin/UserDetail'
import Avatar from '../../components/Avatar'
import { useAdminList } from '../../hooks/useAdminList'
import { useAppSelector } from '../../redux/hooks'
import { deleteUser, getUsersPaged } from '../../services/userService'
import type { User } from '../../types/models'

const columns: Column<User>[] = [
  { key: 'id', title: 'ID', render: (user) => user.id },
  { key: 'avatar', title: 'Avatar', render: (user) => <Avatar src={user.avatar} name={user.name} className="h-10 w-10" /> },
  { key: 'name', title: 'Họ tên', render: (user) => <span className="font-medium">{user.name}</span> },
  { key: 'email', title: 'Email', render: (user) => user.email },
  { key: 'phone', title: 'SĐT', render: (user) => user.phone },
  {
    key: 'role',
    title: 'Vai trò',
    render: (user) => (
      <span className={`rounded-full px-2.5 py-1 text-xs font-semibold ${user.role === 'ADMIN' ? 'bg-primary text-white' : 'bg-line text-ink'}`}>
        {user.role}
      </span>
    ),
  },
]

const UserManagement = () => {
  const list = useAdminList(getUsersPaged, deleteUser)
  const currentUserId = useAppSelector((state) => state.userReducer.userLogin?.id)

  return (
    <AdminListPage
      title="Quản lý người dùng"
      addLabel="Thêm quản trị viên"
      searchPlaceholder="Nhập vào tài khoản hoặc họ tên người dùng"
      formTitle={(user) => (user ? 'SỬA NGƯỜI DÙNG' : 'THÊM QUẢN TRỊ VIÊN')}
      viewTitle="Thông tin người dùng"
      getItemLabel={(user) => user.name}
      list={list}
      columns={columns}
      deleteMessage={`Bạn có chắc muốn xóa người dùng "${list.deleting?.name ?? ''}"?`}
      getDeleteBlockReason={(user) => (user.id === currentUserId ? 'Không thể xóa chính tài khoản đang đăng nhập' : null)}
      renderForm={(user) => <UserForm item={user} onSaved={list.handleSaved} onCancel={list.closeForm} />}
      renderView={(user) => <UserDetail user={user} />}
    />
  )
}

export default UserManagement
