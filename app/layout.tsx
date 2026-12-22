import type { Metadata } from 'next';
import { Geist, Geist_Mono, Tenor_Sans } from 'next/font/google';
import { cookies, headers } from 'next/headers';
import Script from 'next/script';
import './globals.css';
import { LanguageProvider } from './context/LanguageContext';
import CookieConsent from './components/CookieConsent';
import GoogleAnalyticsWrapper from './components/GoogleAnalyticsWrapper';
import { Language } from './i18n';
import { getLandingMetadata } from './lib/seo';

const geistSans = Geist({
  variable: '--font-geist-sans',
  subsets: ['latin'],
});

const geistMono = Geist_Mono({
  variable: '--font-geist-mono',
  subsets: ['latin'],
});

const tenorSans = Tenor_Sans({
  variable: '--font-tenor',
  weight: '400',
  subsets: ['latin', 'latin-ext', 'cyrillic'],
});

function isValidLanguage(value: string | null | undefined): value is Language {
  return value === 'lt' || value === 'ru' || value === 'en';
}

export async function generateMetadata(): Promise<Metadata> {
  const headerStore = await headers();
  const routeLocale = headerStore.get('x-locale');
  const cookieStore = await cookies();
  const cookieLang = cookieStore.get('language')?.value;

  const lang: Language = isValidLanguage(routeLocale)
    ? routeLocale
    : isValidLanguage(cookieLang)
      ? cookieLang
      : 'lt';

  return getLandingMetadata(lang);
}

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const headerStore = await headers();
  const routeLocale = headerStore.get('x-locale');
  const cookieStore = await cookies();
  const cookieLang = cookieStore.get('language')?.value;

  const lang: Language = isValidLanguage(routeLocale)
    ? routeLocale
    : isValidLanguage(cookieLang)
      ? cookieLang
      : 'lt';

  return (
    <html lang={lang}>
      <body className={`${geistSans.variable} ${geistMono.variable} ${tenorSans.variable} antialiased`}>
        <LanguageProvider defaultLanguage={lang}>
          {children}
          <CookieConsent />
        </LanguageProvider>

        {/* Google Analytics & Meta Pixel — load only after cookie consent */}
        <GoogleAnalyticsWrapper />
        <Script src="/_vercel/insights/script.js" strategy="afterInteractive" />
      </body>
    </html>
  );
}
