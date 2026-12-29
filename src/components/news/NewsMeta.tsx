import { formatDate } from '@/utils/date'

// Each item draws its dot in its own left padding. The first item of every line
// starts outside the clipped box, so a wrapped line never shows a stray dot.
const ITEM =
  'relative pl-5 before:absolute before:top-1/2 before:left-2 before:size-1 before:-translate-y-1/2 before:rounded-full before:bg-gray-4'

export function NewsMeta({ label, publishedAt }: { label: string; publishedAt: string | null }) {
  return (
    <div className="overflow-hidden text-sm">
      <p className="-ml-5 flex flex-wrap">
        <span className={`${ITEM} font-semibold text-primary-700`}>{label}</span>
        {publishedAt && (
          <time dateTime={publishedAt} className={`${ITEM} text-dark-400`}>
            {formatDate(publishedAt)}
          </time>
        )}
      </p>
    </div>
  )
}
