'use client';

import { useLanguage } from '@/app/context/LanguageContext';

export default function SafetySection() {
  const { t } = useLanguage();

  return (
    <section id="safety" className="py-14 sm:py-24 bg-sand">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid lg:grid-cols-12 gap-10 lg:gap-16">
        <div className="lg:col-span-5 max-w-[72ch]">
          <h2 className="section-title text-ink">{t.safety.title}</h2>
          <p className="mt-4 text-lg sm:text-xl text-ink leading-relaxed text-pretty">{t.safety.intro}</p>
          <p className="mt-5 text-ink-soft leading-relaxed text-pretty">{t.about.procedureDescription}</p>
        </div>

        <div className="lg:col-span-7 border-b border-line">
          {t.safety.points.map((point) => (
            <div
              key={point.title}
              className="border-t border-line py-5 sm:py-7 grid sm:grid-cols-[13rem_1fr] gap-x-8 gap-y-2"
            >
              <h3 className="font-display text-xl sm:text-2xl leading-tight text-ink">{point.title}</h3>
              <p className="text-ink-soft leading-relaxed text-pretty">{point.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
