'use client';

import { ArrowRight, Star } from 'lucide-react';
import { useLanguage } from '@/app/context/LanguageContext';
import { formatRating } from '@/app/config/reviews';
import { TREATWELL_URL } from '@/app/config/site';
import { trackTreatwellClick } from '@/app/lib/analytics';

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

        <div className="mt-8 sm:mt-12 grid md:grid-cols-3 gap-8 lg:gap-12">
          {t.reviews.reviewsList.map((review) => (
            <figure key={review.name} className="border-t border-line pt-5 flex flex-col">
              <div
                className="flex gap-0.5"
                role="img"
                aria-label={t.a11y.starRating.replace('{rating}', String(review.rating))}
              >
                {[...Array(review.rating)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-brand-gold-deep text-brand-gold-deep" aria-hidden="true" />
                ))}
              </div>
              <blockquote className="mt-4 text-lg text-ink leading-relaxed text-pretty">{review.text}</blockquote>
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
