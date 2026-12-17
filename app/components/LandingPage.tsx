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
import { getSafeHeroImage } from '@/app/lib/seo';

interface LandingPageProps {
  lang: Language;
}

export default async function LandingPage({ lang }: LandingPageProps) {
  const heroImageUrl = await getSafeHeroImage();

  return (
    <>
      <StructuredData lang={lang} />
      <Header />
      <main id="main-content">
        <HeroSection heroImageUrl={heroImageUrl} />
        <AboutSection />
        <GallerySection />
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
