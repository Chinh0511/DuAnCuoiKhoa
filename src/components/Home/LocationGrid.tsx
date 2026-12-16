import { useCallback, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { useFetch } from '../../hooks/useFetch'
import { getLocationsPaged } from '../../services/locationService'
import type { Location, PagedResult } from '../../types/models'
import EmptyState from '../EmptyState'
import ErrorState from '../ErrorState'
import SafeImage from '../SafeImage'
import Pagination from '../Pagination'

const PAGE_SIZE = 8
const EMPTY_PAGE: PagedResult<Location> = { pageIndex: 1, pageSize: PAGE_SIZE, totalRow: 0, keywords: null, data: [] }
const gridClass = 'grid grid-cols-2 gap-x-4 gap-y-6 lg:grid-cols-4'

const LocationCard = ({ location }: { location: Location }) => (
  <Link to={`/rooms/${location.id}`} className="group flex items-center gap-3 rounded-xl p-1 transition hover:bg-soft">
    <div className="h-16 w-16 shrink-0 overflow-hidden rounded-xl bg-soft">
      <SafeImage src={location.hinhAnh} alt={location.tenViTri} className="h-full w-full object-cover" />
    </div>
    <div className="min-w-0">
      <p className="truncate font-medium">{location.tenViTri}</p>
      <p className="truncate text-sm text-muted">{location.tinhThanh}</p>
    </div>
  </Link>
)

const LocationGrid = () => {
  const sectionRef = useRef<HTMLElement>(null)
  const [page, setPage] = useState(1)
  const fetchPage = useCallback(() => getLocationsPaged({ pageIndex: page, pageSize: PAGE_SIZE }), [page])
  const { data, isLoading, error, reload } = useFetch(fetchPage, EMPTY_PAGE)

  const changePage = (value: number) => {
    setPage(value)
    sectionRef.current?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <section ref={sectionRef} className="container-page scroll-mt-24 py-12">
      <h2 className="mb-6 text-2xl font-semibold md:text-3xl">Khám phá những điểm đến gần đây</h2>
      {isLoading && (
        <div className={gridClass} aria-busy="true">
          {Array.from({ length: PAGE_SIZE }, (_, index) => (
            <div key={index} className="flex animate-pulse items-center gap-3 p-1">
              <div className="h-16 w-16 shrink-0 rounded-xl bg-soft" />
              <div className="flex-1">
                <div className="h-4 w-3/4 rounded bg-soft" />
                <div className="mt-2 h-3 w-1/2 rounded bg-soft" />
              </div>
            </div>
          ))}
        </div>
      )}
      {!isLoading && error && <ErrorState message={error} onRetry={reload} />}
      {!isLoading && !error && data.data.length === 0 && <EmptyState title="Chưa có địa điểm nào" />}
      {!isLoading && !error && data.data.length > 0 && (
        <div className={gridClass}>
          {data.data.map((location) => <LocationCard key={location.id} location={location} />)}
        </div>
      )}
      <Pagination currentPage={page} totalPages={Math.ceil(data.totalRow / PAGE_SIZE)} onPageChange={changePage} />
    </section>
  )
}

export default LocationGrid
