'use client';

import { useState } from 'react';
import { ChevronDown, HelpCircle } from 'lucide-react';
import { useLanguage } from '@/app/context/LanguageContext';
import { trackFaqOpen } from '@/app/lib/analytics';

export default function FaqSection() {
  const { t } = useLanguage();
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const toggleItem = (index: number, question: string) => {
    const isOpening = openIndex !== index;
    setOpenIndex(isOpening ? index : null);
    if (isOpening) {
      trackFaqOpen(question);
    }
  };

  return (
    <section
      id="faq"
      className="py-12 sm:py-20 bg-gradient-to-br from-amber-50 via-orange-50 to-amber-100"
    >
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-8 sm:mb-12">
          <div className="inline-flex items-center justify-center w-12 h-12 sm:w-14 sm:h-14 mb-4 bg-gradient-to-br from-amber-400 to-orange-500 rounded-2xl shadow-lg">
            <HelpCircle className="w-6 h-6 sm:w-7 sm:h-7 text-white" aria-hidden="true" />
          </div>
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-gray-900 mb-3">
            {t.faq.title}
          </h2>
          <p className="text-base sm:text-lg text-[#333333] max-w-2xl mx-auto">
            {t.faq.subtitle}
          </p>
        </div>

        <div className="space-y-3 sm:space-y-4">
          {t.faq.items.map((item, index) => {
            const isOpen = openIndex === index;
            const panelId = `faq-panel-${index}`;
            const buttonId = `faq-button-${index}`;

            return (
              <div
                key={item.question}
                className="bg-white rounded-2xl border border-amber-100 shadow-sm overflow-hidden transition-shadow hover:shadow-md"
              >
                <h3>
                  <button
                    id={buttonId}
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={() => toggleItem(index, item.question)}
                    className="w-full flex items-center justify-between gap-4 px-5 py-4 sm:px-6 sm:py-5 text-left font-semibold text-gray-900 text-base sm:text-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-500"
                  >
                    <span>{item.question}</span>
                    <ChevronDown
                      className={`w-5 h-5 text-amber-600 flex-shrink-0 transition-transform duration-200 ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                      aria-hidden="true"
                    />
                  </button>
                </h3>
                <div
                  id={panelId}
                  role="region"
                  aria-labelledby={buttonId}
                  hidden={!isOpen}
                  className="px-5 pb-4 sm:px-6 sm:pb-5 text-[#333333] text-sm sm:text-base leading-relaxed border-t border-amber-50 pt-3"
                >
                  {item.answer}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
