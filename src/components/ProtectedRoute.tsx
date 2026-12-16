import { Navigate, Outlet, useLocation } from 'react-router-dom'
import { useAppSelector } from '../redux/hooks'
import type { Role } from '../types/models'

const ProtectedRoute = ({ role }: { role?: Role }) => {
  const userLogin = useAppSelector((state) => state.userReducer.userLogin)
  const location = useLocation()

  if (!userLogin) return <Navigate to="/login" replace state={{ from: location.pathname }} />
  if (role && userLogin.role !== role) return <Navigate to="/" replace />
  return <Outlet />
}

export default ProtectedRoute
