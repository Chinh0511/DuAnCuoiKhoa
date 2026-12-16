import type { SVGProps } from 'react'

type IconProps = SVGProps<SVGSVGElement>

const baseProps: IconProps = {
  viewBox: '0 0 24 24',
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: 2,
  strokeLinecap: 'round',
  strokeLinejoin: 'round',
  width: 18,
  height: 18,
  'aria-hidden': true,
}

export const SearchIcon = (props: IconProps) => (
  <svg {...baseProps} {...props}><circle cx="11" cy="11" r="7" /><path d="m20 20-3.5-3.5" /></svg>
)

export const MenuIcon = (props: IconProps) => (
  <svg {...baseProps} {...props}><path d="M4 6h16M4 12h16M4 18h16" /></svg>
)

export const UserIcon = (props: IconProps) => (
  <svg {...baseProps} {...props}><circle cx="12" cy="8" r="4" /><path d="M4 21a8 8 0 0 1 16 0" /></svg>
)

export const GlobeIcon = (props: IconProps) => (
  <svg {...baseProps} {...props}><circle cx="12" cy="12" r="9" /><path d="M3 12h18M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18" /></svg>
)

export const StarIcon = (props: IconProps) => (
  <svg {...baseProps} fill="currentColor" stroke="none" {...props}><path d="m12 2.5 2.9 6 6.6.9-4.8 4.6 1.2 6.5L12 17.4l-5.9 3.1 1.2-6.5-4.8-4.6 6.6-.9z" /></svg>
)

export const HeartIcon = (props: IconProps) => (
  <svg {...baseProps} {...props}><path d="M20.8 5.6a5.5 5.5 0 0 0-7.8 0L12 6.7l-1-1.1a5.5 5.5 0 0 0-7.8 7.8l1 1.1L12 22l7.8-7.5 1-1.1a5.5 5.5 0 0 0 0-7.8z" /></svg>
)

export const CloseIcon = (props: IconProps) => (
  <svg {...baseProps} {...props}><path d="M6 6l12 12M18 6 6 18" /></svg>
)

export const ChevronLeftIcon = (props: IconProps) => (
  <svg {...baseProps} {...props}><path d="m15 18-6-6 6-6" /></svg>
)

export const ChevronRightIcon = (props: IconProps) => (
  <svg {...baseProps} {...props}><path d="m9 18 6-6-6-6" /></svg>
)

export const ArrowRightIcon = (props: IconProps) => (
  <svg {...baseProps} {...props}><path d="M5 12h14M13 6l6 6-6 6" /></svg>
)

export const CheckIcon = (props: IconProps) => (
  <svg {...baseProps} {...props}><path d="M20 6 9 17l-5-5" /></svg>
)

export const ShareIcon = (props: IconProps) => (
  <svg {...baseProps} {...props}><path d="M12 15V3M7 8l5-5 5 5M5 13v6a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2v-6" /></svg>
)

export const HomeIcon = (props: IconProps) => (
  <svg {...baseProps} {...props}><path d="m3 11 9-8 9 8M5 9.5V21h14V9.5" /></svg>
)

export const SparklesIcon = (props: IconProps) => (
  <svg {...baseProps} {...props}><path d="M12 3l1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8zM19 16l.8 2.2L22 19l-2.2.8L19 22l-.8-2.2L16 19l2.2-.8z" /></svg>
)

export const AwardIcon = (props: IconProps) => (
  <svg {...baseProps} {...props}><circle cx="12" cy="9" r="6" /><path d="m8.5 14-1.5 8 5-3 5 3-1.5-8" /></svg>
)

export const CalendarIcon = (props: IconProps) => (
  <svg {...baseProps} {...props}><rect x="3" y="5" width="18" height="16" rx="2" /><path d="M16 3v4M8 3v4M3 10h18" /></svg>
)

export const MinusIcon = (props: IconProps) => (
  <svg {...baseProps} {...props}><path d="M5 12h14" /></svg>
)

export const PlusIcon = (props: IconProps) => (
  <svg {...baseProps} {...props}><path d="M12 5v14M5 12h14" /></svg>
)

export const WashingMachineIcon = (props: IconProps) => (
  <svg {...baseProps} {...props}><rect x="4" y="2" width="16" height="20" rx="2" /><circle cx="12" cy="13" r="5" /><path d="M8 6h.01M11 6h.01" /></svg>
)

export const IronIcon = (props: IconProps) => (
  <svg {...baseProps} {...props}><path d="M3 18h18v-3a6 6 0 0 0-6-6H8M8 9V6h9M3 18l2-6" /></svg>
)

export const TvIcon = (props: IconProps) => (
  <svg {...baseProps} {...props}><rect x="2" y="6" width="20" height="13" rx="2" /><path d="m8 2 4 4 4-4" /></svg>
)

export const SnowflakeIcon = (props: IconProps) => (
  <svg {...baseProps} {...props}><path d="M12 2v20M4.9 6.5l14.2 11M19.1 6.5 4.9 17.5M9 4l3 2 3-2M9 20l3-2 3 2" /></svg>
)

export const WifiIcon = (props: IconProps) => (
  <svg {...baseProps} {...props}><path d="M2 8.8a15 15 0 0 1 20 0M5 12.5a10 10 0 0 1 14 0M8.5 16a5 5 0 0 1 7 0M12 20h.01" /></svg>
)

export const UtensilsIcon = (props: IconProps) => (
  <svg {...baseProps} {...props}><path d="M4 3v7a3 3 0 0 0 6 0V3M7 3v18M17 21V3a4 4 0 0 0-4 4v6h4" /></svg>
)

export const ParkingIcon = (props: IconProps) => (
  <svg {...baseProps} {...props}><circle cx="12" cy="12" r="9" /><path d="M10 17V7h3a3 3 0 0 1 0 6h-3" /></svg>
)

export const PoolIcon = (props: IconProps) => (
  <svg {...baseProps} {...props}><path d="M2 16c2 1.5 3.5 1.5 5 0s3.5-1.5 5 0 3.5 1.5 5 0 3.5-1.5 5 0M2 20c2 1.5 3.5 1.5 5 0s3.5-1.5 5 0 3.5 1.5 5 0 3.5-1.5 5 0M8 13V5a2 2 0 0 1 4 0M16 13V5a2 2 0 0 0-4 0M8 9h8" /></svg>
)

export const EyeIcon = (props: IconProps) => (
  <svg {...baseProps} {...props}><path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12Z" /><circle cx="12" cy="12" r="3" /></svg>
)

export const EyeOffIcon = (props: IconProps) => (
  <svg {...baseProps} {...props}><path d="M17.94 17.94A10.07 10.07 0 0 1 12 19c-6.5 0-10-7-10-7a18.5 18.5 0 0 1 5.06-5.94M9.9 4.24A9.12 9.12 0 0 1 12 4c6.5 0 10 7 10 7a18.5 18.5 0 0 1-2.16 3.19M1 1l22 22" /></svg>
)

export const FlagIcon = (props: IconProps) => (
  <svg {...baseProps} {...props}><path d="M4 22V4m0 0h13l-2 4 2 4H4" /></svg>
)

export const MapPinIcon = (props: IconProps) => (
  <svg {...baseProps} {...props}><path d="M20 10c0 6-8 12-8 12S4 16 4 10a8 8 0 0 1 16 0Z" /><circle cx="12" cy="10" r="3" /></svg>
)

export const FacebookIcon = (props: IconProps) => (
  <svg {...baseProps} fill="currentColor" stroke="none" {...props}><path d="M14 8V6.5c0-.7.3-1 1.1-1H17V2h-2.8C11.3 2 10 3.7 10 6.2V8H7.5v3.5H10V22h4V11.5h2.7L17 8z" /></svg>
)

export const TwitterIcon = (props: IconProps) => (
  <svg {...baseProps} fill="currentColor" stroke="none" {...props}><path d="M22 5.9c-.7.3-1.5.5-2.4.7.9-.5 1.5-1.3 1.8-2.3-.8.5-1.7.8-2.6 1a4.1 4.1 0 0 0-7 3.7A11.6 11.6 0 0 1 3.4 4.7a4.1 4.1 0 0 0 1.3 5.5c-.7 0-1.3-.2-1.9-.5 0 2 1.4 3.7 3.3 4.1-.6.2-1.2.2-1.8.1.5 1.6 2 2.8 3.8 2.8A8.2 8.2 0 0 1 2 18.4 11.6 11.6 0 0 0 8.3 20c7.5 0 11.7-6.3 11.7-11.7v-.5c.8-.6 1.5-1.3 2-1.9z" /></svg>
)

export const InstagramIcon = (props: IconProps) => (
  <svg {...baseProps} {...props}><rect x="3" y="3" width="18" height="18" rx="5" /><circle cx="12" cy="12" r="4" /><path d="M17.5 6.5h.01" /></svg>
)
