import type { Location } from '../types/models'

const usdFormatter = new Intl.NumberFormat('en-US', {
  style: 'currency',
  currency: 'USD',
  maximumFractionDigits: 0,
})

const dateFormatter = new Intl.DateTimeFormat('vi-VN')

export const formatPrice = (value: number) => usdFormatter.format(value)

export const formatDate = (value: string) => {
  const date = new Date(value)
  return Number.isNaN(date.getTime()) ? value : dateFormatter.format(date)
}

export const getErrorMessage = (error: unknown, fallback = 'Đã có lỗi xảy ra, vui lòng thử lại') => {
  const content = (error as { response?: { data?: { content?: unknown } } })?.response?.data?.content
  return typeof content === 'string' ? content : fallback
}

export const normalizeText = (value: string) =>
  value
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .replace(/đ/g, 'd')
    .trim()

export const formatLocation = (location: Location) => `${location.tenViTri}, ${location.tinhThanh}`

export const formatMonthYear = (value: string) => {
  const date = new Date(value)
  return Number.isNaN(date.getTime()) ? value : `tháng ${date.getMonth() + 1} năm ${date.getFullYear()}`
}

// Parses the date parts directly so a yyyy-mm-dd value never shifts a day through timezones.
export const formatShortDate = (value: string) => {
  const [, month, day] = /^\d{4}-(\d{2})-(\d{2})/.exec(value) ?? []
  return month ? `${Number(day)} thg ${Number(month)}` : value
}

export const formatDateRange = (from: string, to: string, separator = '–') =>
  `${formatShortDate(from)} ${separator} ${formatShortDate(to)}`
