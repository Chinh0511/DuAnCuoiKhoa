import { useFormik } from 'formik'
import { Navigate, useLocation } from 'react-router-dom'
import { toast } from 'sonner'
import * as yup from 'yup'
import AuthCard from '../components/Auth/AuthCard'
import PasswordField from '../components/Auth/PasswordField'
import FormField from '../components/FormField'
import { useAppDispatch, useAppSelector } from '../redux/hooks'
import { loginThunk } from '../redux/reducers/userReducer'

const validationSchema = yup.object({
  email: yup.string().email('Email không đúng định dạng').required('Vui lòng nhập email'),
  password: yup.string().required('Vui lòng nhập mật khẩu'),
})

const Login = () => {
  const dispatch = useAppDispatch()
  const location = useLocation()
  const userLogin = useAppSelector((state) => state.userReducer.userLogin)

  const { values, errors, touched, handleChange, handleBlur, handleSubmit, isSubmitting } = useFormik({
    initialValues: { email: '', password: '' },
    validationSchema,
    onSubmit: async (formValues) => {
      try {
        await dispatch(loginThunk(formValues)).unwrap()
        toast.success('Đăng nhập thành công')
      } catch (error) {
        toast.error(String(error))
      }
    },
  })

  if (userLogin) {
    const from = (location.state as { from?: string } | null)?.from
    return <Navigate to={from ?? (userLogin.role === 'ADMIN' ? '/admin/users' : '/')} replace />
  }

  return (
    <AuthCard title="ĐĂNG NHẬP" switchTo="/register" switchLabel="Đăng ký">
      <form onSubmit={handleSubmit} className="space-y-4" noValidate>
        <FormField
          label="Tài khoản"
          name="email"
          type="email"
          autoComplete="email"
          placeholder="Email"
          value={values.email}
          onChange={handleChange}
          onBlur={handleBlur}
          error={touched.email ? errors.email : undefined}
        />
        <PasswordField
          label="Mật khẩu"
          name="password"
          autoComplete="current-password"
          value={values.password}
          onChange={handleChange}
          onBlur={handleBlur}
          error={touched.password ? errors.password : undefined}
        />
        <button type="submit" className="btn-primary w-full" disabled={isSubmitting}>
          {isSubmitting ? 'Đang xử lý...' : 'Đăng nhập'}
        </button>
      </form>
    </AuthCard>
  )
}

export default Login
