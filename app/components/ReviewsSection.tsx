'use client';

import { ArrowRight } from 'lucide-react';
import { useLanguage } from '@/app/context/LanguageContext';
import { formatRating } from '@/app/config/reviews';
import { TREATWELL_URL } from '@/app/config/site';
import { trackTreatwellClick } from '@/app/lib/analytics';

/** Phones show only the first reviews: six in one column push the FAQ and booking too far down. */
const PHONE_REVIEWS = 3;

export default function ReviewsSection() {
  const { t } = useLanguage();

  return (
    <section id="reviews" className="py-14 sm:py-24 bg-sand">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 sm:gap-10">
          <div>
            <h2 className="section-title text-ink">{t.reviews.title}</h2>
            {t.reviews.subtitle && <p className="mt-3 text-lg text-ink-soft">{t.reviews.subtitle}</p>}
          </div>
          <p className="text-lg font-medium text-ink">{formatRating(t.common.rating)}</p>
        </div>

        <div className="mt-8 sm:mt-12 grid sm:grid-cols-2 lg:grid-cols-3 gap-x-8 lg:gap-x-12 gap-y-9 sm:gap-y-12">
          {t.reviews.reviewsList.map((review, index) => (
            <figure
              key={review.name}
              className={`border-t border-line pt-5 flex flex-col ${index >= PHONE_REVIEWS ? 'max-sm:hidden' : ''}`}
            >
              <blockquote className="text-lg text-ink leading-relaxed text-pretty">{review.text}</blockquote>
              <figcaption className="mt-4 text-ink-soft">{review.name}, Treatwell</figcaption>
            </figure>
          ))}
        </div>

        {t.reviews.translationNote && (
          <p className="mt-8 text-sm text-ink-soft">{t.reviews.translationNote}</p>
        )}

        <a
          href={TREATWELL_URL}
          target="_blank"
          rel="noopener noreferrer"
          onClick={() => trackTreatwellClick('reviews')}
          className="text-link mt-6 inline-flex items-center gap-2 py-1 text-lg"
        >
          {t.reviews.viewAll}
          <ArrowRight className="w-5 h-5" aria-hidden="true" />
        </a>
      </div>
    </section>
  );
}
