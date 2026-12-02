import { address, brand, contact, hours, pageSeo, services, whatsappPhone } from './home';
import type { ServicePage } from './home';

const SITE = 'https://ciriloreyes.com/';
const BUSINESS_ID = `${SITE}#negocio`;
const email = contact.items.find((item) => item.label === 'Correo electrónico')?.value;

export const jsonLd = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'AccountingService',
      '@id': BUSINESS_ID,
      name: brand.name,
      url: SITE,
      image: `${SITE}og-image.png`,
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
      '@id': `${SITE}#cirilo-reyes`,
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
