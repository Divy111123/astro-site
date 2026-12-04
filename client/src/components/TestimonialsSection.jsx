import React from 'react';
import { useLanguage } from '../context/LanguageContext';
import { Star, Quote, CheckCircle2 } from 'lucide-react';

export const TestimonialsSection = () => {
  const { t } = useLanguage();
  const rawReviews = t('testimonials.reviews');
  const reviews = Array.isArray(rawReviews) ? rawReviews : [];

  return (
    <section id="reviews" className="py-20 bg-astro-darkest relative border-t border-astro-border/40">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-16">
          <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-astro-card border border-astro-gold/30 text-xs font-semibold text-astro-gold uppercase tracking-wider">
            <Star className="w-3.5 h-3.5 fill-current text-astro-gold" />
            {t('testimonials.badge')}
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-serif font-black text-astro-cream">
            {t('testimonials.title')}
          </h2>
          <p className="text-base text-astro-creamMuted">
            {t('testimonials.subtitle')}
          </p>
        </div>

        {/* 3 Testimonials Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {reviews.map((rev, idx) => (
            <div
              key={idx}
              className="rounded-2xl glass-panel p-6 sm:p-8 flex flex-col justify-between hover:border-astro-gold/40 transition-all duration-300"
            >
              <div className="space-y-4">
                {/* 5 Stars */}
                <div className="flex items-center justify-between">
                  <div className="flex text-amber-400">
                    {[...Array(rev.rating || 5)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-current" />
                    ))}
                  </div>
                  <Quote className="w-6 h-6 text-astro-gold/30" />
                </div>

                <p className="text-xs sm:text-sm text-astro-cream/90 leading-relaxed italic">
                  "{rev.text}"
                </p>
              </div>

              <div className="pt-6 border-t border-astro-border/50 flex items-center justify-between">
                <div>
                  <h4 className="font-serif font-bold text-sm text-astro-gold">
                    {rev.name}
                  </h4>
                  <p className="text-[11px] text-astro-creamMuted">{rev.city}</p>
                </div>

                <span className="inline-flex items-center gap-1 text-[10px] text-emerald-400 bg-emerald-950/60 px-2 py-0.5 rounded-full border border-emerald-500/20">
                  <CheckCircle2 className="w-3 h-3" />
                  {rev.date}
                </span>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};
