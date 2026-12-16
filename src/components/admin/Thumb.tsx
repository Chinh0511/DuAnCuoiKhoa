interface ThumbProps {
  src: string
  alt: string
}

const Thumb = ({ src, alt }: ThumbProps) =>
  src ? (
    <img src={src} alt={alt} loading="lazy" className="h-12 w-16 rounded-lg bg-soft object-cover" />
  ) : (
    <span className="flex h-12 w-16 items-center justify-center rounded-lg bg-soft text-xs text-muted">No img</span>
  )

export default Thumb
