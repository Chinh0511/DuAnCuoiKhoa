import { NavLink } from 'react-router-dom'

const Logo = () => (
  <NavLink to="/" className="flex items-center gap-1 text-primary" aria-label="Trang chủ airbnb">
    <svg viewBox="0 0 32 32" className="h-8 w-8" fill="currentColor" aria-hidden>
      <path d="M16 3c-1.6 0-2.8 1-3.8 2.9L4.6 21.4C3.4 24 4.8 28 8.6 28c2.3 0 4.3-1.7 7.4-5.1 3.1 3.4 5.1 5.1 7.4 5.1 3.8 0 5.2-4 4-6.6L19.8 5.9C18.8 4 17.6 3 16 3Zm0 17.3c-1.9-2.4-3-4.4-3-6 0-1.8 1.3-3 3-3s3 1.2 3 3c0 1.6-1.1 3.6-3 6Z" />
    </svg>
    <span className="hidden text-2xl font-bold tracking-tight md:inline">airbnb</span>
  </NavLink>
)

export default Logo
