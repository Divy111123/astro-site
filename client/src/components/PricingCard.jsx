import React from 'react';
import { useLanguage } from '../context/LanguageContext';
import { Check, Clock, Sparkles, Shield, AlertCircle } from 'lucide-react';

export const PricingCard = ({ onBookNow }) => {
  const { t } = useLanguage();
  const rawRules = t('pricing.rules');
  const rules = Array.isArray(rawRules) ? rawRules : [];

  return (
    <section id="pricing" className="py-20 bg-astro-darkest relative border-t border-astro-border/40">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-16">
          <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-astro-card border border-astro-gold/30 text-xs font-semibold text-astro-gold uppercase tracking-wider">
            <Sparkles className="w-3.5 h-3.5" />
            {t('pricing.badge')}
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-serif font-black text-astro-cream">
            {t('pricing.title')}
          </h2>
          <p className="text-base text-astro-creamMuted">
            {t('pricing.subtitle')}
          </p>
        </div>

        {/* Premium Golden Pricing Card */}
        <div className="max-w-3xl mx-auto">
          <div className="relative rounded-3xl glass-panel-gold p-8 sm:p-12 border-2 border-astro-gold shadow-gold-glow-lg overflow-hidden">
            
            {/* Top opening offer badge */}
            <div className="absolute top-0 right-0">
              <div className="bg-gradient-to-l from-astro-gold via-astro-goldLight to-amber-300 text-astro-darkest text-xs font-black px-6 py-2 rounded-bl-2xl uppercase tracking-wider shadow-md flex items-center gap-1.5">
                <Sparkles className="w-3.5 h-3.5" />
                <span>{t('pricing.saveBadge')}</span>
              </div>
            </div>

            <div className="space-y-6">
              
              <div>
                <span className="text-xs font-bold uppercase tracking-widest text-astro-gold">
                  {t('offer.badge')}
                </span>
                <h3 className="text-2xl sm:text-3xl font-serif font-black text-astro-cream mt-1">
                  {t('pricing.cardTitle')}
                </h3>
              </div>

              {/* Price display with prominent gold highlight */}
              <div className="p-6 rounded-2xl bg-astro-darkest/80 border border-astro-gold/40 flex flex-col sm:flex-row items-center justify-between gap-6 shadow-inner">
                <div>
                  <div className="flex items-center gap-3">
                    <span className="text-sm line-through text-astro-creamMuted font-medium">
                      Regular: ₹499
                    </span>
                    <span className="text-xs font-bold px-2.5 py-0.5 rounded bg-astro-tamilRed/80 text-astro-goldLight">
                      ₹200 OFF
                    </span>
                  </div>
                  
                  {/* Huge Gold Highlight ₹299 */}
                  <div className="flex items-baseline gap-2 mt-1">
                    <span className="text-5xl sm:text-6xl font-serif font-black text-astro-gold drop-shadow-md">
                      ₹299
                    </span>
                    <span className="text-xs uppercase tracking-wider text-astro-creamMuted">
                      / 1 Jathagam
                    </span>
                  </div>
                </div>

                <div className="text-left sm:text-right border-t sm:border-t-0 sm:border-l border-astro-border pt-4 sm:pt-0 sm:pl-6 w-full sm:w-auto">
                  <div className="inline-flex items-center gap-1.5 text-xs font-bold text-astro-goldLight px-3 py-1 rounded-full bg-astro-card border border-astro-gold/30">
                    <Clock className="w-4 h-4 text-astro-gold" />
                    <span>Duration: Exactly 2 Hours</span>
                  </div>
                  <p className="text-[11px] text-astro-creamMuted mt-1.5">
                    One booking is strictly for one Jathagam.
                  </p>
                </div>
              </div>

              {/* Explicit Mandatory Requirements Box */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-center">
                <div className="p-3 rounded-xl bg-astro-card/80 border border-astro-border text-xs">
                  <span className="block font-bold text-astro-gold">₹299 Special Price</span>
                  <span className="text-[10px] text-astro-creamMuted">During Opening Offer</span>
                </div>
                <div className="p-3 rounded-xl bg-astro-card/80 border border-astro-border text-xs">
                  <span className="block font-bold text-astro-gold">2 Hours Duration</span>
                  <span className="text-[10px] text-astro-creamMuted">Each Session Guaranteed</span>
                </div>
                <div className="p-3 rounded-xl bg-astro-card/80 border border-astro-border text-xs">
                  <span className="block font-bold text-astro-gold">One Jathagam</span>
                  <span className="text-[10px] text-astro-creamMuted">In-Depth Precision Focus</span>
                </div>
              </div>

              {/* Detailed inclusions list */}
              <div className="pt-4 border-t border-astro-border/60">
                <h4 className="text-xs font-bold uppercase tracking-wider text-astro-gold mb-4">
                  {t('pricing.rulesTitle')}
                </h4>
                <div className="space-y-3">
                  {rules.map((rule, idx) => (
                    <div key={idx} className="flex items-start gap-3">
                      <div className="w-5 h-5 rounded-full bg-astro-gold/20 flex items-center justify-center flex-shrink-0 mt-0.5">
                        <Check className="w-3.5 h-3.5 text-astro-gold" />
                      </div>
                      <span className="text-xs sm:text-sm text-astro-cream/90">{rule}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Slot Privacy Notice */}
              <div className="flex items-center gap-2 p-3 rounded-xl bg-astro-card/90 border border-astro-border/80 text-xs text-astro-cream/80">
                <AlertCircle className="w-4 h-4 text-astro-gold flex-shrink-0" />
                <span>{t('pricing.guarantee')}</span>
              </div>

              {/* Big CTA button */}
              <button
                onClick={onBookNow}
                className="w-full py-5 rounded-2xl bg-gradient-to-r from-astro-goldDark via-astro-gold to-astro-goldLight text-astro-darkest font-serif font-black text-lg tracking-wider uppercase shadow-gold-glow-lg hover:brightness-110 active:scale-98 transition-all duration-300 flex items-center justify-center gap-3"
              >
                <Sparkles className="w-5 h-5" />
                <span>{t('pricing.bookButton')}</span>
              </button>

            </div>

          </div>
        </div>

      </div>
    </section>
  );
};
