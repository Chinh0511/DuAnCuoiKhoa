import { useEffect, useState } from 'react'
import { formatPrice } from '../../utils/format'

interface MobileBookingBarProps {
  price: number
  targetId: string
}

const scrollToTarget = (targetId: string) =>
  document.getElementById(targetId)?.scrollIntoView({ behavior: 'smooth', block: 'center' })

// Hide while the booking card or the footer is on screen so the bar never covers them.
const useHiddenNear = (targetId: string) => {
  const [isHidden, setIsHidden] = useState(false)

  useEffect(() => {
    const targets = [document.getElementById(targetId), document.querySelector('footer')]
    const visible = new Set<Element>()
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => (entry.isIntersecting ? visible.add(entry.target) : visible.delete(entry.target)))
      setIsHidden(visible.size > 0)
    })
    targets.forEach((target) => target && observer.observe(target))
    return () => observer.disconnect()
  }, [targetId])

  return isHidden
}

const MobileBookingBar = ({ price, targetId }: MobileBookingBarProps) => {
  const isHidden = useHiddenNear(targetId)

  return (
    <div
      inert={isHidden}
      className={`fixed inset-x-0 bottom-0 z-20 border-t border-line bg-white pb-[env(safe-area-inset-bottom)] transition-transform duration-300 lg:hidden ${isHidden ? 'translate-y-full' : ''}`}
    >
      <div className="container-page flex items-center justify-between gap-4 py-3">
        <p>
          <span className="font-semibold">{formatPrice(price)}</span>
          <span className="text-muted"> / đêm</span>
        </p>
        <button type="button" className="btn-primary" onClick={() => scrollToTarget(targetId)}>
          Đặt phòng
        </button>
      </div>
    </div>
  )
}

export default MobileBookingBar
