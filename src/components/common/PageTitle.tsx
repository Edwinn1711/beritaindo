import { SITE_NAME } from '@/constants/site'

/** Sets the browser tab title. React hoists <title> into the document head. */
export function PageTitle({ title }: { title?: string }) {
  return <title>{title ? `${title} | ${SITE_NAME}` : SITE_NAME}</title>
}
