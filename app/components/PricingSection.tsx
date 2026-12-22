'use client';

import { useLanguage } from '@/app/context/LanguageContext';
import { INSTAGRAM_URL } from '@/app/config/site';
import { formatPrice } from '@/app/lib/format';
import { trackBookingClick, trackInstagramClick } from '@/app/lib/analytics';

export default function PricingSection() {
  const { language, t } = useLanguage();

  const services = [
    {
      ...t.pricing.services.fullBody,
      popular: true,
    },
    {
      ...t.pricing.services.halfBody,
      popular: false,
    },
    {
      ...t.pricing.services.contouring,
      popular: false,
    },
    {
      ...t.pricing.services.bioPeeling,
      popular: false,
    },
  ];

  return (
    <section id="pricing" className="py-14 sm:py-24 bg-white">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="section-title text-ink">{t.pricing.title}</h2>
        <p className="mt-3 text-lg text-ink-soft">{t.pricing.subtitle}</p>

        <ul className="mt-8 sm:mt-10 border-b border-line">
          {services.map((service) => (
            <li key={service.name} className="border-t border-line">
              <a
                href="#booking"
                onClick={() => trackBookingClick('pricing', service.name)}
                className="group grid grid-cols-[1fr_auto] items-baseline gap-x-6 sm:gap-x-10 py-5 sm:py-7"
              >
                <span className="min-w-0">
                  <span className="flex flex-wrap items-center gap-x-3 gap-y-1.5">
                    <span className="font-display text-xl sm:text-2xl leading-snug text-ink group-hover:underline underline-offset-4 decoration-1">
                      {service.name}
                    </span>
                    {service.popular && (
                      <span className="rounded-full bg-brand-gold px-2.5 py-0.5 text-xs font-semibold text-ink">
                        {t.pricing.popular}
                      </span>
                    )}
                  </span>
                  <span className="mt-1 block text-ink-soft text-pretty">{service.description}</span>
                </span>
                <span className="text-right">
                  <span className="block font-display text-3xl sm:text-4xl text-ink whitespace-nowrap">
                    {formatPrice(service.price, language)}
                  </span>
                  <span className="mt-1 block text-sm text-ink-soft whitespace-nowrap">{service.duration}</span>
                </span>
              </a>
            </li>
          ))}
        </ul>

        <div className="mt-8 sm:mt-10 flex flex-col sm:flex-row sm:items-center gap-6 sm:gap-10">
          <a
            href="#booking"
            onClick={() => trackBookingClick('pricing')}
            className="btn-primary shrink-0 text-lg"
          >
            {t.common.bookNow}
          </a>
          <p className="text-ink-soft text-pretty">
            {t.pricing.homeService}{' '}
            <a
              href={INSTAGRAM_URL}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => trackInstagramClick('pricing_home_service')}
              className="text-link"
            >
              {t.common.instagram}
            </a>
          </p>
        </div>
      </div>
    </section>
  );
}
