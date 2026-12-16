import { useFormik } from 'formik'
import { useNavigate } from 'react-router-dom'
import { toast } from 'sonner'
import * as yup from 'yup'
import AuthCard from '../components/Auth/AuthCard'
import GenderField from '../components/Auth/GenderField'
import PasswordField from '../components/Auth/PasswordField'
import FormField from '../components/FormField'
import { signUp } from '../services/authService'
import { todayInput } from '../utils/date'
import { getErrorMessage } from '../utils/format'
import { birthdayRule, emailRule, nameRule, passwordRule, phoneRule } from '../utils/validation'

const initialValues = {
  name: '',
  email: '',
  password: '',
  confirmPassword: '',
  phone: '',
  birthday: '',
  gender: true,
}

type RegisterValues = typeof initialValues

const validationSchema = yup.object({
  name: nameRule,
  email: emailRule,
  password: passwordRule,
  confirmPassword: yup
    .string()
    .required('Vui lòng nhập lại mật khẩu')
    .oneOf([yup.ref('password')], 'Mật khẩu nhập lại không khớp'),
  phone: phoneRule,
  birthday: birthdayRule,
})

const toPayload = ({ confirmPassword: _confirmPassword, ...values }: RegisterValues) => ({
  ...values,
  name: values.name.trim(),
  role: 'USER' as const,
})

const Register = () => {
  const navigate = useNavigate()

  const { values, errors, touched, handleChange, handleBlur, handleSubmit, setFieldValue, isSubmitting } = useFormik({
    initialValues,
    validationSchema,
    onSubmit: async (formValues) => {
      try {
        await signUp(toPayload(formValues))
        toast.success('Đăng ký thành công')
        navigate('/login')
      } catch (error) {
        toast.error(getErrorMessage(error))
      }
    },
  })

  const fieldError = (name: keyof RegisterValues) => (touched[name] ? errors[name] : undefined)

  return (
    <AuthCard title="ĐĂNG KÝ" switchTo="/login" switchLabel="Đăng nhập">
      <form onSubmit={handleSubmit} className="space-y-4" noValidate>
        <FormField label="Tài khoản" name="email" type="email" autoComplete="email" placeholder="Email đăng nhập" value={values.email} onChange={handleChange} onBlur={handleBlur} error={fieldError('email')} />
        <PasswordField label="Mật khẩu" name="password" autoComplete="new-password" value={values.password} onChange={handleChange} onBlur={handleBlur} error={fieldError('password')} />
        <PasswordField label="Nhập lại mật khẩu" name="confirmPassword" autoComplete="new-password" value={values.confirmPassword} onChange={handleChange} onBlur={handleBlur} error={fieldError('confirmPassword')} />
        <FormField label="Họ tên" name="name" autoComplete="name" value={values.name} onChange={handleChange} onBlur={handleBlur} error={fieldError('name')} />
        <FormField label="Số điện thoại" name="phone" type="tel" inputMode="numeric" autoComplete="tel" value={values.phone} onChange={handleChange} onBlur={handleBlur} error={fieldError('phone')} />
        <FormField label="Ngày sinh" name="birthday" type="date" max={todayInput()} value={values.birthday} onChange={handleChange} onBlur={handleBlur} error={fieldError('birthday')} />
        <GenderField value={values.gender} onChange={(gender) => setFieldValue('gender', gender)} />
        <button type="submit" className="btn-primary w-full" disabled={isSubmitting}>
          {isSubmitting ? 'Đang xử lý...' : 'Đăng ký'}
        </button>
      </form>
    </AuthCard>
  )
}

export default Register
