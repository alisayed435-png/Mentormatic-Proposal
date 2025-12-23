/**
 * SEO utilities and metadata types
 * @module seo
 */

/**
 * Page metadata interface
 */
export interface PageMeta {
  /** Page title (will be appended with site name) */
  title: string;
  /** Meta description */
  description: string;
  /** Canonical URL path (relative) */
  canonical?: string;
  /** OG image path (relative to public) */
  ogImage?: string;
  /** Page type for OG */
  ogType?: 'website' | 'article';
  /** Robots directive */
  robots?: string;
  /** Additional structured data */
  jsonLd?: object;
}

/**
 * Site-wide constants
 */
export const SITE = {
  name: 'Mentormatic',
  tagline: 'AI-Powered Mentor Matching for Founders',
  url: 'https://mentormatic.io',
  defaultDescription:
    'Connect with vetted mentors who understand your startup journey. AI-powered matching to find the perfect mentor for early-stage founders.',
  twitterHandle: '@mentormatic',
} as const;

/**
 * Generate full page title
 * 
 * @param pageTitle - The page-specific title
 * @returns Full title with site name
 * 
 * @example
 * ```ts
 * getFullTitle('Pricing'); // 'Pricing | Mentormatic'
 * getFullTitle(''); // 'Mentormatic - AI-Powered Mentor Matching'
 * ```
 */
export function getFullTitle(pageTitle: string): string {
  if (!pageTitle) {
    return `${SITE.name} - AI-Powered Mentor Matching`;
  }
  return `${pageTitle} | ${SITE.name}`;
}

/**
 * Generate canonical URL
 * 
 * @param path - Relative path
 * @returns Full canonical URL
 */
export function getCanonicalUrl(path: string): string {
  const cleanPath = path.startsWith('/') ? path : `/${path}`;
  return `${SITE.url}${cleanPath}`;
}

/**
 * Organization structured data for homepage
 */
export const organizationSchema = {
  '@context': 'https://schema.org',
  '@type': 'Organization',
  name: SITE.name,
  url: SITE.url,
  description: SITE.defaultDescription,
  logo: `${SITE.url}/logo.svg`,
  sameAs: [
    'https://twitter.com/mentormatic',
    'https://linkedin.com/company/mentormatic',
  ],
  contactPoint: {
    '@type': 'ContactPoint',
    contactType: 'customer support',
    email: 'support@mentormatic.io',
  },
};

/**
 * WebSite structured data for homepage
 */
export const websiteSchema = {
  '@context': 'https://schema.org',
  '@type': 'WebSite',
  name: SITE.name,
  url: SITE.url,
  description: SITE.defaultDescription,
  potentialAction: {
    '@type': 'SearchAction',
    target: {
      '@type': 'EntryPoint',
      urlTemplate: `${SITE.url}/mentors?search={search_term_string}`,
    },
    'query-input': 'required name=search_term_string',
  },
};

/**
 * Generate breadcrumb structured data
 * 
 * @param items - Array of breadcrumb items
 * @returns BreadcrumbList schema
 */
export function getBreadcrumbSchema(
  items: Array<{ name: string; url: string }>
): object {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: item.name,
      item: item.url,
    })),
  };
}
