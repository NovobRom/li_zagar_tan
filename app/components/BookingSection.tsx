'use client';

import { useEffect, useRef } from 'react';
import { Sparkles, ExternalLink, MessageCircle } from 'lucide-react';
import { useLanguage } from '@/app/context/LanguageContext';
import { TREATWELL_RATING, TREATWELL_REVIEW_COUNT } from '@/app/config/reviews';
import { INSTAGRAM_URL, TREATWELL_URL } from '@/app/config/site';
import {
  trackBookingWidgetView,
  trackInstagramClick,
  trackTreatwellClick,
} from '@/app/lib/analytics';
import TreatwellWidget from './TreatwellWidget';

export default function BookingSection() {
  const { t } = useLanguage();
  const sectionRef = useRef<HTMLElement | null>(null);
  const trackedRef = useRef(false);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el || typeof IntersectionObserver === 'undefined') return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting && !trackedRef.current) {
          trackedRef.current = true;
          trackBookingWidgetView();
          observer.disconnect();
        }
      },
      { threshold: 0.25 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="booking"
      className="py-12 sm:py-20 bg-gradient-to-br from-amber-600 via-[#fbbf5d] to-orange-600 overflow-x-hidden"
    >
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-8">
          <div className="mb-6">
            <div className="inline-flex items-center justify-center w-14 h-14 sm:w-16 sm:h-16 bg-white/20 rounded-full backdrop-blur-sm">
              <Sparkles className="w-7 h-7 sm:w-8 sm:h-8 text-white" aria-hidden="true" />
            </div>
          </div>

          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-white mb-3">
            {t.booking.title}
          </h2>

          <p className="text-base sm:text-lg text-white/90 max-w-xl mx-auto">
            {t.booking.subtitle}
          </p>
        </div>

        {/* Treatwell Widget */}
        <div className="w-full max-w-full min-w-0">
          <TreatwellWidget />
        </div>

        {/* Direct fallback & Instagram DM text option */}
        <div className="mt-6 flex flex-col items-center gap-3 text-center">
          <p className="text-white/90 text-xs sm:text-sm">
            {t.booking.directLinkNote}
          </p>
          <a
            href={TREATWELL_URL}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => trackTreatwellClick('booking_direct_link')}
            className="inline-flex items-center gap-2 px-5 py-2.5 bg-white text-amber-700 font-semibold rounded-full text-sm shadow-md hover:bg-amber-50 transition-colors"
          >
            {t.booking.cta}
            <ExternalLink className="w-4 h-4" aria-hidden="true" />
          </a>

          <p className="mt-2 text-white/90 text-xs sm:text-sm max-w-xl">
            {t.booking.dmNote}{' '}
            <a
              href={INSTAGRAM_URL}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => trackInstagramClick('booking_dm')}
              className="inline-flex items-center gap-1 font-semibold underline underline-offset-2 text-white hover:text-amber-100"
            >
              <MessageCircle className="w-3.5 h-3.5" aria-hidden="true" />
              {t.common.instagram}
            </a>
          </p>
        </div>

        {/* Trust badges */}
        <div className="mt-8 flex flex-wrap items-center justify-center gap-4 sm:gap-8 text-white/85 text-sm sm:text-base">
          <div className="flex items-center gap-2">
            <svg className="w-4 h-4 sm:w-5 sm:h-5" fill="currentColor" viewBox="0 0 20 20" aria-hidden="true">
              <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
            </svg>
            <span>Treatwell</span>
          </div>
          <div className="flex items-center gap-2">
            <svg className="w-4 h-4 sm:w-5 sm:h-5" fill="currentColor" viewBox="0 0 20 20" aria-hidden="true">
              <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
            </svg>
            <span>{TREATWELL_REVIEW_COUNT} {t.common.rating.split(' ').pop()}</span>
          </div>
          <div className="flex items-center gap-2">
            <svg className="w-4 h-4 sm:w-5 sm:h-5" fill="currentColor" viewBox="0 0 20 20" aria-hidden="true">
              <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
            </svg>
            <span>{TREATWELL_RATING}★</span>
          </div>
        </div>
      </div>
    </section>
  );
}
