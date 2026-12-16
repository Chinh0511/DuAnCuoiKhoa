import { object, string } from 'yup'
import { createUser, updateUser } from '../../../services/userService'
import type { Role, User } from '../../../types/models'
import { birthdayRule, emailRule, nameRule, passwordRule, phoneRule } from '../../../utils/validation'
import { useAdminForm } from '../../../hooks/useAdminForm'
import FormField from '../../FormField'
import FormActions from '../fields/FormActions'
import SelectField from '../fields/SelectField'
import { bindField } from '../fields/bindField'
import { toDateValue } from '../fields/toDateValue'

interface UserFormProps {
  item: User | null
  onSaved: () => void
  onCancel: () => void
}

interface UserFormValues {
  name: string
  email: string
  password: string
  phone: string
  birthday: string
  gender: 'true' | 'false'
  role: Role
}

const buildSchema = (isEdit: boolean) =>
  object({
    name: nameRule,
    email: emailRule,
    password: isEdit ? string() : passwordRule,
    phone: phoneRule,
    birthday: birthdayRule,
    gender: string().oneOf(['true', 'false'], 'Giới tính không hợp lệ').required('Vui lòng chọn giới tính'),
    role: string().oneOf(['USER', 'ADMIN'], 'Vai trò không hợp lệ').required('Vui lòng chọn vai trò'),
  })

const UserForm = ({ item, onSaved, onCancel }: UserFormProps) => {
  const formik = useAdminForm<UserFormValues>({
    initialValues: {
      name: item?.name ?? '',
      email: item?.email ?? '',
      password: '',
      phone: item?.phone ?? '',
      birthday: toDateValue(item?.birthday),
      gender: item?.gender === false ? 'false' : 'true',
      role: item?.role ?? 'ADMIN',
    },
    validationSchema: buildSchema(Boolean(item)),
    save: ({ password, gender, ...values }) => {
      const payload = { ...values, gender: gender === 'true' }
      return item ? updateUser(item.id, { ...payload, id: item.id }) : createUser({ ...payload, password })
    },
    onSaved,
  })
  const field = bindField(formik)

  return (
    <form onSubmit={formik.handleSubmit} noValidate className="grid gap-4 sm:grid-cols-2">
      <FormField label="Tài khoản" type="email" {...field('email')} />
      {!item && <FormField label="Mật khẩu" type="password" autoComplete="new-password" {...field('password')} />}
      <FormField label="Tên" {...field('name')} />
      <FormField label="Số điện thoại" type="tel" {...field('phone')} />
      <FormField label="Ngày sinh" type="date" {...field('birthday')} />
      <SelectField label="Giới tính" {...field('gender')}>
        <option value="true">Nam</option>
        <option value="false">Nữ</option>
      </SelectField>
      <SelectField label="Vai trò" {...field('role')}>
        <option value="ADMIN">ADMIN</option>
        <option value="USER">USER</option>
      </SelectField>
      <FormActions isSubmitting={formik.isSubmitting} isEdit={Boolean(item)} onCancel={onCancel} />
    </form>
  )
}

export default UserForm
