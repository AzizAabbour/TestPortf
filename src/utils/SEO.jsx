import { Helmet } from 'react-helmet-async'
import { siteConfig } from '../data/siteConfig'

const DEFAULT_IMAGE = `${siteConfig.domain}/og-image.png`

export default function SEO({
  title,
  description,
  keywords,
  image = DEFAULT_IMAGE,
  type = 'website',
  path = '/',
}) {
  const fullTitle = title || `${siteConfig.name} — Développeur Web & Mobile | UI/UX Designer`
  const fullDescription =
    description ||
    `Aziz Aabbour — Développeur Web & Mobile, Full Stack Developer, UI/UX Designer et Brand Designer basé au Maroc.`
  const url = `${siteConfig.domain}${path}`
  const keywordsStr =
    keywords ||
    'Aziz Aabbour, Développeur Web et Mobile, Développeur Full Stack Maroc, Développeur React.js, UI UX Designer Maroc'

  const personSchema = {
    '@context': 'https://schema.org',
    '@type': 'Person',
    name: siteConfig.name,
    jobTitle: `${siteConfig.profession}, UI/UX Designer, Brand Designer`,
    url: siteConfig.domain,
    email: siteConfig.email,
    address: {
      '@type': 'PostalAddress',
      addressCountry: 'MA',
      addressLocality: siteConfig.location,
    },
    knowsAbout: [
      'Développement Web',
      'Développement Mobile',
      'Full Stack Development',
      'React.js',
      'Laravel',
      'UI/UX Design',
      'Branding',
    ],
    sameAs: Object.values(siteConfig.social).filter(Boolean),
  }

  const serviceSchema = {
    '@context': 'https://schema.org',
    '@type': 'ProfessionalService',
    name: `${siteConfig.name} — Développeur Web & Mobile`,
    description: fullDescription,
    url: siteConfig.domain,
    areaServed: ['MA', 'DZ', 'TN', 'FR', 'Global'],
    priceRange: '$$',
    provider: {
      '@type': 'Person',
      name: siteConfig.name,
    },
  }

  return (
    <Helmet>
      <title>{fullTitle}</title>
      <meta name="description" content={fullDescription} />
      <meta name="keywords" content={keywordsStr} />
      <link rel="canonical" href={url} />

      {/* Open Graph */}
      <meta property="og:title" content={fullTitle} />
      <meta property="og:description" content={fullDescription} />
      <meta property="og:image" content={image} />
      <meta property="og:url" content={url} />
      <meta property="og:type" content={type} />
      <meta property="og:locale" content="fr_FR" />

      {/* Twitter */}
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={fullTitle} />
      <meta name="twitter:description" content={fullDescription} />
      <meta name="twitter:image" content={image} />

      {/* Structured data */}
      <script type="application/ld+json">{JSON.stringify(personSchema)}</script>
      <script type="application/ld+json">{JSON.stringify(serviceSchema)}</script>
    </Helmet>
  )
}
