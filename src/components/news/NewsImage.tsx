import { ImageOff } from 'lucide-react'
import { useState } from 'react'
import { getSizedImage, type ImageSize } from '@/utils/imageSize'

interface NewsImageProps {
  src: string | null
  /** Leave empty when the headline next to the image already describes it. */
  alt?: string
  /** Match this to the box. A large photo shows its small version while it loads. */
  size?: ImageSize
  /** Load right away. Only for the image at the top of a page. */
  priority?: boolean
  /** Called once the photo is there, or turned out to be broken. */
  onSettled?: () => void
  /** Styles the box. The photo always fills it. */
  className: string
}

/**
 * Article photo with a placeholder when missing or broken. It zooms slightly
 * when a parent with the class `group` is hovered.
 */
export function NewsImage({
  src,
  alt = '',
  size = 'card',
  priority = false,
  onSettled,
  className,
}: NewsImageProps) {
  const [failedSrc, setFailedSrc] = useState<string>()
  const [loadedSrc, setLoadedSrc] = useState<string>()
  const [previewedSrc, setPreviewedSrc] = useState<string>()

  if (!src || src === failedSrc) {
    return (
      <div className={`grid place-items-center bg-line text-subtle ${className}`}>
        <ImageOff aria-hidden="true" className="size-8" />
      </div>
    )
  }

  const sized = getSizedImage(src, size)
  const preview = getSizedImage(src, 'thumb')
  const hasPreview = size === 'large' && preview !== sized
  const loading = priority ? 'eager' : 'lazy'
  const fetchPriority = priority ? 'high' : 'auto'
  return (
    <div className={`grid grid-cols-1 grid-rows-1 overflow-hidden bg-line ${className}`}>
      {hasPreview && (
        <img
          src={preview}
          alt=""
          loading={loading}
          fetchPriority={fetchPriority}
          onLoad={() => setPreviewedSrc(src)}
          onError={() => setPreviewedSrc(src)}
          className="size-full object-cover transition [grid-area:1/1] duration-500 group-hover:scale-105"
        />
      )}
      <img
        // Waits for the preview: on a slow server the two would share its speed.
        src={hasPreview && src !== previewedSrc ? undefined : sized}
        alt={alt}
        loading={loading}
        fetchPriority={fetchPriority}
        decoding="async"
        onLoad={() => {
          setLoadedSrc(src)
          onSettled?.()
        }}
        onError={() => {
          setFailedSrc(src)
          onSettled?.()
        }}
        className={`size-full object-cover transition [grid-area:1/1] duration-500 group-hover:scale-105 ${
          hasPreview && src !== loadedSrc ? 'opacity-0' : ''
        }`}
      />
    </div>
  )
}
