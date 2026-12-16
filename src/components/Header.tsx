import { NavLink, useLocation } from 'react-router-dom'
import { GlobeIcon } from './Icons'
import Logo from './Logo'
import SearchBar from './SearchBar'
import UserMenu from './UserMenu'

const HOME_TABS = [
  { label: 'Nơi ở', isActive: true, className: '' },
  { label: 'Trải nghiệm', isActive: false, className: '' },
  { label: 'Trải nghiệm trực tuyến', isActive: false, className: 'max-lg:hidden' },
]

const Header = () => {
  const isHomePage = useLocation().pathname === '/'
  const hoverClass = isHomePage ? 'hover:bg-white/15' : 'hover:bg-soft'

  return (
    <header className={`sticky top-0 z-30 border-b ${isHomePage ? 'border-black bg-black text-white' : 'border-line bg-white/95 backdrop-blur'}`}>
      <div className="container-page flex h-20 items-center justify-between gap-4">
        <Logo />
        {isHomePage ? (
          <nav aria-label="Loại hình" className="hidden flex-1 justify-center gap-6 sm:flex lg:gap-8">
            {HOME_TABS.map(({ label, isActive, className }) => (
              <button
                key={label}
                type="button"
                aria-current={isActive ? 'page' : undefined}
                className={`border-b-2 py-2 text-sm transition ${className} ${isActive ? 'border-white font-semibold' : 'border-transparent text-white/70 hover:text-white'}`}
              >
                {label}
              </button>
            ))}
          </nav>
        ) : (
          <div className="flex min-w-0 flex-1 justify-center">
            <SearchBar variant="compact" />
          </div>
        )}
        <div className="flex items-center gap-1 sm:gap-2">
          <NavLink to="/profile" className={`hidden rounded-full px-4 py-3 text-sm font-semibold transition lg:block ${hoverClass}`}>
            {isHomePage ? 'Đón tiếp khách' : 'Trở thành chủ nhà'}
          </NavLink>
          <button type="button" className={`hidden rounded-full p-3 transition sm:block ${hoverClass}`} aria-label="Ngôn ngữ">
            <GlobeIcon />
          </button>
          <UserMenu />
        </div>
      </div>
    </header>
  )
}

export default Header
