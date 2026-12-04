import React from 'react';
import { useLanguage } from '../context/LanguageContext';
import { Phone, Mail, MapPin, Sparkles, MessageCircle, Heart, Shield } from 'lucide-react';

export const Footer = ({ onOpenAdmin, onOpenBooking }) => {
  const { t } = useLanguage();

  return (
    <footer id="contact" className="bg-astro-darkest relative border-t border-astro-gold/20 pt-16 pb-12 text-astro-cream">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 pb-12 border-b border-astro-border/50">
          
          {/* Brand & Story Column */}
          <div className="lg:col-span-5 space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full border-2 border-astro-gold bg-astro-card flex items-center justify-center shadow-gold-glow">
                <span className="text-astro-gold font-serif font-black text-xl">ரா</span>
              </div>
              <div>
                <span className="font-serif font-bold text-xl tracking-wider text-astro-gold">
                  {t('brand.name')}
                </span>
                <p className="text-[10px] text-astro-creamMuted uppercase tracking-widest">
                  {t('brand.tagline')}
                </p>
              </div>
            </div>

            <p className="text-xs sm:text-sm text-astro-creamMuted leading-relaxed max-w-sm">
              {t('footer.about')}
            </p>

            <div className="pt-2">
              <a
                href="https://wa.me/919750030074"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-emerald-950 border border-emerald-500/40 text-emerald-300 hover:text-emerald-200 text-xs font-semibold shadow-sm transition-colors"
              >
                <MessageCircle className="w-4 h-4 fill-current" />
                <span>{t('contact.whatsappCta')}</span>
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div className="lg:col-span-3 space-y-3">
            <h4 className="font-serif font-bold text-sm text-astro-gold uppercase tracking-wider">
              {t('footer.quickLinks')}
            </h4>
            <ul className="space-y-2 text-xs text-astro-creamMuted">
              <li><a href="#home" className="hover:text-astro-gold transition-colors">{t('nav.home')}</a></li>
              <li><a href="#about" className="hover:text-astro-gold transition-colors">{t('nav.about')}</a></li>
              <li><a href="#services" className="hover:text-astro-gold transition-colors">{t('nav.services')}</a></li>
              <li><a href="#pricing" className="hover:text-astro-gold transition-colors">{t('nav.pricing')}</a></li>
              <li><a href="#how-it-works" className="hover:text-astro-gold transition-colors">{t('nav.howItWorks')}</a></li>
              <li><a href="#reviews" className="hover:text-astro-gold transition-colors">{t('nav.testimonials')}</a></li>
              <li><a href="#faq" className="hover:text-astro-gold transition-colors">{t('nav.faq')}</a></li>
            </ul>
          </div>

          {/* Contact Details */}
          <div className="lg:col-span-4 space-y-3">
            <h4 className="font-serif font-bold text-sm text-astro-gold uppercase tracking-wider">
              {t('contact.title')}
            </h4>
            <div className="space-y-2.5 text-xs text-astro-creamMuted">
              <div className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-astro-gold flex-shrink-0" />
                <span>{t('contact.phone')}</span>
              </div>
              <div className="flex items-center gap-2.5">
                <MessageCircle className="w-4 h-4 text-emerald-400 flex-shrink-0" />
                <span>WhatsApp: {t('contact.whatsapp')}</span>
              </div>
              <div className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 text-astro-gold flex-shrink-0" />
                <span>{t('contact.email')}</span>
              </div>
              <div className="flex items-center gap-2.5">
                <MapPin className="w-4 h-4 text-astro-gold flex-shrink-0" />
                <span>{t('contact.address')}</span>
              </div>
            </div>

            <div className="pt-2">
              <button
                onClick={onOpenBooking}
                className="w-full py-2.5 rounded-xl bg-astro-card hover:bg-astro-cardHover border border-astro-gold/30 text-astro-gold text-xs font-bold uppercase tracking-wider transition-colors flex items-center justify-center gap-2"
              >
                <Sparkles className="w-3.5 h-3.5" />
                <span>Book 2-Hour Slot (₹299)</span>
              </button>
            </div>
          </div>

        </div>

        {/* Bottom row: disclaimer & admin portal link */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-[11px] text-astro-creamMuted">
          <p className="text-center sm:text-left max-w-xl">
            {t('footer.legalNotice')}
          </p>

          <div className="flex items-center gap-4">
            <button
              onClick={onOpenAdmin}
              className="hover:text-astro-gold text-astro-creamMuted/70 flex items-center gap-1 transition-colors"
            >
              <Shield className="w-3 h-3 text-astro-gold" />
              <span>{t('nav.adminBtn')}</span>
            </button>
            <span>•</span>
            <p>© {new Date().getFullYear()} {t('footer.copyright')}</p>
          </div>
        </div>

      </div>
    </footer>
  );
};
