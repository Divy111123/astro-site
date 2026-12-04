import React, { useState, useEffect } from 'react';
import { useLanguage } from '../context/LanguageContext';
import { Sparkles, Globe, Menu, X, Shield, PhoneCall } from 'lucide-react';

export const Navbar = ({ onOpenBooking, onOpenAdmin }) => {
  const { language, setLanguage, t } = useLanguage();
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 30);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { label: t('nav.home'), href: '#home' },
    { label: t('nav.about'), href: '#about' },
    { label: t('nav.services'), href: '#services' },
    { label: t('nav.pricing'), href: '#pricing' },
    { label: t('nav.howItWorks'), href: '#how-it-works' },
    { label: t('nav.testimonials'), href: '#reviews' },
    { label: t('nav.faq'), href: '#faq' },
  ];

  return (
    <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
      scrolled 
        ? 'bg-astro-darkest/90 backdrop-blur-md border-b border-astro-gold/20 shadow-lg py-3' 
        : 'bg-transparent py-4'
    }`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          
          {/* Brand Logo with celestial motif */}
          <a href="#home" className="flex items-center gap-3 group">
            <div className="w-10 h-10 rounded-full border-2 border-astro-gold bg-astro-card flex items-center justify-center shadow-gold-glow group-hover:scale-105 transition-transform duration-300">
              <span className="text-astro-gold font-serif font-black text-xl">ரா</span>
            </div>
            <div>
              <span className="font-serif font-bold text-xl tracking-wider text-astro-gold group-hover:text-astro-goldLight transition-colors">
                {t('brand.name')}
              </span>
              <p className="text-[10px] text-astro-creamMuted uppercase tracking-widest hidden sm:block">
                {t('brand.tagline')}
              </p>
            </div>
          </a>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-6">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-sm font-medium text-astro-cream/80 hover:text-astro-gold transition-colors duration-200"
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Right Controls: Language Switcher + Book CTA + Admin shortcut */}
          <div className="flex items-center gap-3">
            
            {/* Dynamic Language Switcher */}
            <div className="flex items-center bg-astro-card border border-astro-gold/30 rounded-full p-1 shadow-inner">
              <button
                onClick={() => setLanguage('en')}
                className={`px-3 py-1 rounded-full text-xs font-semibold transition-all duration-200 ${
                  language === 'en'
                    ? 'bg-astro-gold text-astro-darkest shadow-sm'
                    : 'text-astro-cream/70 hover:text-astro-gold'
                }`}
                title="Switch to English"
              >
                EN
              </button>
              <button
                onClick={() => setLanguage('ta')}
                className={`px-3 py-1 rounded-full text-xs font-semibold transition-all duration-200 ${
                  language === 'ta'
                    ? 'bg-astro-gold text-astro-darkest shadow-sm font-tamil'
                    : 'text-astro-cream/70 hover:text-astro-gold font-tamil'
                }`}
                title="தமிழுக்கு மாற்றுக"
              >
                தமிழ்
              </button>
            </div>

            {/* Book Consultation Button */}
            <button
              onClick={onOpenBooking}
              className="hidden sm:inline-flex items-center gap-2 px-4 py-2 rounded-full bg-gradient-to-r from-astro-goldDark via-astro-gold to-astro-goldLight text-astro-darkest font-semibold text-xs uppercase tracking-wider shadow-gold-glow hover:brightness-110 active:scale-95 transition-all duration-200"
            >
              <Sparkles className="w-3.5 h-3.5" />
              <span>{t('nav.bookBtn')}</span>
            </button>

            {/* Admin shortcut */}
            <button
              onClick={onOpenAdmin}
              className="p-2 rounded-full border border-astro-border hover:border-astro-gold/40 text-astro-creamMuted hover:text-astro-gold transition-colors"
              title={t('nav.adminBtn')}
            >
              <Shield className="w-4 h-4" />
            </button>

            {/* Mobile menu toggle button */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="lg:hidden p-2 text-astro-gold"
              aria-label="Toggle menu"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-astro-darkest/95 backdrop-blur-xl border-b border-astro-gold/20 px-6 py-6 space-y-4">
          <div className="flex flex-col gap-3">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className="text-base text-astro-cream hover:text-astro-gold py-1"
              >
                {link.label}
              </a>
            ))}
          </div>

          <div className="pt-4 border-t border-astro-border flex flex-col gap-3">
            <button
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenBooking();
              }}
              className="w-full py-3 rounded-full bg-gradient-to-r from-astro-gold to-astro-goldLight text-astro-darkest font-bold text-sm tracking-wide text-center shadow-gold-glow flex items-center justify-center gap-2"
            >
              <Sparkles className="w-4 h-4" />
              <span>{t('nav.bookBtn')} (₹299)</span>
            </button>
          </div>
        </div>
      )}
    </header>
  );
};
