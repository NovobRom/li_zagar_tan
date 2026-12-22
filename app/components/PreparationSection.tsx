'use client';

import { useLanguage } from '@/app/context/LanguageContext';
import { keepRanges } from '@/app/lib/format';

export default function PreparationSection() {
  const { t } = useLanguage();

  const lists = [
    { title: t.preparation.beforeTitle, items: t.preparation.beforeItems },
    { title: t.preparation.afterTitle, items: t.preparation.afterItems },
  ];

  return (
    <section id="preparation" className="py-14 sm:py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="section-title text-ink">{t.preparation.title}</h2>

        {/* The band shows how the tone develops and fades between the four moments */}
        <div className="mt-8 sm:mt-10 flex sm:flex-col gap-5">
          <div className="tan-band w-12 sm:w-full sm:h-24 shrink-0 rounded-2xl" aria-hidden="true" />
          <ol className="flex-1 grid sm:grid-cols-4 gap-y-7 sm:gap-x-6 py-2 sm:py-0">
            {t.preparation.timeline.map((step) => (
              <li key={step.when}>
                <p className="font-display text-2xl lg:text-3xl text-ink">{keepRanges(step.when)}</p>
                <p className="mt-1 text-ink-soft text-pretty">{step.what}</p>
              </li>
            ))}
          </ol>
        </div>

        <div className="mt-12 sm:mt-16 grid lg:grid-cols-2 gap-10 lg:gap-16">
          {lists.map((list) => (
            <div key={list.title} className="max-w-[72ch] lg:max-w-none">
              <h3 className="text-lg sm:text-xl font-semibold text-ink">{list.title}</h3>
              <ul className="mt-4">
                {list.items.map((item) => (
                  <li key={item} className="border-t border-line py-4 text-ink-soft leading-relaxed text-pretty">
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
