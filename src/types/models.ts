export type Role = 'USER' | 'ADMIN'

export interface User {
  id: number
  name: string
  email: string
  password?: string
  phone: string
  birthday: string
  avatar?: string
  gender: boolean
  role: Role
}

export type UserPayload = Omit<User, 'id' | 'avatar'> & { id?: number }

export interface SignInPayload {
  email: string
  password: string
}

export interface SignInResult {
  user: User
  token: string
}

export interface Location {
  id: number
  tenViTri: string
  tinhThanh: string
  quocGia: string
  hinhAnh: string
}

export interface Room {
  id: number
  tenPhong: string
  khach: number
  phongNgu: number
  giuong: number
  phongTam: number
  moTa: string
  giaTien: number
  mayGiat: boolean
  banLa: boolean
  tivi: boolean
  dieuHoa: boolean
  wifi: boolean
  bep: boolean
  doXe: boolean
  hoBoi: boolean
  banUi: boolean
  maViTri: number
  hinhAnh: string
}

export interface Booking {
  id: number
  maPhong: number
  ngayDen: string
  ngayDi: string
  soLuongKhach: number
  maNguoiDung: number
}

export interface Comment {
  id: number
  ngayBinhLuan: string
  noiDung: string
  saoBinhLuan: number
  tenNguoiBinhLuan: string
  avatar: string
}

export interface CommentPayload {
  maPhong: number
  maNguoiBinhLuan: number
  ngayBinhLuan: string
  noiDung: string
  saoBinhLuan: number
}

export interface ApiResponse<T> {
  statusCode: number
  message: string
  content: T
}

export interface PagedResult<T> {
  pageIndex: number
  pageSize: number
  totalRow: number
  keywords: string | null
  data: T[]
}

export interface PageQuery {
  pageIndex: number
  pageSize: number
  keyword?: string
}
