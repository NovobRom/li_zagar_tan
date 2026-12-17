import LandingPage from '../components/LandingPage';
import { getLandingMetadata } from '../lib/seo';

export const metadata = getLandingMetadata('en');

export default function EnglishHomePage() {
  return <LandingPage lang="en" />;
}
