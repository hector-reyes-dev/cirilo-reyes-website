import { address, brand, contact, hours, pageSeo, services, whatsappPhone } from './home';
import type { ServicePage } from './home';
import { GUIDES_DATE, guides, guidesIndex, guideUrl } from './guides';
import type { Guide } from './guides';

const SITE = 'https://ciriloreyes.com/';
const BUSINESS_ID = `${SITE}#negocio`;
const PERSON_ID = `${SITE}#cirilo-reyes`;
const OG_IMAGE = `${SITE}og-image.png`;
const email = contact.items.find((item) => item.label === 'Correo electrónico')?.value;

export const jsonLd = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'AccountingService',
      '@id': BUSINESS_ID,
      name: brand.name,
      url: SITE,
      image: OG_IMAGE,
      telephone: whatsappPhone,
      email,
      description: pageSeo.description,
      address: {
        '@type': 'PostalAddress',
        addressLocality: address.locality,
        addressRegion: address.region,
        addressCountry: address.country
      },
      openingHoursSpecification: {
        '@type': 'OpeningHoursSpecification',
        dayOfWeek: hours.days,
        opens: hours.opens,
        closes: hours.closes
      },
      areaServed: [
        { '@type': 'City', name: address.locality },
        { '@type': 'AdministrativeArea', name: address.region }
      ],
      hasOfferCatalog: {
        '@type': 'OfferCatalog',
        name: 'Servicios',
        itemListElement: services.map((service) => ({
          '@type': 'Offer',
          itemOffered: { '@type': 'Service', name: service.title, description: service.description }
        }))
      }
    },
    {
      '@type': 'Person',
      '@id': PERSON_ID,
      name: brand.shortName,
      jobTitle: 'Contador Público',
      description: 'Pasante en Derecho',
      url: SITE,
      worksFor: { '@id': BUSINESS_ID }
    }
  ]
};

export const servicePageUrl = (page: ServicePage) => `${SITE}servicios/${page.slug}/`;

export function serviceJsonLd(page: ServicePage) {
  const name = services[page.serviceIndex]?.title ?? page.h1;
  const url = servicePageUrl(page);

  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Service',
        name,
        description: page.intro,
        provider: { '@id': BUSINESS_ID },
        areaServed: [
          { '@type': 'City', name: address.locality },
          { '@type': 'AdministrativeArea', name: address.region }
        ],
        url
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Inicio', item: SITE },
          { '@type': 'ListItem', position: 2, name, item: url }
        ]
      }
    ]
  };
}

const absolute = (path: string) => new URL(path, SITE).href;

export const guidePageUrl = (guide: Guide) => absolute(guideUrl(guide.slug));
export const guidesIndexUrl = absolute(`${guidesIndex.slug}/`);

export function guideJsonLd(guide: Guide) {
  const url = guidePageUrl(guide);

  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Article',
        headline: guide.h1,
        description: guide.metaDescription,
        url,
        mainEntityOfPage: { '@type': 'WebPage', '@id': url },
        datePublished: GUIDES_DATE,
        dateModified: GUIDES_DATE,
        inLanguage: 'es-MX',
        image: OG_IMAGE,
        author: { '@type': 'Person', '@id': PERSON_ID, name: brand.shortName },
        publisher: { '@type': 'AccountingService', '@id': BUSINESS_ID, name: brand.name }
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Inicio', item: SITE },
          { '@type': 'ListItem', position: 2, name: 'Guías', item: guidesIndexUrl },
          { '@type': 'ListItem', position: 3, name: guide.h1, item: url }
        ]
      }
    ]
  };
}

export function guidesIndexJsonLd() {
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'CollectionPage',
        name: guidesIndex.h1,
        description: guidesIndex.metaDescription,
        url: guidesIndexUrl,
        inLanguage: 'es-MX',
        publisher: { '@id': BUSINESS_ID },
        mainEntity: {
          '@type': 'ItemList',
          itemListElement: guides.map((guide, index) => ({
            '@type': 'ListItem',
            position: index + 1,
            name: guide.h1,
            url: guidePageUrl(guide)
          }))
        }
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Inicio', item: SITE },
          { '@type': 'ListItem', position: 2, name: 'Guías', item: guidesIndexUrl }
        ]
      }
    ]
  };
}
