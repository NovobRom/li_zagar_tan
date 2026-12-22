'use client';

import { Sparkles, Clock, Shield } from 'lucide-react';
import { useLanguage } from '@/app/context/LanguageContext';
import { formatRating } from '@/app/config/reviews';
import { INSTAGRAM_URL, MAPS_URL } from '@/app/config/site';
import { formatPrice } from '@/app/lib/format';
import { trackBookingClick, trackInstagramClick, trackMapsClick } from '@/app/lib/analytics';
import Image from 'next/image';

export default function HeroSection({ heroImageUrl }: { heroImageUrl: string | null }) {
  const { language, t } = useLanguage();

  const features = [
    { icon: Clock, text: t.hero.features.duration },
    { icon: Shield, text: t.hero.features.professional },
    { icon: Sparkles, text: t.hero.features.natural },
  ];

  return (
    <section id="hero" className="min-h-screen bg-gradient-to-br from-amber-50 via-orange-50 to-amber-100 pt-16 sm:pt-20">
      <div className="py-6 sm:py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col lg:grid lg:grid-cols-2 gap-6 lg:gap-12 items-center">

            {/* Image - First on mobile */}
            <div className="relative w-full max-w-md mx-auto lg:max-w-none lg:order-last">
              <div className="aspect-[4/3] sm:aspect-[3/4] bg-gradient-to-br from-amber-200 to-orange-300 rounded-2xl sm:rounded-3xl shadow-xl overflow-hidden relative">
                {heroImageUrl ? (
                  <Image
                    src={heroImageUrl}
                    alt={t.hero.imageAlt}
                    fill
                    className="object-cover"
                    sizes="(max-width: 480px) 100vw, (max-width: 1023px) 448px, (max-width: 1280px) 50vw, 616px"
                    priority
                  />
                ) : (
                  <div className="w-full h-full flex items-center justify-center text-white/50 text-base font-medium">
                    {t.gallery.beforeAfter}
                  </div>
                )}
              </div>
              {/* Floating badge - Visible on mobile and desktop */}
              <div className="block absolute -bottom-3 right-3 sm:-bottom-4 sm:right-4 lg:-bottom-6 lg:-right-6 bg-white rounded-xl sm:rounded-2xl shadow-lg px-3 py-2 sm:p-5 rotate-2 sm:rotate-3 hover:rotate-0 transition-transform">
                <div className="text-center">
                  <div className="text-lg sm:text-2xl font-bold text-amber-700">
                    {formatPrice(t.pricing.services.fullBody.price, language)}
                  </div>
                  <div className="text-[11px] sm:text-sm text-gray-600">{t.common.fullBody}</div>
                </div>
              </div>
            </div>

            {/* Text Content */}
            <div className="space-y-5 sm:space-y-6 text-center lg:text-left">
              <div className="space-y-3">
                <h1 className="text-2xl sm:text-4xl lg:text-5xl xl:text-6xl font-bold leading-tight">
                  <span className="bg-gradient-to-r from-amber-700 via-brand-copper to-orange-700 bg-clip-text text-transparent">
                    {t.hero.title}
                  </span>
                </h1>
                <p className="text-base sm:text-lg lg:text-xl text-ink-soft leading-relaxed">
                  {t.hero.subtitle}
                </p>
              </div>

              {/* Features - plain wrapping list on mobile, cards from sm */}
              <div className="flex flex-wrap justify-center gap-x-3 gap-y-1.5 sm:grid sm:grid-cols-3 sm:gap-4">
                {features.map((feature, index) => {
                  const Icon = feature.icon;
                  return (
                    <div
                      key={index}
                      className="flex items-center gap-1 sm:flex-col sm:gap-2 sm:text-center sm:p-4 lg:px-2 xl:px-4 sm:bg-white/60 sm:backdrop-blur-sm sm:rounded-2xl sm:shadow-sm"
                    >
                      <Icon className="w-4 h-4 sm:w-7 sm:h-7 text-brand-gold flex-shrink-0" aria-hidden="true" />
                      <span className="text-xs sm:text-sm lg:text-xs xl:text-sm font-medium text-gray-700 leading-tight">
                        {feature.text}
                      </span>
                    </div>
                  );
                })}
              </div>

              {/* CTA Button */}
              <div className="space-y-3">
                <a
                  href="#booking"
                  onClick={() => trackBookingClick('hero')}
                  className="inline-block w-full sm:w-auto px-6 py-3 sm:py-4 bg-gradient-to-r from-amber-500 via-brand-gold to-orange-500 hover:from-amber-600 hover:to-orange-600 text-ink text-base sm:text-lg font-semibold rounded-full shadow-lg active:scale-[0.98] transition-all duration-200 text-center"
                >
                  {t.common.bookNow}
                </a>
                <p className="text-sm text-gray-600 flex items-center justify-center lg:justify-start gap-2">
                  <span className="text-brand-gold" aria-hidden="true">★★★★★</span>
                  <span className="text-xs sm:text-sm">{formatRating(t.common.rating)}</span>
                </p>
              </div>

              {/* Contact Info */}
              <div className="pt-4 border-t border-gray-200 space-y-1.5 text-sm">
                <a
                  href={MAPS_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => trackMapsClick('hero')}
                  className="text-gray-600 hover:text-amber-700 transition-colors inline-flex items-center gap-1"
                  aria-label={`Google Maps: ${t.common.address}`}
                >
                  📍 <span className="underline underline-offset-2">{t.common.address}</span>
                </a>
                <p className="text-gray-600">
                  📸{' '}
                  <a
                    href={INSTAGRAM_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => trackInstagramClick('hero')}
                    className="text-amber-700 font-medium"
                    aria-label={`Instagram: ${t.common.instagram}`}
                  >
                    {t.common.instagram}
                  </a>
                </p>
              </div>

              {/* Procedure Description */}
              <p className="text-ink-soft leading-relaxed text-sm sm:text-base">
                {t.about.procedureDescription}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
