import Header from './Header';
import HeroSection from './HeroSection';
import AboutSection from './AboutSection';
import GallerySection from './GallerySection';
import SafetySection from './SafetySection';
import PreparationSection from './PreparationSection';
import TrainingSection from './TrainingSection';
import PricingSection from './PricingSection';
import ReviewsSection from './ReviewsSection';
import FaqSection from './FaqSection';
import BookingSection from './BookingSection';
import Footer from './Footer';
import StructuredData from './StructuredData';
import { Language } from '@/app/i18n';
import { getLandingData } from '@/app/lib/landing-data';

interface LandingPageProps {
  lang: Language;
}

export default async function LandingPage({ lang }: LandingPageProps) {
  const { heroImageUrl, profilePhotoUrl, photos } = await getLandingData(lang);

  return (
    <>
      <StructuredData lang={lang} />
      <Header />
      <main id="main-content" tabIndex={-1} className="outline-none">
        <HeroSection heroImageUrl={heroImageUrl} />
        <AboutSection profilePhotoUrl={profilePhotoUrl} />
        <GallerySection photos={photos} />
        <SafetySection />
        <PreparationSection />
        <TrainingSection />
        <PricingSection />
        <ReviewsSection />
        <FaqSection />
        <BookingSection />
      </main>
      <Footer />
    </>
  );
}
