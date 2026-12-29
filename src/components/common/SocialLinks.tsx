import type { ReactNode } from 'react'
import { SOCIAL_LINKS, type SocialId } from '@/constants/site'

// Lucide no longer ships brand icons.
const ICONS: Record<SocialId, ReactNode> = {
  youtube: (
    <path
      fill="currentColor"
      fillRule="evenodd"
      d="M6 4.5h12a4 4 0 0 1 4 4v7a4 4 0 0 1-4 4H6a4 4 0 0 1-4-4v-7a4 4 0 0 1 4-4Zm4 4v7l6-3.5-6-3.5Z"
    />
  ),
  instagram: (
    <g fill="none" stroke="currentColor" strokeWidth="2">
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17" cy="7" r="0.5" />
    </g>
  ),
  facebook: (
    <path
      fill="currentColor"
      d="M12 2a10 10 0 0 0-1.6 19.9v-7H7.9V12h2.5V9.8c0-2.5 1.5-3.9 3.8-3.9 1.1 0 2.2.2 2.2.2v2.5h-1.2c-1.3 0-1.6.8-1.6 1.6V12h2.7l-.4 2.9h-2.3v7A10 10 0 0 0 12 2Z"
    />
  ),
}

export function SocialLinks() {
  return (
    <ul className="flex gap-6">
      {SOCIAL_LINKS.map(({ id, label, url }) => (
        <li key={id}>
          <a
            href={url}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`${label} (tab baru)`}
            className="grid size-10 place-items-center rounded-[10px] bg-gray-5 text-gray-1 transition-colors hover:bg-white"
          >
            <svg aria-hidden="true" viewBox="0 0 24 24" className="size-6">
              {ICONS[id]}
            </svg>
          </a>
        </li>
      ))}
    </ul>
  )
}
