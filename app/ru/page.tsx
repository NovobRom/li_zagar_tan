import LandingPage from '../components/LandingPage';
import { getLandingMetadata } from '../lib/seo';

export const metadata = getLandingMetadata('ru');

export default function RussianHomePage() {
  return <LandingPage lang="ru" />;
}
