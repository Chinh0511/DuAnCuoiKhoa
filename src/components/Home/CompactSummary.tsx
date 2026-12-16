import { formatDateRange } from '../../utils/format'
import type { SearchQuery } from '../../utils/searchQuery'

const segmentClass = 'hidden shrink-0 border-l border-line px-4 text-sm lg:block'

const CompactSummary = ({ checkIn, checkOut, guests }: SearchQuery) => (
  <>
    <span className={`${segmentClass} ${checkIn && checkOut ? 'font-medium' : 'text-muted'}`}>
      {checkIn && checkOut ? formatDateRange(checkIn, checkOut) : 'Thêm ngày'}
    </span>
    <span className={`${segmentClass} ${guests ? 'font-medium' : 'text-muted'}`}>
      {guests ? `${guests} khách` : 'Thêm khách'}
    </span>
  </>
)

export default CompactSummary
