'use client';

import { Clock } from 'lucide-react';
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
      ...t.pricing.services.legs,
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
    <section id="pricing" className="py-12 sm:py-20 bg-gradient-to-br from-amber-50 via-orange-50 to-amber-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-8 sm:mb-12">
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-gray-900 mb-3">
            {t.pricing.title}
          </h2>
          <p className="text-base sm:text-lg text-ink-soft max-w-2xl mx-auto">
            {t.pricing.subtitle}
          </p>
        </div>

        {/* Pricing Cards - Stack on mobile */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 lg:gap-8 max-w-lg mx-auto sm:max-w-none">
          {services.map((service, index) => (
            <div
              key={index}
              className={`relative bg-white rounded-2xl sm:rounded-3xl shadow-lg overflow-hidden flex flex-col ${service.popular ? 'ring-2 ring-amber-500' : ''
                }`}
            >
              {/* Popular Badge */}
              {service.popular && (
                <div className="absolute top-0 right-0 bg-gradient-to-r from-amber-500 via-brand-gold to-orange-500 text-ink text-xs font-bold px-3 py-1 rounded-bl-xl">
                  {t.pricing.popular}
                </div>
              )}

              <div className="p-5 sm:p-6 lg:p-8 flex flex-col flex-1">
                {/* Service Name */}
                <h3 className="text-lg sm:text-xl font-bold text-ink mb-2 pr-16 sm:pr-0">
                  {service.name}
                </h3>
                <p className="text-ink-soft text-sm mb-4 sm:mb-6 min-h-[3rem]">
                  {service.description}
                </p>

                {/* Price & Duration row on mobile */}
                <div className="flex items-center justify-between mb-4 sm:mb-6">
                  <span className="text-3xl sm:text-4xl font-bold bg-gradient-to-r from-amber-700 via-brand-copper to-orange-700 bg-clip-text text-transparent">
                    {formatPrice(service.price, language)}
                  </span>
                  <div className="flex items-center gap-1.5 text-gray-600 text-sm">
                    <Clock className="w-4 h-4 text-brand-gold" />
                    <span>{service.duration}</span>
                  </div>
                </div>

                {/* CTA Button */}
                <a
                  href="#booking"
                  onClick={() => trackBookingClick('pricing', service.name)}
                  className="block mt-auto w-full py-3 px-6 rounded-full font-semibold text-sm sm:text-base text-center transition-all duration-200 active:scale-[0.98] bg-gradient-to-r from-amber-500 via-brand-gold to-orange-500 text-ink shadow-md hover:from-amber-600 hover:to-orange-600"
                >
                  {t.common.bookNow}
                </a>
              </div>
            </div>
          ))}
        </div>

        {/* Home Service Note */}
        <div className="mt-8 sm:mt-10 text-center">
          <p className="text-ink-soft text-sm sm:text-base max-w-2xl mx-auto">
            {t.pricing.homeService}{' '}
            <a
              href={INSTAGRAM_URL}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => trackInstagramClick('pricing_home_service')}
              className="text-amber-700 font-medium hover:text-amber-800 transition-colors"
            >
              {t.common.instagram}
            </a>
          </p>
        </div>
      </div>
    </section>
  );
}
