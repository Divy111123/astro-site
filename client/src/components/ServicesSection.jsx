import React from 'react';
import { useLanguage } from '../context/LanguageContext';
import { Sparkles, HeartHandshake, Briefcase, ShieldAlert, Baby, Gem, Clock, ArrowRight } from 'lucide-react';

export const ServicesSection = ({ onSelectService }) => {
  const { t, language } = useLanguage();
  const rawItems = t('services.items');
  const items = Array.isArray(rawItems) ? rawItems : [];

  const iconMap = {
    jathagam: Sparkles,
    marriage: HeartHandshake,
    career: Briefcase,
    dosha: ShieldAlert,
    child: Baby,
    gemstone: Gem,
  };

  return (
    <section id="services" className="py-20 bg-astro-darkest relative border-t border-astro-border/40">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-16">
          <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-astro-card border border-astro-gold/30 text-xs font-semibold text-astro-gold uppercase tracking-wider">
            <Sparkles className="w-3.5 h-3.5" />
            {t('services.badge')}
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-serif font-black text-astro-cream">
            {t('services.title')}
          </h2>
          <p className="text-base text-astro-creamMuted">
            {t('services.subtitle')}
          </p>
        </div>

        {/* 6 Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {items.map((service, index) => {
            const IconComponent = iconMap[service.id] || Sparkles;
            return (
              <div
                key={service.id || index}
                className="group relative rounded-2xl glass-panel p-6 sm:p-8 flex flex-col justify-between hover:border-astro-gold/50 hover:shadow-gold-glow transition-all duration-300 hover:-translate-y-1"
              >
                <div>
                  {/* Top row: Icon + Tag */}
                  <div className="flex items-center justify-between mb-6">
                    <div className="w-12 h-12 rounded-xl bg-astro-card border border-astro-gold/40 flex items-center justify-center text-astro-gold group-hover:scale-110 group-hover:bg-astro-gold group-hover:text-astro-darkest transition-all duration-300 shadow-sm">
                      <IconComponent className="w-6 h-6" />
                    </div>
                    <span className="text-[11px] font-semibold px-2.5 py-1 rounded-full bg-astro-border/60 text-astro-gold border border-astro-gold/20">
                      {service.tag}
                    </span>
                  </div>

                  {/* Title in selected language + Tamil subtitle */}
                  <h3 className="font-serif font-bold text-xl text-astro-cream group-hover:text-astro-gold transition-colors mb-2">
                    {service.title}
                  </h3>
                  
                  {language === 'en' && service.tamilTitle && (
                    <p className="text-xs font-tamil text-astro-gold/80 mb-3">
                      {service.tamilTitle}
                    </p>
                  )}

                  {/* Description */}
                  <p className="text-xs sm:text-sm text-astro-creamMuted leading-relaxed mb-6">
                    {service.desc}
                  </p>
                </div>

                {/* Footer on Card: 2 Hour guarantee + Book button */}
                <div className="pt-4 border-t border-astro-border/40 flex items-center justify-between">
                  <div className="flex items-center gap-1.5 text-xs text-astro-cream/70">
                    <Clock className="w-3.5 h-3.5 text-astro-gold" />
                    <span>2 Hours • ₹299</span>
                  </div>

                  <button
                    onClick={() => onSelectService(service.title)}
                    className="inline-flex items-center gap-1.5 text-xs font-bold text-astro-gold hover:text-astro-goldLight group-hover:translate-x-1 transition-all duration-200"
                  >
                    <span>Book This</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
};
