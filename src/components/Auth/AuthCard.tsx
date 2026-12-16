import type { ReactNode } from 'react'
import { Link } from 'react-router-dom'
import { ArrowRightIcon } from '../Icons'

interface AuthCardProps {
  title: string
  children: ReactNode
  switchTo: string
  switchLabel: string
}

const AuthCard = ({ title, children, switchTo, switchLabel }: AuthCardProps) => (
  <div className="flex justify-center bg-soft px-4 py-10 sm:py-16">
    <section className="w-full max-w-md animate-fade-in rounded-2xl bg-white p-6 shadow-lg sm:p-8">
      <h1 className="mb-6 text-center text-2xl font-bold">{title}</h1>
      {children}
      <Link to={switchTo} className="btn-outline mt-4 w-full" aria-label={switchLabel}>
        {switchLabel}
        <ArrowRightIcon />
      </Link>
    </section>
  </div>
)

export default AuthCard
