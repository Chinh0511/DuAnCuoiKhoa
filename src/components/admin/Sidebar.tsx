import { NavLink } from 'react-router-dom'
import { useMediaQuery } from '../../hooks/useMediaQuery'
import Logo from '../Logo'

const adminLinks = [
  { to: '/admin/users', label: 'Quản lý người dùng' },
  { to: '/admin/locations', label: 'Quản lý thông tin vị trí' },
  { to: '/admin/rooms', label: 'Quản lý thông tin phòng' },
  { to: '/admin/bookings', label: 'Quản lý đặt phòng' },
]

const linkClass = ({ isActive }: { isActive: boolean }) =>
  `block rounded-lg px-4 py-3 text-sm font-medium transition ${isActive ? 'bg-primary text-white' : 'hover:bg-soft'}`

interface SidebarProps {
  isOpen: boolean
  onNavigate: () => void
}

const Sidebar = ({ isOpen, onNavigate }: SidebarProps) => {
  const isDesktop = useMediaQuery('(min-width: 1024px)')

  return (
    <aside
      inert={!isOpen && !isDesktop}
      className={`fixed inset-y-0 left-0 z-40 w-64 border-r border-line bg-white p-4 transition-transform lg:static lg:translate-x-0 ${isOpen ? 'translate-x-0 shadow-xl' : '-translate-x-full'}`}
    >
      <div className="mb-6 flex items-center gap-2 px-2">
        <Logo />
        <span className="text-sm font-semibold text-muted lg:hidden">Admin</span>
      </div>
      <p className="mb-2 px-4 text-xs font-bold tracking-wider text-muted uppercase">Dashboard</p>
      <nav className="space-y-1" onClick={onNavigate}>
        {adminLinks.map((link) => (
          <NavLink key={link.to} to={link.to} className={linkClass}>{link.label}</NavLink>
        ))}
      </nav>
    </aside>
  )
}

export default Sidebar
