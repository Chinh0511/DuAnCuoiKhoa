import { ChevronLeftIcon, ChevronRightIcon } from './Icons'

interface PaginationProps {
  currentPage: number
  totalPages: number
  onPageChange: (page: number) => void
}

const buildPages = (current: number, total: number) => {
  const pages = new Set([1, total, current - 1, current, current + 1])
  return [...pages].filter((page) => page >= 1 && page <= total).sort((a, b) => a - b)
}

const Pagination = ({ currentPage, totalPages, onPageChange }: PaginationProps) => {
  if (totalPages <= 1) return null
  const pageButtonClass = 'flex h-9 min-w-9 items-center justify-center rounded-full px-2 text-sm transition'

  return (
    <nav className="mt-8 flex items-center justify-center gap-1" aria-label="Phân trang">
      <button
        type="button"
        className={`${pageButtonClass} hover:bg-soft disabled:opacity-30`}
        disabled={currentPage === 1}
        onClick={() => onPageChange(currentPage - 1)}
        aria-label="Trang trước"
      >
        <ChevronLeftIcon />
      </button>
      {buildPages(currentPage, totalPages).map((page, index, pages) => (
        <span key={page} className="flex items-center">
          {index > 0 && page - pages[index - 1] > 1 && <span className="px-1 text-muted">…</span>}
          <button
            type="button"
            onClick={() => onPageChange(page)}
            aria-current={page === currentPage ? 'page' : undefined}
            className={`${pageButtonClass} ${page === currentPage ? 'bg-ink font-semibold text-white' : 'hover:bg-soft'}`}
          >
            {page}
          </button>
        </span>
      ))}
      <button
        type="button"
        className={`${pageButtonClass} hover:bg-soft disabled:opacity-30`}
        disabled={currentPage === totalPages}
        onClick={() => onPageChange(currentPage + 1)}
        aria-label="Trang sau"
      >
        <ChevronRightIcon />
      </button>
    </nav>
  )
}

export default Pagination
