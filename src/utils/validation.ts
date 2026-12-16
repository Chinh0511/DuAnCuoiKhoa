import * as yup from 'yup'
import { todayInput } from './date'

export const nameRule = yup
  .string()
  .trim()
  .matches(/^[\p{L}\s]+$/u, 'Họ tên chỉ gồm chữ cái và khoảng trắng')
  .required('Vui lòng nhập họ tên')

export const emailRule = yup.string().email('Email không đúng định dạng').required('Vui lòng nhập email')

export const phoneRule = yup
  .string()
  .required('Vui lòng nhập số điện thoại')
  .matches(/^0\d{9}$/, 'Số điện thoại gồm 10 số và bắt đầu bằng 0')

export const passwordRule = yup
  .string()
  .required('Vui lòng nhập mật khẩu')
  .min(6, 'Mật khẩu tối thiểu 6 ký tự')
  .max(20, 'Mật khẩu tối đa 20 ký tự')
  .matches(/^(?=.*[A-Za-z])(?=.*\d).+$/, 'Mật khẩu phải có cả chữ và số')

const MAX_IMAGE_SIZE = 1024 * 1024

export const validateImageFile = (file: File) => {
  if (!file.type.startsWith('image/')) return 'Vui lòng chọn một tệp ảnh'
  if (file.size > MAX_IMAGE_SIZE) return 'Ảnh không được vượt quá 1MB'
  return ''
}

export const birthdayRule = yup
  .string()
  .required('Vui lòng chọn ngày sinh')
  .test('not-future', 'Ngày sinh không được ở tương lai', (value) => !value || value <= todayInput())
