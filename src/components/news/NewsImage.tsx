import { ImageOff } from 'lucide-react'
import { useState } from 'react'

interface NewsImageProps {
  src: string | null
  /** Leave empty when the headline next to the image already describes it. */
  alt?: string
  /** Load right away. Only for the image at the top of a page. */
  priority?: boolean
  /** Styles the box. The photo always fills it. */
  className: string
}

/**
 * Article photo that fades in once loaded, with a placeholder when missing or
 * broken. It zooms slightly when a parent with the class `group` is hovered.
 */
export function NewsImage({ src, alt = '', priority = false, className }: NewsImageProps) {
  const [failedSrc, setFailedSrc] = useState<string>()
  const [loadedSrc, setLoadedSrc] = useState<string>()

  if (!src || src === failedSrc) {
    return (
      <div className={`grid place-items-center bg-line text-subtle ${className}`}>
        <ImageOff aria-hidden="true" className="size-8" />
      </div>
    )
  }
  return (
    <div className={`overflow-hidden bg-line ${className}`}>
      <img
        src={src}
        alt={alt}
        loading={priority ? 'eager' : 'lazy'}
        fetchPriority={priority ? 'high' : 'auto'}
        decoding="async"
        onLoad={() => setLoadedSrc(src)}
        onError={() => setFailedSrc(src)}
        className={`size-full object-cover transition duration-500 group-hover:scale-105 ${
          src === loadedSrc ? '' : 'opacity-0'
        }`}
      />
    </div>
  )
}
