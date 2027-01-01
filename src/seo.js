import { useHead } from '@unhead/vue'
import { instagramUrl } from './social.js'

export const SITE_URL = 'https://makerstoledo.es'
export const SITE_NAME = 'MAKERS Toledo'
export const DEFAULT_IMAGE = `${SITE_URL}/og-image.jpg`

export function useSeo({ title, description, path = '/', noindex = false }) {
  const canonical = `${SITE_URL}${path}`

  useHead({
    title,
    meta: [
      { name: 'description', content: description },
      ...(noindex ? [{ name: 'robots', content: 'noindex' }] : []),
      { property: 'og:title', content: title },
      { property: 'og:description', content: description },
      { property: 'og:url', content: canonical },
      { property: 'og:image', content: DEFAULT_IMAGE },
      { property: 'og:type', content: 'website' },
      { name: 'twitter:card', content: 'summary_large_image' },
      { name: 'twitter:title', content: title },
      { name: 'twitter:description', content: description },
      { name: 'twitter:image', content: DEFAULT_IMAGE },
    ],
    link: [{ rel: 'canonical', href: canonical }],
  })
}

export const organizationJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'NGO',
  name: SITE_NAME,
  legalName: 'MAKERS Agrupados para el Kacharreo, la Experimentación y el Reciclaje con fines Sociales Toledo',
  taxID: 'G05854260',
  url: SITE_URL,
  logo: `${SITE_URL}/logo.png`,
  sameAs: [instagramUrl],
  address: {
    '@type': 'PostalAddress',
    addressLocality: 'Toledo',
    addressRegion: 'Castilla-La Mancha',
    addressCountry: 'ES',
  },
}