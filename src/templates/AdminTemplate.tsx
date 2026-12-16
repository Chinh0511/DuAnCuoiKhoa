import { useCallback, useState } from 'react'
import { Outlet } from 'react-router-dom'
import Sidebar from '../components/admin/Sidebar'
import { MenuIcon } from '../components/Icons'
import UserMenu from '../components/UserMenu'

const AdminTemplate = () => {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false)
  const closeSidebar = useCallback(() => setIsSidebarOpen(false), [])

  return (
    <div className="flex min-h-dvh bg-soft/50">
      <Sidebar isOpen={isSidebarOpen} onNavigate={closeSidebar} />
      {isSidebarOpen && <div className="fixed inset-0 z-30 bg-black/40 lg:hidden" onClick={closeSidebar} />}
      <div className="flex min-w-0 flex-1 flex-col">
        <header className="sticky top-0 z-20 flex h-16 items-center justify-between border-b border-line bg-white px-4 sm:px-6">
          <button type="button" className="rounded-lg p-2 hover:bg-soft lg:hidden" onClick={() => setIsSidebarOpen(true)} aria-label="Mở menu">
            <MenuIcon />
          </button>
          <h1 className="font-semibold">Admin</h1>
          <UserMenu variant="admin" />
        </header>
        <main className="flex-1 p-4 sm:p-6">
          <Outlet />
        </main>
      </div>
    </div>
  )
}

export default AdminTemplate
