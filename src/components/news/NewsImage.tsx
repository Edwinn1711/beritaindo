import { ImageOff } from 'lucide-react'
import { useState } from 'react'

interface NewsImageProps {
  src: string | null
  /** Leave empty when the headline next to the image already describes it. */
  alt?: string
  /** Load right away. Only for the image at the top of a page. */
  priority?: boolean
  className: string
}

/** Article photo that fills its box, with a placeholder when missing or broken. */
export function NewsImage({ src, alt = '', priority = false, className }: NewsImageProps) {
  const [failedSrc, setFailedSrc] = useState<string>()

  if (!src || src === failedSrc) {
    return (
      <div className={`grid place-items-center bg-dark-50 text-dark-300 ${className}`}>
        <ImageOff aria-hidden="true" className="size-8" />
      </div>
    )
  }
  return (
    <img
      src={src}
      alt={alt}
      loading={priority ? 'eager' : 'lazy'}
      fetchPriority={priority ? 'high' : 'auto'}
      decoding="async"
      onError={() => setFailedSrc(src)}
      className={`bg-dark-50 object-cover ${className}`}
    />
  )
}
