import { useState, type ReactNode } from 'react'

interface SafeImageProps {
  src?: string
  alt: string
  className?: string
  loading?: 'lazy' | 'eager'
  fallback?: ReactNode
}

const SafeImage = ({ src, alt, className = '', loading = 'lazy', fallback }: SafeImageProps) => {
  const [failedSrc, setFailedSrc] = useState('')
  if (!src || failedSrc === src) {
    return <div role="img" aria-label={alt} className={`bg-soft ${className}`}>{fallback}</div>
  }
  return <img src={src} alt={alt} loading={loading} className={className} onError={() => setFailedSrc(src)} />
}

export default SafeImage
