import React from 'react';
import { useLanguage } from '../context/LanguageContext';
import { CalendarClock, UserCheck, ShieldCheck, CheckCircle } from 'lucide-react';

export const HowItWorksSection = () => {
  const { t } = useLanguage();

  const steps = [
    {
      step: "01",
      icon: CalendarClock,
      title: t('howItWorks.step1Title'),
      desc: t('howItWorks.step1Desc'),
    },
    {
      step: "02",
      icon: UserCheck,
      title: t('howItWorks.step2Title'),
      desc: t('howItWorks.step2Desc'),
    },
    {
      step: "03",
      icon: ShieldCheck,
      title: t('howItWorks.step3Title'),
      desc: t('howItWorks.step3Desc'),
    },
    {
      step: "04",
      icon: CheckCircle,
      title: t('howItWorks.step4Title'),
      desc: t('howItWorks.step4Desc'),
    },
  ];

  return (
    <section id="how-it-works" className="py-20 bg-astro-dark relative border-t border-astro-border/40">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-16">
          <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-astro-card border border-astro-gold/30 text-xs font-semibold text-astro-gold uppercase tracking-wider">
            {t('howItWorks.badge')}
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-serif font-black text-astro-cream">
            {t('howItWorks.title')}
          </h2>
          <p className="text-base text-astro-creamMuted">
            {t('howItWorks.subtitle')}
          </p>
        </div>

        {/* 4 Steps Timeline Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 relative">
          
          {steps.map((item, index) => {
            const Icon = item.icon;
            return (
              <div
                key={index}
                className="relative rounded-2xl glass-panel p-6 flex flex-col justify-between border-t-2 border-t-astro-gold/60 hover:shadow-gold-glow transition-all duration-300"
              >
                <div>
                  {/* Step Header */}
                  <div className="flex items-center justify-between mb-4">
                    <span className="font-serif font-black text-3xl text-astro-gold/30">
                      {item.step}
                    </span>
                    <div className="w-10 h-10 rounded-full bg-astro-card border border-astro-gold/40 flex items-center justify-center text-astro-gold shadow-sm">
                      <Icon className="w-5 h-5" />
                    </div>
                  </div>

                  <h3 className="font-serif font-bold text-lg text-astro-cream mb-2">
                    {item.title}
                  </h3>

                  <p className="text-xs sm:text-sm text-astro-creamMuted leading-relaxed">
                    {item.desc}
                  </p>
                </div>

                <div className="mt-6 pt-3 border-t border-astro-border/40 text-[11px] text-astro-gold font-medium">
                  {index === 0 && "Strict 2-hour conflict prevention"}
                  {index === 1 && "Precise Lagna & Navamsha math"}
                  {index === 2 && "₹200 Instant Opening Discount"}
                  {index === 3 && "Direct WhatsApp support link"}
                </div>
              </div>
            );
          })}

        </div>

      </div>
    </section>
  );
};
