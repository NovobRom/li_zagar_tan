'use client';

import { useEffect, useRef } from 'react';
import { Instagram } from 'lucide-react';
import { useLanguage } from '@/app/context/LanguageContext';
import { formatRating } from '@/app/config/reviews';
import { INSTAGRAM_URL } from '@/app/config/site';
import { trackBookingWidgetView, trackInstagramClick } from '@/app/lib/analytics';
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
      className="py-14 sm:py-24 bg-espresso overflow-x-hidden [--focus-ring:var(--color-brand-gold)]"
    >
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-8 sm:mb-10 text-center">
          <h2 className="section-title text-white">{t.booking.title}</h2>
          <p className="mt-3 text-lg text-white/80 text-balance">{t.booking.subtitle}</p>
          <p className="mt-3 text-brand-gold font-medium">Treatwell: {formatRating(t.common.rating)}</p>
        </div>

        {/* Treatwell Widget */}
        <div className="w-full max-w-full min-w-0">
          <TreatwellWidget />
        </div>

        {/* Instagram is the only alternative here: bookings through the Treatwell page carry a commission, the widget does not */}
        <div className="mt-8 sm:mt-10 flex flex-col items-center gap-5 text-center">
          <p className="text-white/80 max-w-xl text-balance">{t.booking.dmNote}</p>
          <a
            href={INSTAGRAM_URL}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => trackInstagramClick('booking_dm')}
            className="btn-primary text-lg"
            aria-label={`Instagram: ${t.common.instagram}`}
          >
            <Instagram className="w-5 h-5" aria-hidden="true" />
            {t.common.instagram}
          </a>
        </div>
      </div>
    </section>
  );
}
