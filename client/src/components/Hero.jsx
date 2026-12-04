import React from 'react';
import { useLanguage } from '../context/LanguageContext';
import { Sparkles, Calendar, Compass, ShieldCheck, Clock, Award, Star } from 'lucide-react';

export const Hero = ({ onBookClick, onExploreClick }) => {
  const { t, language } = useLanguage();

  // 12 Rasis in Tamil & Sanskrit
  const rasis = [
    { en: "Aries", ta: "மேஷம்", sym: "♈" },
    { en: "Taurus", ta: "ரிஷபம்", sym: "♉" },
    { en: "Gemini", ta: "மிதுனம்", sym: "♊" },
    { en: "Cancer", ta: "கடகம்", sym: "♋" },
    { en: "Leo", ta: "சிம்மம்", sym: "♌" },
    { en: "Virgo", ta: "கன்னி", sym: "♍" },
    { en: "Libra", ta: "துலாம்", sym: "♎" },
    { en: "Scorpio", ta: "விருச்சிகம்", sym: "♏" },
    { en: "Sagittarius", ta: "தனுசு", sym: "♐" },
    { en: "Capricorn", ta: "மகரம்", sym: "♑" },
    { en: "Aquarius", ta: "கும்பம்", sym: "♒" },
    { en: "Pisces", ta: "மீனம்", sym: "♓" },
  ];

  return (
    <section id="home" className="relative pt-28 pb-16 lg:pt-36 lg:pb-24 overflow-hidden cosmic-gradient">
      
      {/* Decorative astrological radial glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-astro-border/30 rounded-full blur-[140px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Column: Hero Typography & CTAs */}
          <div className="lg:col-span-7 text-center lg:text-left space-y-6">
            
            {/* Trust rating badge */}
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-astro-card border border-astro-gold/30 text-astro-gold text-xs font-medium shadow-sm">
              <div className="flex text-amber-400">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-3.5 h-3.5 fill-current" />
                ))}
              </div>
              <span>{t('hero.badgeText')}</span>
            </div>

            {/* Main Title */}
            <h1 className="text-3xl sm:text-5xl lg:text-6xl font-serif font-black tracking-tight leading-tight sm:leading-none">
              <span className="block gold-gradient-text drop-shadow-sm">
                {t('hero.title')}
              </span>
            </h1>

            {/* Subtitle */}
            <p className="text-base sm:text-lg lg:text-xl text-astro-cream/80 max-w-2xl mx-auto lg:mx-0 leading-relaxed font-light">
              {t('hero.subtitle')}
            </p>

            {/* Special Highlight Badges */}
            <div className="flex flex-wrap items-center justify-center lg:justify-start gap-4 pt-2">
              <div className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-astro-card/80 border border-astro-border text-xs text-astro-cream">
                <Clock className="w-4 h-4 text-astro-gold" />
                <span>{t('hero.durationTag')}</span>
              </div>
              <div className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-astro-gold/10 border border-astro-gold/40 text-xs font-semibold text-astro-gold">
                <Sparkles className="w-4 h-4 text-astro-gold" />
                <span>{t('hero.priceTag')}</span>
              </div>
              <div className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-astro-card/80 border border-astro-border text-xs text-astro-creamMuted">
                <ShieldCheck className="w-4 h-4 text-emerald-400" />
                <span>{t('hero.confidentiality')}</span>
              </div>
            </div>

            {/* Hero CTAs */}
            <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4 pt-4">
              <button
                onClick={onBookClick}
                className="w-full sm:w-auto px-8 py-4 rounded-full bg-gradient-to-r from-astro-goldDark via-astro-gold to-astro-goldLight text-astro-darkest font-serif font-bold text-base tracking-wider uppercase shadow-gold-glow hover:shadow-gold-glow-lg hover:scale-[1.02] active:scale-95 transition-all duration-300 flex items-center justify-center gap-3"
              >
                <Calendar className="w-5 h-5" />
                <span>{t('hero.bookCta')}</span>
              </button>

              <button
                onClick={onExploreClick}
                className="w-full sm:w-auto px-7 py-4 rounded-full border border-astro-gold/40 hover:border-astro-gold text-astro-cream hover:text-astro-gold bg-astro-card/50 hover:bg-astro-card font-medium text-sm tracking-wide transition-all duration-300 flex items-center justify-center gap-2"
              >
                <Compass className="w-4 h-4 text-astro-gold" />
                <span>{t('hero.exploreCta')}</span>
              </button>
            </div>

            {/* Quick Guarantees */}
            <div className="pt-4 grid grid-cols-3 gap-3 border-t border-astro-border/50 text-center">
              <div>
                <p className="font-serif font-bold text-lg text-astro-gold">1 Jathagam</p>
                <p className="text-[11px] text-astro-creamMuted">Single In-Depth Focus</p>
              </div>
              <div>
                <p className="font-serif font-bold text-lg text-astro-gold">2 Hours</p>
                <p className="text-[11px] text-astro-creamMuted">Uninterrupted Session</p>
              </div>
              <div>
                <p className="font-serif font-bold text-lg text-astro-gold">₹299 Only</p>
                <p className="text-[11px] text-astro-creamMuted">Special Opening Offer</p>
              </div>
            </div>

          </div>

          {/* Right Column: Traditional South Indian Jathagam & Zodiac Wheel Motif */}
          <div className="lg:col-span-5 flex justify-center relative">
            <div className="relative w-72 sm:w-96 h-72 sm:h-96">
              
              {/* Outer rotating Zodiac Ring */}
              <div className="absolute inset-0 rounded-full border border-astro-gold/30 animate-spin-very-slow flex items-center justify-center">
                {rasis.map((rasi, index) => {
                  const angle = (index * 360) / 12;
                  return (
                    <div
                      key={rasi.en}
                      className="absolute text-astro-gold/60 text-xs font-serif select-none"
                      style={{
                        transform: `rotate(${angle}deg) translate(140px) rotate(-${angle}deg)`
                      }}
                      title={`${rasi.en} - ${rasi.ta}`}
                    >
                      <span className="text-sm">{rasi.sym}</span>
                    </div>
                  );
                })}
              </div>

              {/* Middle Traditional South Indian Rasi Chakra Box */}
              <div className="absolute inset-8 sm:inset-10 rounded-2xl glass-panel-gold p-4 flex flex-col justify-between shadow-2xl">
                {/* Traditional South Indian 12-box Kundali Chart preview */}
                <div className="grid grid-cols-4 grid-rows-4 w-full h-full border border-astro-gold/40 text-[9px] font-serif text-astro-gold/80">
                  <div className="border border-astro-gold/20 p-1 flex items-center justify-center font-bold text-astro-goldLight">மீனம்</div>
                  <div className="border border-astro-gold/20 p-1 flex items-center justify-center font-bold text-astro-gold">மேஷம்</div>
                  <div className="border border-astro-gold/20 p-1 flex items-center justify-center font-bold text-astro-gold">ரிஷபம்</div>
                  <div className="border border-astro-gold/20 p-1 flex items-center justify-center font-bold text-astro-gold">மிதுனம்</div>
                  
                  <div className="border border-astro-gold/20 p-1 flex items-center justify-center font-bold text-astro-gold">கும்பம்</div>
                  {/* Central emblem */}
                  <div className="col-span-2 row-span-2 border border-astro-gold/50 bg-astro-darkest/90 flex flex-col items-center justify-center text-center p-2 rounded-lg shadow-inner">
                    <span className="text-2xl font-serif text-astro-gold">ஓம்</span>
                    <span className="text-[10px] font-bold text-astro-gold uppercase tracking-wider">அஸ்ட்ரோ ராமர்</span>
                    <span className="text-[8px] text-astro-creamMuted">Vedic Kundali</span>
                  </div>
                  <div className="border border-astro-gold/20 p-1 flex items-center justify-center font-bold text-astro-gold">கடகம்</div>

                  <div className="border border-astro-gold/20 p-1 flex items-center justify-center font-bold text-astro-gold">மகரம்</div>
                  <div className="border border-astro-gold/20 p-1 flex items-center justify-center font-bold text-astro-gold">சிம்மம்</div>

                  <div className="border border-astro-gold/20 p-1 flex items-center justify-center font-bold text-astro-gold">தனுசு</div>
                  <div className="border border-astro-gold/20 p-1 flex items-center justify-center font-bold text-astro-gold">விருச்சி</div>
                  <div className="border border-astro-gold/20 p-1 flex items-center justify-center font-bold text-astro-gold">துலாம்</div>
                  <div className="border border-astro-gold/20 p-1 flex items-center justify-center font-bold text-astro-gold">கன்னி</div>
                </div>
              </div>

              {/* Floating Pill: Astro Ramar */}
              <div className="absolute -bottom-4 left-1/2 -translate-x-1/2 px-4 py-2 rounded-full glass-panel border border-astro-gold/40 text-xs font-semibold text-astro-gold flex items-center gap-2 whitespace-nowrap shadow-lg">
                <Award className="w-4 h-4 text-astro-gold" />
                <span>Astro Ramar • 7+ Years Experience • 300+ Clients</span>
              </div>

            </div>
          </div>

        </div>
      </div>
    </section>
  );
};
