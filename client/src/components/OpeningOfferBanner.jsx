import React from 'react';
import { useLanguage } from '../context/LanguageContext';
import { Tag, Clock, Sparkles, ArrowRight } from 'lucide-react';

export const OpeningOfferBanner = ({ onClaimOffer }) => {
  const { t } = useLanguage();

  return (
    <div className="relative overflow-hidden bg-gradient-to-r from-astro-card via-[#0c2f23] to-astro-card border-y border-astro-gold/30 shadow-gold-glow py-3 px-4">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-3 text-center md:text-left">
        
        {/* Left: Badge + Offer text */}
        <div className="flex flex-wrap items-center justify-center md:justify-start gap-2 sm:gap-3">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-astro-gold text-astro-darkest text-xs font-black tracking-wider uppercase shadow-sm">
            <Sparkles className="w-3.5 h-3.5" />
            {t('offer.badge')}
          </span>
          <span className="text-sm font-medium text-astro-cream">
            {t('offer.tagline')}:
          </span>
          <span className="inline-flex items-center gap-1 text-xs px-2.5 py-0.5 rounded bg-astro-tamilRed/80 text-astro-goldLight font-bold">
            <Tag className="w-3 h-3" />
            {t('offer.discountHighlight')}
          </span>
        </div>

        {/* Center: Price showcase */}
        <div className="flex items-center gap-3">
          <span className="text-sm line-through text-astro-creamMuted/70">
            {t('offer.originalPrice')}
          </span>
          <span className="text-2xl sm:text-3xl font-serif font-black text-astro-gold px-2 py-0.5 rounded-lg bg-astro-gold/10 border border-astro-gold/40 shadow-gold-glow animate-pulse-slow">
            {t('offer.offerPrice')}
          </span>
          <div className="text-left text-[11px] leading-tight text-astro-cream/80 border-l border-astro-gold/30 pl-2">
            <div className="flex items-center gap-1 font-semibold text-astro-goldLight">
              <Clock className="w-3 h-3 text-astro-gold" />
              {t('offer.duration')}
            </div>
            <div className="text-astro-creamMuted text-[10px]">
              {t('offer.scope')}
            </div>
          </div>
        </div>

        {/* Right: CTA button */}
        <button
          onClick={onClaimOffer}
          className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-astro-gold hover:bg-astro-goldLight text-astro-darkest font-bold text-xs uppercase tracking-wider transition-all duration-200 active:scale-95 shadow-sm"
        >
          <span>{t('offer.bookNowBtn')}</span>
          <ArrowRight className="w-3.5 h-3.5" />
        </button>

      </div>
    </div>
  );
};
