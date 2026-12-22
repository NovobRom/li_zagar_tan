'use client';

import { Instagram, MapPin, Star } from 'lucide-react';
import { useLanguage } from '@/app/context/LanguageContext';
import { formatRating } from '@/app/config/reviews';
import { INSTAGRAM_URL, MAPS_URL } from '@/app/config/site';
import { formatPrice, keepRanges } from '@/app/lib/format';
import { trackBookingClick, trackInstagramClick, trackMapsClick } from '@/app/lib/analytics';
import Image from 'next/image';

export default function HeroSection({ heroImageUrl }: { heroImageUrl: string | null }) {
  const { language, t } = useLanguage();

  const features = [t.hero.features.duration, t.hero.features.professional, t.hero.features.natural];

  return (
    <section id="hero" className="bg-sand pt-16 sm:pt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-12 lg:py-16">
        <div className="flex flex-col lg:grid lg:grid-cols-12 gap-7 lg:gap-16 items-center">
          {/* Image - First on mobile */}
          <div className="relative w-full max-w-md mx-auto lg:max-w-none lg:order-last lg:col-span-5">
            <div className="aspect-[4/3] sm:aspect-[3/4] bg-line rounded-2xl overflow-hidden relative">
              {heroImageUrl ? (
                <Image
                  src={heroImageUrl}
                  alt={t.hero.imageAlt}
                  fill
                  className="object-cover"
                  sizes="(max-width: 480px) 100vw, (max-width: 1023px) 448px, (max-width: 1280px) 42vw, 500px"
                  priority
                />
              ) : (
                <div className="w-full h-full flex items-center justify-center text-ink-soft text-base font-medium">
                  {t.gallery.beforeAfter}
                </div>
              )}
            </div>
            <p className="absolute -bottom-px -left-px bg-sand rounded-tr-2xl pr-5 pt-3 sm:pr-7 sm:pt-4 flex items-baseline gap-2.5 text-ink">
              <span className="font-display text-2xl sm:text-4xl">
                {formatPrice(t.pricing.services.fullBody.price, language)}
              </span>
              <span className="text-sm sm:text-base text-ink-soft">{t.common.fullBody}</span>
            </p>
          </div>

          {/* Text Content */}
          <div className="w-full lg:col-span-7">
            <h1 className="font-display text-ink text-[2rem] sm:text-5xl lg:text-6xl xl:text-7xl leading-[1.08] tracking-[-0.015em] text-balance">
              {t.hero.title}
            </h1>
            <p className="mt-4 sm:mt-6 text-lg lg:text-xl text-ink-soft leading-relaxed max-w-[36ch] text-pretty">
              {keepRanges(t.hero.subtitle)}
            </p>

            <div className="mt-6 sm:mt-9 flex flex-col sm:flex-row sm:items-center gap-4 sm:gap-6">
              <a
                href="#booking"
                onClick={() => trackBookingClick('hero')}
                className="btn-primary sm:px-9 sm:py-4 text-lg"
              >
                {t.common.bookNow}
              </a>
              <p className="flex items-center justify-center gap-2 text-sm text-ink-soft">
                <span className="flex gap-0.5" aria-hidden="true">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-brand-gold-deep text-brand-gold-deep" />
                  ))}
                </span>
                {formatRating(t.common.rating)}
              </p>
            </div>

            <ul className="mt-8 sm:mt-12 grid sm:grid-cols-3 border-t border-line sm:gap-6">
              {features.map((feature) => (
                <li
                  key={feature}
                  className="py-3 sm:py-4 border-b border-line sm:border-b-0 text-base font-medium text-ink"
                >
                  {feature}
                </li>
              ))}
            </ul>

            <div className="mt-5 sm:mt-6 flex flex-wrap gap-x-7 gap-y-2 text-base">
              <a
                href={MAPS_URL}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => trackMapsClick('hero')}
                className="text-link inline-flex items-center gap-2 py-1"
                aria-label={`Google Maps: ${t.common.address}`}
              >
                <MapPin className="w-4 h-4 shrink-0" aria-hidden="true" />
                {t.common.address}
              </a>
              <a
                href={INSTAGRAM_URL}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => trackInstagramClick('hero')}
                className="text-link inline-flex items-center gap-2 py-1"
                aria-label={`Instagram: ${t.common.instagram}`}
              >
                <Instagram className="w-4 h-4 shrink-0" aria-hidden="true" />
                {t.common.instagram}
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
