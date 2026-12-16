import { useEffect, type RefObject } from 'react'

const FOCUSABLE = 'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])'

export const useFocusTrap = (ref: RefObject<HTMLElement | null>, isActive: boolean) => {
  useEffect(() => {
    const container = ref.current
    if (!isActive || !container) return
    const previous = document.activeElement as HTMLElement | null
    const getFocusable = () => [...container.querySelectorAll<HTMLElement>(FOCUSABLE)]
    ;(getFocusable()[0] ?? container).focus()

    const trapTab = (event: KeyboardEvent) => {
      if (event.key !== 'Tab') return
      const items = getFocusable()
      const first = items[0]
      const last = items[items.length - 1]
      if (!first) return event.preventDefault()
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault()
        last.focus()
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault()
        first.focus()
      }
    }
    container.addEventListener('keydown', trapTab)
    return () => {
      container.removeEventListener('keydown', trapTab)
      previous?.focus()
    }
  }, [ref, isActive])
}
