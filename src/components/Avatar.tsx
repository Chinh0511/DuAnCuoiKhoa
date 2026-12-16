import { UserIcon } from './Icons'

interface AvatarProps {
  src?: string
  name?: string
  className?: string
}

const Avatar = ({ src, name = '', className = 'h-8 w-8' }: AvatarProps) =>
  src ? (
    <img src={src} alt={name} className={`${className} shrink-0 rounded-full object-cover`} />
  ) : (
    <span className={`${className} flex shrink-0 items-center justify-center rounded-full bg-muted text-white`}>
      {name ? <span className="font-semibold uppercase">{name.charAt(0)}</span> : <UserIcon />}
    </span>
  )

export default Avatar
