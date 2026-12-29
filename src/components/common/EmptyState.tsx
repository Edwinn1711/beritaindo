import type { LucideIcon } from 'lucide-react'
import { Link } from 'react-router-dom'

interface EmptyStateProps {
  icon: LucideIcon
  title: string
  text: string
}

export function EmptyState({ icon: Icon, title, text }: EmptyStateProps) {
  return (
    <div className="flex flex-col items-center py-16 text-center">
      <Icon aria-hidden="true" className="size-14 text-primary-500" />
      <h2 className="mt-4 text-section text-ink">{title}</h2>
      <p className="mt-2 max-w-md text-muted">{text}</p>
      <Link
        to="/"
        className="mt-6 rounded-lg border border-primary-500 px-6 py-2.5 font-medium text-link transition-colors hover:bg-tint"
      >
        Kembali ke Beranda
      </Link>
    </div>
  )
}
