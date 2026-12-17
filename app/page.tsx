import { permanentRedirect } from 'next/navigation';
import LandingPage from './components/LandingPage';
import { getLandingMetadata } from './lib/seo';

export const metadata = getLandingMetadata('lt');

interface HomePageProps {
  searchParams: Promise<{ lang?: string }>;
}

export default async function Home({ searchParams }: HomePageProps) {
  const params = await searchParams;

  if (params.lang === 'en') {
    permanentRedirect('/en');
  }
  if (params.lang === 'ru') {
    permanentRedirect('/ru');
  }
  if (params.lang === 'lt') {
    permanentRedirect('/');
  }

  return <LandingPage lang="lt" />;
}
