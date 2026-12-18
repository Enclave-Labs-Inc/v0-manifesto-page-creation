// One source for the site's identity: the canonical host, names and the Organization/WebSite
// JSON-LD every page can point at by @id. "Enclave" alone collides with other companies, so the
// structured data always pairs it with Enclave Labs and the air-gapped category.

export const SITE = {
  url: (process.env.NEXT_PUBLIC_SITE_URL ?? 'https://www.getenclave.ai').replace(/\/$/, ''),
  name: 'Enclave',
  legalName: 'Enclave Labs, Inc.',
  description:
    'Enclave Labs builds frontier AI for the air-gapped economy: cited answers for defense, finance and healthcare on infrastructure you own.',
  email: 'contact@getenclave.ai',
  github: 'https://github.com/Enclave-Labs-Inc',
  linkedin: 'https://www.linkedin.com/company/enclavelabs',
  x: 'https://x.com/enclavelabsai',
  ontosRepo: 'https://github.com/Enclave-Labs-Inc/Ontos',
}

export const ORG_ID = `${SITE.url}/#org`
export const WEBSITE_ID = `${SITE.url}/#website`
export const FOUNDER_ID = `${SITE.url}/#founder`

export const organizationJsonLd = {
  '@type': 'Organization',
  '@id': ORG_ID,
  name: SITE.legalName,
  alternateName: ['Enclave', 'Enclave Labs'],
  legalName: SITE.legalName,
  url: SITE.url,
  logo: {
    '@type': 'ImageObject',
    url: `${SITE.url}/enclave_icon_dark_preview.png`,
    width: 800,
    height: 800,
  },
  description:
    'Enclave Labs builds frontier-grade AI for defense, finance and healthcare that runs on infrastructure the customer owns, up to fully air-gapped. Every answer is cited, and permissions are enforced before search.',
  slogan: 'Frontier AI for the air-gapped economy',
  email: SITE.email,
  contactPoint: {
    '@type': 'ContactPoint',
    contactType: 'sales',
    email: SITE.email,
  },
  founder: {
    '@type': 'Person',
    '@id': FOUNDER_ID,
    name: 'Shashank Bhardwaj',
    sameAs: ['https://www.linkedin.com/in/shashank-bhardwaj-1a92b9213/'],
  },
  sameAs: [SITE.linkedin, SITE.x, SITE.github],
  knowsAbout: [
    'Air-gapped AI',
    'On-premises AI deployment',
    'Knowledge graphs',
    'Retrieval-augmented generation',
    'Permission-aware retrieval',
  ],
}

export const websiteJsonLd = {
  '@type': 'WebSite',
  '@id': WEBSITE_ID,
  url: SITE.url,
  name: SITE.name,
  alternateName: 'Enclave Labs',
  description: SITE.description,
  inLanguage: 'en-US',
  publisher: { '@id': ORG_ID },
}

export const siteJsonLdGraph = {
  '@context': 'https://schema.org',
  '@graph': [organizationJsonLd, websiteJsonLd],
}
