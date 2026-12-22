import { TREATWELL_RATING, TREATWELL_REVIEW_COUNT_SCHEMA } from '@/app/config/reviews';
import { INSTAGRAM_URL, SITE_URL, TREATWELL_URL } from '@/app/config/site';
import { Language, translations } from '@/app/i18n';

interface StructuredDataProps {
  lang?: Language;
}

const MOBILE_SERVICE_NAMES: Record<Language, string> = {
  lt: 'Purškiamas įdegis su atvykimu į namus (Vilnius)',
  ru: 'Моментальный загар с выездом на дом (Вильнюс)',
  en: 'Mobile spray tan at your home (Vilnius)',
};

export default function StructuredData({ lang = 'lt' }: StructuredDataProps) {
  const t = translations[lang] || translations.lt;
  const pageUrl = lang === 'lt' ? SITE_URL : `${SITE_URL}/${lang}`;

  const services = [
    t.pricing.services.fullBody,
    t.pricing.services.halfBody,
    t.pricing.services.contouring,
    t.pricing.services.bioPeeling,
  ];

  const salonStructuredData = {
    '@context': 'https://schema.org',
    '@type': 'BeautySalon',
    name: 'Purškiamas įdegis by li_zagar_tan',
    image: `${SITE_URL}/opengraph-image.png`,
    '@id': `${SITE_URL}/#salon`,
    url: pageUrl,
    address: {
      '@type': 'PostalAddress',
      streetAddress: 'A. Goštauto g. 8-211',
      addressLocality: 'Vilnius',
      postalCode: '01108',
      addressCountry: 'LT',
    },
    geo: {
      '@type': 'GeoCoordinates',
      latitude: 54.6908,
      longitude: 25.2709,
    },
    areaServed: {
      '@type': 'City',
      name: 'Vilnius',
    },
    openingHoursSpecification: [
      {
        '@type': 'OpeningHoursSpecification',
        dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'],
        opens: '10:00',
        closes: '20:00',
      },
      {
        '@type': 'OpeningHoursSpecification',
        dayOfWeek: ['Saturday'],
        opens: '12:00',
        closes: '16:00',
      },
    ],
    sameAs: [INSTAGRAM_URL, TREATWELL_URL],
    priceRange: '€€',
    aggregateRating: {
      '@type': 'AggregateRating',
      ratingValue: TREATWELL_RATING,
      reviewCount: TREATWELL_REVIEW_COUNT_SCHEMA,
    },
    hasOfferCatalog: {
      '@type': 'OfferCatalog',
      name: t.pricing.title,
      itemListElement: [
        ...services.map((service) => ({
          '@type': 'Offer',
          price: service.price,
          priceCurrency: 'EUR',
          itemOffered: {
            '@type': 'Service',
            name: service.name,
            description: service.description,
          },
        })),
        {
          '@type': 'Offer',
          price: 60,
          priceCurrency: 'EUR',
          itemOffered: {
            '@type': 'Service',
            name: MOBILE_SERVICE_NAMES[lang],
            description: t.pricing.homeService,
          },
        },
      ],
    },
  };

  const faqStructuredData = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: t.faq.items.map((item) => ({
      '@type': 'Question',
      name: item.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: item.answer,
      },
    })),
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(salonStructuredData) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqStructuredData) }}
      />
    </>
  );
}
