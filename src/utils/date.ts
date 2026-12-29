const TIME_ZONE = 'Asia/Jakarta'

const shortDate = new Intl.DateTimeFormat('id-ID', {
  day: 'numeric',
  month: 'short',
  year: 'numeric',
  timeZone: TIME_ZONE,
})
const longDate = new Intl.DateTimeFormat('id-ID', { dateStyle: 'long', timeZone: TIME_ZONE })

/** "22 Jan 2024", or "22 Januari 2024" for the long style. */
export function formatDate(iso: string, style: 'short' | 'long' = 'short'): string {
  return (style === 'long' ? longDate : shortDate).format(new Date(iso))
}

const dateTime = new Intl.DateTimeFormat('id-ID', { dateStyle: 'medium', timeStyle: 'short' })

/** Date and time in the reader's own time zone, for things they wrote themselves. */
export function formatLocalDateTime(iso: string): string {
  return dateTime.format(new Date(iso))
}
