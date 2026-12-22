'use client';

import { Instagram } from 'lucide-react';
import { useLanguage } from '@/app/context/LanguageContext';
import { INSTAGRAM_URL } from '@/app/config/site';
import { trackInstagramClick } from '@/app/lib/analytics';

export default function TrainingSection() {
  const { t } = useLanguage();

  return (
    <section id="training" className="py-14 sm:py-24 bg-sand">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl">
          <h2 className="section-title text-ink">{t.training.title}</h2>
          <p className="mt-4 text-lg sm:text-xl text-ink leading-relaxed text-pretty">{t.training.intro}</p>
        </div>

        <div className="mt-8 sm:mt-12 grid lg:grid-cols-2 gap-10 lg:gap-16">
          <div>
            <h3 className="text-lg font-semibold text-ink text-pretty">{t.training.courseDescription}</h3>
            <ul className="mt-4 border-b border-line">
              {t.training.courseItems.map((item) => (
                <li key={item} className="border-t border-line py-3 text-ink-soft first-letter:uppercase">
                  {item}
                </li>
              ))}
            </ul>
          </div>

          <div className="space-y-4 text-ink-soft leading-relaxed text-pretty lg:text-lg">
            <p>{t.training.outro}</p>
            <p>{t.training.closingNote}</p>
            <p>{t.training.cta}</p>
            <a
              href={INSTAGRAM_URL}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => trackInstagramClick('training')}
              className="btn-primary mt-3 w-full sm:w-auto text-base"
              aria-label={`Instagram: ${t.common.instagram}`}
            >
              <Instagram className="w-5 h-5" aria-hidden="true" />
              {t.common.instagram}
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
