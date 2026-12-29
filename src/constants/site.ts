export const SITE_NAME = 'BeritaIndo'
export const SITE_TAGLINE = 'Informasi Terpercaya, Indonesia Maju'

// The site has no accounts of its own yet, so these open each platform's home page.
export const SOCIAL_LINKS = [
  { id: 'youtube', label: 'YouTube', url: 'https://www.youtube.com/' },
  { id: 'instagram', label: 'Instagram', url: 'https://www.instagram.com/' },
  { id: 'facebook', label: 'Facebook', url: 'https://www.facebook.com/' },
] as const

export type SocialId = (typeof SOCIAL_LINKS)[number]['id']
