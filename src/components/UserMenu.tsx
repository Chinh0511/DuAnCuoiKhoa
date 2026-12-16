import { useCallback, useRef, useState } from 'react'
import { NavLink, useNavigate } from 'react-router-dom'
import { useClickOutside } from '../hooks/useClickOutside'
import { useAppDispatch, useAppSelector } from '../redux/hooks'
import { logout } from '../redux/reducers/userReducer'
import Avatar from './Avatar'
import { MenuIcon } from './Icons'

const menuItemClass = 'block w-full px-4 py-3 text-left text-sm transition hover:bg-soft'

interface UserMenuProps {
  variant?: 'admin'
}

const UserMenu = ({ variant }: UserMenuProps) => {
  const [isOpen, setIsOpen] = useState(false)
  const menuRef = useRef<HTMLDivElement>(null)
  const userLogin = useAppSelector((state) => state.userReducer.userLogin)
  const dispatch = useAppDispatch()
  const navigate = useNavigate()
  const closeMenu = useCallback(() => setIsOpen(false), [])

  useClickOutside(menuRef, closeMenu)

  const handleLogout = () => {
    dispatch(logout())
    closeMenu()
    navigate('/')
  }

  return (
    <div ref={menuRef} className="relative" onKeyDown={(event) => event.key === 'Escape' && closeMenu()}>
      <button
        type="button"
        onClick={() => setIsOpen(!isOpen)}
        aria-expanded={isOpen}
        aria-label="Menu người dùng"
        className="flex items-center gap-3 rounded-full border border-line py-1.5 pr-1.5 pl-3 transition hover:shadow-md"
      >
        <MenuIcon />
        <Avatar src={userLogin?.avatar} name={userLogin?.name} />
      </button>
      {isOpen && (
        <div className="absolute right-0 z-40 mt-2 w-60 animate-pop-in overflow-hidden rounded-xl border border-line bg-white py-2 text-ink shadow-xl" onClick={closeMenu}>
          {userLogin ? (
            <>
              <p className="truncate px-4 py-2 text-sm font-semibold">{userLogin.name}</p>
              {variant === 'admin' ? (
                <NavLink to="/profile" className={menuItemClass}>Cập nhật thông tin</NavLink>
              ) : (
                <>
                  <NavLink to="/profile" className={menuItemClass}>Trang cá nhân</NavLink>
                  {userLogin.role === 'ADMIN' && <NavLink to="/admin/users" className={menuItemClass}>Trang quản trị</NavLink>}
                </>
              )}
              <hr className="my-2 border-line" />
              <button type="button" onClick={handleLogout} className={menuItemClass}>Đăng xuất</button>
            </>
          ) : (
            <>
              <NavLink to="/register" className={`${menuItemClass} font-semibold`}>Đăng ký</NavLink>
              <NavLink to="/login" className={menuItemClass}>Đăng nhập</NavLink>
            </>
          )}
        </div>
      )}
    </div>
  )
}

export default UserMenu
