import type { Metadata } from 'next';
import { getHeroImage } from '@/app/actions/settings';
import { SITE_URL } from '@/app/config/site';
import { Language } from '@/app/i18n';

const metadataByLanguage: Record<
  Language,
  {
    title: string;
    description: string;
    keywords: string;
    locale: string;
  }
> = {
  lt: {
    title: 'li_zagar_tan | Purškiamas įdegis Vilniuje',
    description:
      'Profesionalus purškiamas įdegis Vilniuje (spray tan). Saugi alternatyva soliariumui — natūralus rezultatas per 20 minučių, išlieka 7–10 dienų. Registracija per Treatwell.',
    keywords:
      'purškiamas įdegis, purškiamas įdegis Vilniuje, momentinis įdegis, saugi alternatyva soliariumui, spray tan Vilnius, li_zagar_tan, li-zagar-tan, lizagartan',
    locale: 'lt_LT',
  },
  ru: {
    title: 'li_zagar_tan | Моментальный загар в Вильнюсе',
    description:
      'Профессиональный моментальный эко-загар в Вильнюсе. Безопасная альтернатива солярию — натуральный оттенок за 20 минут, держится 7–10 дней. Онлайн-запись через Treatwell.',
    keywords:
      'моментальный загар Вильнюс, экозагар Вильнюс, тростниковый загар Вильнюс, альтернатива солярию Вильнюс, spray tan Vilnius, li_zagar_tan, лизагартан',
    locale: 'ru_RU',
  },
  en: {
    title: 'li_zagar_tan | Spray Tan in Vilnius',
    description:
      'Professional spray tan in Vilnius. Safe, UV-free alternative to tanning beds — natural glow in 20 minutes, lasting 7–10 days. Book online via Treatwell.',
    keywords:
      'spray tan Vilnius, airbrush tan Vilnius, safe tanning Vilnius, mobile spray tan Vilnius, organic spray tan Lithuania, li_zagar_tan, lizagartan',
    locale: 'en_GB',
  },
};

export function getLandingMetadata(lang: Language): Metadata {
  const entry = metadataByLanguage[lang] || metadataByLanguage.lt;
  const canonicalPath = lang === 'lt' ? '/' : `/${lang}`;
  const fullUrl = lang === 'lt' ? SITE_URL : `${SITE_URL}${canonicalPath}`;

  return {
    title: entry.title,
    description: entry.description,
    keywords: entry.keywords,
    metadataBase: new URL(SITE_URL),
    alternates: {
      canonical: canonicalPath,
      languages: {
        lt: '/',
        en: '/en',
        ru: '/ru',
        'x-default': '/',
      },
    },
    openGraph: {
      title: entry.title,
      description: entry.description,
      url: fullUrl,
      locale: entry.locale,
      type: 'website',
      images: [{ url: '/opengraph-image.png', width: 1200, height: 630 }],
    },
    twitter: {
      card: 'summary_large_image',
      title: entry.title,
      description: entry.description,
      images: ['/opengraph-image.png'],
    },
    verification: {
      google: 'rJgAur9VJpeBY4EuOZf1U41F4dehA65a37L_5nPXuV8',
    },
  };
}

export async function getSafeHeroImage(): Promise<string | null> {
  if (!process.env.NEXT_PUBLIC_SUPABASE_URL || !process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY) {
    return null;
  }

  try {
    return await getHeroImage();
  } catch {
    return null;
  }
}
