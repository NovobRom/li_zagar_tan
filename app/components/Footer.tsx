'use client';

import { MapPin, Instagram, Clock } from 'lucide-react';
import { useLanguage } from '@/app/context/LanguageContext';
import { formatRating } from '@/app/config/reviews';
import { INSTAGRAM_URL, MAPS_URL, TREATWELL_URL } from '@/app/config/site';
import { trackInstagramClick, trackMapsClick, trackTreatwellClick } from '@/app/lib/analytics';

export default function Footer() {
  const { t } = useLanguage();
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-gray-900 text-white [--focus-ring:var(--color-brand-gold)]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-12">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {/* Brand */}
          <div className="text-center sm:text-left">
            <h3 className="text-base sm:text-lg font-semibold text-white mb-3">{t.footer.tagline}</h3>
            <div className="flex items-center justify-center sm:justify-start gap-2 text-gray-400 text-sm">
              <span className="text-brand-gold" aria-hidden="true">★★★★★</span>
              <span>{formatRating(t.common.rating)}</span>
            </div>
          </div>

          {/* Contact */}
          <div className="text-center sm:text-left">
            <h3 className="text-base sm:text-lg font-semibold text-white mb-3">{t.footer.contact}</h3>
            <div className="space-y-2">
              <a
                href={MAPS_URL}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => trackMapsClick('footer')}
                className="flex items-start justify-center sm:justify-start gap-2 text-gray-400 hover:text-amber-400 transition-colors text-sm"
              >
                <MapPin className="w-4 h-4 text-brand-gold flex-shrink-0 mt-0.5" />
                <span className="underline underline-offset-2">{t.common.address}</span>
              </a>
              <div className="flex items-center justify-center sm:justify-start gap-2 text-gray-400 text-sm">
                <Clock className="w-4 h-4 text-brand-gold flex-shrink-0" />
                <span>{t.footer.byAppointment}</span>
              </div>
            </div>
          </div>

          {/* Social */}
          <div className="text-center sm:text-left sm:col-span-2 lg:col-span-1">
            <h3 className="text-base sm:text-lg font-semibold text-white mb-3">{t.footer.followUs}</h3>
            <div className="flex flex-col items-center sm:items-start gap-4">
              <a
                href={INSTAGRAM_URL}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => trackInstagramClick('footer')}
                className="inline-flex items-center gap-3 text-gray-400 hover:text-brand-gold transition-colors"
                aria-label={`Instagram: ${t.common.instagram}`}
              >
                <div className="w-9 h-9 sm:w-10 sm:h-10 bg-gradient-to-br from-amber-500 via-brand-gold to-orange-500 rounded-full flex items-center justify-center">
                  <Instagram className="w-4 h-4 sm:w-5 sm:h-5 text-ink" aria-hidden="true" />
                </div>
                <span className="text-sm">{t.common.instagram}</span>
              </a>

              <a
                href={TREATWELL_URL}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => trackTreatwellClick('footer')}
                className="inline-flex items-center gap-2 text-gray-400 hover:text-brand-gold transition-colors text-sm"
              >
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-1 17.93c-3.95-.49-7-3.85-7-7.93 0-.62.08-1.21.21-1.79L9 15v1c0 1.1.9 2 2 2v1.93zm6.9-2.54c-.26-.81-1-1.39-1.9-1.39h-1v-3c0-.55-.45-1-1-1H8v-2h2c.55 0 1-.45 1-1V7h2c1.1 0 2-.9 2-2v-.41c2.93 1.19 5 4.06 5 7.41 0 2.08-.8 3.97-2.1 5.39z" />
                </svg>
                Treatwell
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-8 pt-8 border-t border-white/10 flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-gray-400">
          <p>© {currentYear} {t.footer.brand}. {t.footer.rights}.</p>
          <a href="/privacy" className="hover:text-brand-gold transition-colors">
            {t.footer.privacy}
          </a>
          <p>Made by Roman Novobranets</p>
        </div>
      </div>
    </footer>
  );
}
