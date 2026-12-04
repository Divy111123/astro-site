import React from 'react';
import { useLanguage } from '../context/LanguageContext';
import { CheckCircle2, Award, BookOpen, Users, Compass, Flame } from 'lucide-react';

export const AboutSection = () => {
  const { t } = useLanguage();
  const points = t('about.points') || [];

  return (
    <section id="about" className="py-20 bg-astro-dark relative border-t border-astro-border/40">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left: Guruji Imagery & Vedic Heritage Badge */}
          <div className="lg:col-span-5 flex justify-center">
            <div className="relative w-full max-w-md">
              
              {/* Outer decorative gold border */}
              <div className="absolute -inset-2 rounded-3xl bg-gradient-to-tr from-astro-goldDark via-astro-gold to-astro-border opacity-30 blur-lg" />
              
              <div className="relative rounded-2xl glass-panel-gold p-8 overflow-hidden text-center space-y-6">
                
                {/* Traditional Lamp / Deepam & Sacred Vedic Motif */}
                <div className="w-24 h-24 mx-auto rounded-full bg-astro-card border-2 border-astro-gold flex items-center justify-center shadow-gold-glow">
                  <Flame className="w-12 h-12 text-astro-gold animate-pulse" />
                </div>

                <div className="space-y-2">
                  <h3 className="font-serif font-black text-2xl text-astro-goldLight">
                    Astro Ramar
                  </h3>
                  <p className="text-xs uppercase tracking-widest text-astro-gold font-semibold">
                    Vedic Astrologer & Nadi Consultant
                  </p>
                  <p className="text-xs text-astro-creamMuted">
                    7+ Years of Dedicated Guidance • 300+ Happy Clients
                  </p>
                </div>

                {/* Stats Grid */}
                <div className="grid grid-cols-3 gap-2 pt-4 border-t border-astro-border/50">
                  <div className="p-2 rounded bg-astro-darkest/60">
                    <p className="font-serif font-bold text-lg text-astro-gold">{t('about.yearsExperience')}</p>
                    <p className="text-[10px] text-astro-creamMuted">{t('about.yearsLabel')}</p>
                  </div>
                  <div className="p-2 rounded bg-astro-darkest/60">
                    <p className="font-serif font-bold text-lg text-astro-gold">{t('about.horoscopesRead')}</p>
                    <p className="text-[10px] text-astro-creamMuted">{t('about.horoscopesLabel')}</p>
                  </div>
                  <div className="p-2 rounded bg-astro-darkest/60">
                    <p className="font-serif font-bold text-lg text-astro-gold">{t('about.happyClients')}</p>
                    <p className="text-[10px] text-astro-creamMuted">{t('about.happyLabel')}</p>
                  </div>
                </div>

                {/* Reassurance text */}
                <div className="p-3 rounded-lg bg-astro-gold/10 border border-astro-gold/20 text-xs text-astro-cream">
                  <span className="font-semibold text-astro-gold">Strict Confidentiality: </span>
                  Every client's birth chart and personal life questions remain 100% sacred and private.
                </div>

              </div>
            </div>
          </div>

          {/* Right: Detailed Story & Pillars */}
          <div className="lg:col-span-7 space-y-6">
            
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-astro-card border border-astro-gold/30 text-xs font-semibold text-astro-gold uppercase tracking-wider">
              <Compass className="w-3.5 h-3.5" />
              <span>{t('about.title')}</span>
            </div>

            <h2 className="text-2xl sm:text-4xl font-serif font-bold text-astro-cream tracking-tight">
              {t('about.heading')}
            </h2>

            <p className="text-astro-cream/80 leading-relaxed text-sm sm:text-base">
              {t('about.paragraph1')}
            </p>

            <p className="text-astro-cream/80 leading-relaxed text-sm sm:text-base">
              {t('about.paragraph2')}
            </p>

            {/* Check points */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
              {Array.isArray(points) && points.map((point, index) => (
                <div key={index} className="flex items-start gap-2.5 p-3 rounded-xl bg-astro-card/60 border border-astro-border/60">
                  <CheckCircle2 className="w-5 h-5 text-astro-gold flex-shrink-0 mt-0.5" />
                  <span className="text-xs sm:text-sm text-astro-cream/90">{point}</span>
                </div>
              ))}
            </div>

          </div>

        </div>

      </div>
    </section>
  );
};
