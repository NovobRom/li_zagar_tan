'use client';

import { ArrowRight } from 'lucide-react';
import { useLanguage } from '@/app/context/LanguageContext';
import { TREATWELL_RATING, TREATWELL_REVIEW_COUNT } from '@/app/config/reviews';
import { trackBookingClick } from '@/app/lib/analytics';
import Image from 'next/image';
import { blurDataURL } from '@/app/lib/shimmer';

export default function AboutSection({ profilePhotoUrl }: { profilePhotoUrl: string | null }) {
  const { t } = useLanguage();

  const stats = [
    { value: t.about.experienceYears, label: t.about.experience },
    { value: t.about.clientsCount, label: t.about.clients },
    { value: `${TREATWELL_RATING} ★`, label: `Treatwell, ${TREATWELL_REVIEW_COUNT}` },
  ];

  return (
    <section id="about" className="py-14 sm:py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-12 gap-8 lg:gap-16 items-center">
          <div className="lg:col-span-5">
            <div className="aspect-[4/5] max-w-md mx-auto lg:max-w-none bg-sand rounded-2xl overflow-hidden relative">
              {profilePhotoUrl ? (
                <Image
                  src={profilePhotoUrl}
                  alt="Li Zagar"
                  fill
                  className="object-cover"
                  sizes="(max-width: 480px) 100vw, (max-width: 1023px) 448px, (max-width: 1280px) 42vw, 500px"
                  placeholder="blur"
                  blurDataURL={blurDataURL(400, 500)}
                />
              ) : (
                <div className="w-full h-full flex items-center justify-center font-display text-7xl text-bronze" aria-hidden="true">
                  L
                </div>
              )}
            </div>
          </div>

          <div className="lg:col-span-7">
            <h2 className="section-title text-ink">{t.about.title}</h2>
            <p className="mt-3 text-lg sm:text-xl text-bronze">{t.about.subtitle}</p>
            <p className="mt-6 text-ink-soft leading-relaxed text-base sm:text-lg max-w-[62ch] text-pretty">
              {t.about.description}
            </p>

            <dl className="mt-8 sm:mt-10 grid grid-cols-3 gap-4 sm:gap-8 border-t border-line pt-5 sm:pt-6">
              {stats.map((stat) => (
                <div key={stat.label} className="min-w-0 flex flex-col-reverse justify-end">
                  <dt className="mt-1 text-sm text-ink-soft">{stat.label}</dt>
                  <dd className="font-display text-2xl sm:text-4xl text-ink">{stat.value}</dd>
                </div>
              ))}
            </dl>

            <a
              href="#booking"
              onClick={() => trackBookingClick('about')}
              className="text-link mt-8 inline-flex items-center gap-2 py-1 text-lg"
            >
              {t.common.bookNow}
              <ArrowRight className="w-5 h-5" aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
