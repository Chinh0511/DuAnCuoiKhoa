import { useFormik } from 'formik'
import { toast } from 'sonner'
import * as Yup from 'yup'
import { updateUser } from '../../services/userService'
import type { User } from '../../types/models'
import { toDateOnly, todayInput } from '../../utils/date'
import { getErrorMessage } from '../../utils/format'
import { birthdayRule, emailRule, nameRule, phoneRule } from '../../utils/validation'
import GenderField from '../Auth/GenderField'
import FormField from '../FormField'
import Modal from '../Modal'

interface EditProfileModalProps {
  user: User
  isOpen: boolean
  onClose: () => void
  onSaved: (user: User) => void
}

const schema = Yup.object({
  name: nameRule,
  email: emailRule,
  phone: phoneRule,
  birthday: birthdayRule,
})

const EditProfileModal = ({ user, isOpen, onClose, onSaved }: EditProfileModalProps) => {
  const formik = useFormik({
    initialValues: {
      name: user.name,
      email: user.email,
      phone: user.phone ?? '',
      birthday: toDateOnly(user.birthday ?? ''),
      gender: user.gender,
    },
    enableReinitialize: true,
    validationSchema: schema,
    onSubmit: async (values) => {
      try {
        const updated = await updateUser(user.id, { ...values, role: user.role })
        onSaved({ ...user, ...values, ...updated })
        toast.success('Cập nhật hồ sơ thành công')
        onClose()
      } catch (error) {
        toast.error(getErrorMessage(error))
      }
    },
  })

  const errorOf = (field: keyof typeof formik.values) =>
    formik.touched[field] ? (formik.errors[field] as string | undefined) : undefined
  const fieldProps = (field: 'name' | 'email' | 'phone' | 'birthday') => ({
    name: field,
    value: formik.values[field],
    error: errorOf(field),
    onChange: formik.handleChange,
    onBlur: formik.handleBlur,
  })

  return (
    <Modal isOpen={isOpen} title="Thông tin cá nhân" onClose={onClose}>
      <form onSubmit={formik.handleSubmit} noValidate className="space-y-4">
        <FormField label="Tên pháp lý" autoComplete="name" {...fieldProps('name')} />
        <FormField label="Địa chỉ email" type="email" autoComplete="email" {...fieldProps('email')} />
        <FormField label="Số điện thoại" type="tel" autoComplete="tel" {...fieldProps('phone')} />
        <FormField label="Ngày sinh" type="date" max={todayInput()} {...fieldProps('birthday')} />
        <GenderField value={formik.values.gender} onChange={(gender) => formik.setFieldValue('gender', gender)} />
        <div className="flex justify-end gap-3 pt-2">
          <button type="button" className="btn-outline" onClick={onClose} disabled={formik.isSubmitting}>
            Hủy
          </button>
          <button type="submit" className="btn-primary" disabled={formik.isSubmitting}>
            {formik.isSubmitting ? 'Đang lưu...' : 'Lưu'}
          </button>
        </div>
      </form>
    </Modal>
  )
}

export default EditProfileModal
