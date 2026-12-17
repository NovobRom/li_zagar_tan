import { MetadataRoute } from 'next';
import { SITE_URL } from './config/site';

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  const languageAlternates = {
    languages: {
      lt: SITE_URL,
      en: `${SITE_URL}/en`,
      ru: `${SITE_URL}/ru`,
    },
  };

  return [
    {
      url: SITE_URL,
      lastModified: now,
      changeFrequency: 'weekly',
      priority: 1,
      alternates: languageAlternates,
    },
    {
      url: `${SITE_URL}/en`,
      lastModified: now,
      changeFrequency: 'weekly',
      priority: 0.9,
      alternates: languageAlternates,
    },
    {
      url: `${SITE_URL}/ru`,
      lastModified: now,
      changeFrequency: 'weekly',
      priority: 0.9,
      alternates: languageAlternates,
    },
    {
      url: `${SITE_URL}/privacy`,
      lastModified: now,
      changeFrequency: 'monthly',
      priority: 0.3,
    },
  ];
}
