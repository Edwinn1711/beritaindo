import { SITE_NAME } from '@/constants/site'

/** The mark uses currentColor so the header and footer can recolor it. */
export function Logo({ size = 'md' }: { size?: 'md' | 'lg' }) {
  return (
    <span className={`flex items-center ${size === 'lg' ? 'gap-4' : 'gap-2.5'}`}>
      <svg
        aria-hidden="true"
        viewBox="0 0 32 32"
        className={size === 'lg' ? 'size-14' : 'size-9 xl:size-10'}
        fill="none"
        stroke="currentColor"
        strokeWidth="3"
        strokeLinejoin="round"
      >
        <path d="M8 4h11a6 6 0 0 1 0 12H8zm0 12h13a6 6 0 0 1 0 12H8z" />
        <path d="M2.5 10H15M2.5 22H15" strokeLinecap="round" />
      </svg>
      <span
        className={`font-heading font-extrabold ${size === 'lg' ? 'text-[2rem] leading-none' : 'text-xl text-(--logo-text)'}`}
      >
        {SITE_NAME}
      </span>
    </span>
  )
}
