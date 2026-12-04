import React, { useState } from 'react';
import { useLanguage } from '../context/LanguageContext';
import { ChevronDown, HelpCircle } from 'lucide-react';

export const FaqSection = () => {
  const { t } = useLanguage();
  const rawItems = t('faq.items');
  const items = Array.isArray(rawItems) ? rawItems : [];
  const [openIndex, setOpenIndex] = useState(0);

  const toggle = (idx) => {
    setOpenIndex(openIndex === idx ? -1 : idx);
  };

  return (
    <section id="faq" className="py-20 bg-astro-dark relative border-t border-astro-border/40">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center space-y-4 mb-14">
          <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-astro-card border border-astro-gold/30 text-xs font-semibold text-astro-gold uppercase tracking-wider">
            <HelpCircle className="w-3.5 h-3.5" />
            {t('faq.badge')}
          </span>
          <h2 className="text-3xl sm:text-4xl font-serif font-black text-astro-cream">
            {t('faq.title')}
          </h2>
        </div>

        {/* Accordion list */}
        <div className="space-y-4">
          {items.map((item, idx) => {
            const isOpen = openIndex === idx;
            return (
              <div
                key={idx}
                className="rounded-2xl glass-panel overflow-hidden border border-astro-border/80 transition-colors"
              >
                <button
                  type="button"
                  onClick={() => toggle(idx)}
                  className="w-full p-5 sm:p-6 text-left flex items-center justify-between gap-4 font-serif font-bold text-base text-astro-cream hover:text-astro-gold transition-colors"
                >
                  <span>{item.q}</span>
                  <ChevronDown className={`w-5 h-5 text-astro-gold transition-transform duration-200 flex-shrink-0 ${
                    isOpen ? 'rotate-180' : ''
                  }`} />
                </button>

                {isOpen && (
                  <div className="px-5 sm:px-6 pb-6 pt-1 text-xs sm:text-sm text-astro-creamMuted leading-relaxed border-t border-astro-border/40">
                    {item.a}
                  </div>
                )}
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
};
