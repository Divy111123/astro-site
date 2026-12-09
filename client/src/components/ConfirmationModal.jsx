import React, { useEffect } from 'react';
import { useLanguage } from '../context/LanguageContext';
import confetti from 'canvas-confetti';
import { 
  CheckCircle2, 
  Calendar, 
  Clock, 
  User, 
  Globe, 
  MessageCircle, 
  Printer, 
  ShieldCheck, 
  Sparkles,
  MapPin,
  CalendarCheck,
  ArrowRight
} from 'lucide-react';

export const ConfirmationModal = ({ booking, onClose, onBookAnother }) => {
  const { t, language } = useLanguage();

  useEffect(() => {
    // Launch gold & emerald celebratory confetti
    try {
      confetti({
        particleCount: 80,
        spread: 70,
        origin: { y: 0.6 },
        colors: ['#e6c875', '#0a271d', '#fdf2b8', '#1b4d3c']
      });
    } catch (e) {}
  }, []);

  if (!booking) return null;

  // WhatsApp prefilled message
  const whatsappNumber = "919750030074";
  const whatsappMessage = encodeURIComponent(
    `Vanakkam Astro Ramar! I have booked a 2-hour Jathagam consultation.\n\n` +
    `• Booking Ref: ${booking.bookingReference}\n` +
    `• Name: ${booking.fullName}\n` +
    `• Date: ${booking.consultationDate}\n` +
    `• Slot: ${booking.slotTime}\n` +
    `• Language: ${booking.preferredLanguage === 'ta' ? 'Tamil' : 'English'}\n` +
    `• Payment: ₹299 Verified & Confirmed\n\n` +
    `Kindly confirm my consultation session.`
  );
  const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${whatsappMessage}`;

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-astro-darkest/90 backdrop-blur-md overflow-y-auto">
      <div className="relative w-full max-w-2xl rounded-3xl glass-panel-gold border-2 border-astro-gold shadow-gold-glow-lg p-6 sm:p-10 space-y-6 my-8 animate-in fade-in zoom-in-95 duration-300">
        
        {/* Success Icon & Divine Header */}
        <div className="text-center space-y-3">
          <div className="w-16 h-16 rounded-full bg-astro-card border-2 border-astro-gold text-astro-gold flex items-center justify-center mx-auto shadow-gold-glow">
            <CheckCircle2 className="w-9 h-9 text-emerald-400" />
          </div>

          <h2 className="text-2xl sm:text-3xl font-serif font-black text-astro-cream">
            {t('confirmation.heading')}
          </h2>

          <p className="text-xs sm:text-sm text-astro-goldLight max-w-lg mx-auto">
            {t('confirmation.subheading')}
          </p>
        </div>

        {/* Official Booking Receipt Slip */}
        <div id="booking-receipt" className="rounded-2xl bg-astro-darkest/90 border border-astro-gold/40 p-6 space-y-4 shadow-inner">
          
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-2 border-b border-astro-border/80 pb-4">
            <div>
              <span className="text-[10px] uppercase tracking-widest text-astro-creamMuted">
                {t('confirmation.bookingId')}
              </span>
              <p className="font-mono font-black text-lg sm:text-xl text-astro-gold">
                {booking.bookingReference}
              </p>
            </div>
            
            <div className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold ${
              booking.paymentStatus === 'CONFIRMED'
                ? 'bg-emerald-950 border border-emerald-500/40 text-emerald-300'
                : 'bg-amber-950 border border-amber-500/40 text-amber-300'
            }`}>
              <ShieldCheck className="w-3.5 h-3.5" />
              <span>
                {booking.paymentStatus === 'CONFIRMED'
                  ? t('confirmation.paymentVerified')
                  : `UNDER VERIFICATION (₹${booking.amountPaid} • UTR: ${booking.utrNumber || 'Submitted'})`}
              </span>
            </div>
          </div>

          {/* Key Appointment Details Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
            <div>
              <span className="text-astro-creamMuted block">{t('confirmation.customerName')}:</span>
              <span className="font-bold text-sm text-astro-cream">{booking.fullName}</span>
            </div>

            <div>
              <span className="text-astro-creamMuted block">Mobile / WhatsApp:</span>
              <span className="font-semibold text-astro-cream">{booking.mobile}</span>
            </div>

            <div>
              <span className="text-astro-creamMuted block">{t('confirmation.consultationDate')}:</span>
              <span className="font-bold text-sm text-astro-gold flex items-center gap-1.5 mt-0.5">
                <Calendar className="w-3.5 h-3.5" />
                {booking.consultationDate}
              </span>
            </div>

            <div>
              <span className="text-astro-creamMuted block">{t('confirmation.timeSlot')}:</span>
              <span className="font-bold text-sm text-astro-gold flex items-center gap-1.5 mt-0.5">
                <Clock className="w-3.5 h-3.5" />
                {booking.slotTime} ({t('confirmation.durationNotice')})
              </span>
            </div>

            <div>
              <span className="text-astro-creamMuted block">{t('confirmation.language')}:</span>
              <span className="font-semibold text-astro-cream uppercase">
                {booking.preferredLanguage === 'ta' ? 'தமிழ் (Tamil)' : 'English'}
              </span>
            </div>

            <div>
              <span className="text-astro-creamMuted block">Consultation Mode:</span>
              <span className="font-semibold text-astro-cream">
                Direct Phone Call / Google Meet
              </span>
            </div>
          </div>

          {/* Customer Birth Information */}
          <div className="pt-3 border-t border-astro-border/60">
            <span className="text-[11px] font-bold uppercase tracking-wider text-astro-gold block mb-2">
              {t('confirmation.birthDetailsTitle')}
            </span>
            <div className="grid grid-cols-3 gap-2 text-[11px] bg-astro-card/70 p-3 rounded-xl border border-astro-border">
              <div>
                <span className="text-astro-creamMuted block">{t('confirmation.dob')}:</span>
                <span className="font-semibold text-astro-cream">{booking.dob}</span>
              </div>
              <div>
                <span className="text-astro-creamMuted block">{t('confirmation.tob')}:</span>
                <span className="font-semibold text-astro-cream">{booking.tob}</span>
              </div>
              <div>
                <span className="text-astro-creamMuted block">{t('confirmation.pob')}:</span>
                <span className="font-semibold text-astro-cream truncate block">{booking.pob}</span>
              </div>
            </div>
          </div>

        </div>

        {/* Guidelines Box */}
        <div className="rounded-2xl bg-astro-card/80 border border-astro-border p-4 space-y-2 text-xs text-astro-cream/90">
          <p className="font-bold text-astro-gold text-xs uppercase tracking-wider">
            {t('confirmation.guidelinesTitle')}
          </p>
          <ul className="space-y-1.5 list-disc list-inside text-astro-creamMuted text-[11px]">
            <li>{t('confirmation.guideline1')}</li>
            <li>{t('confirmation.guideline2')}</li>
            <li>{t('confirmation.guideline3')}</li>
          </ul>
        </div>

        {/* Action Buttons: WhatsApp + Print + Close */}
        <div className="flex flex-col sm:flex-row items-center gap-3 pt-2">
          
          {/* Direct WhatsApp Contact Button */}
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full sm:flex-1 py-3.5 px-4 rounded-xl bg-gradient-to-r from-emerald-600 to-green-500 hover:brightness-110 text-white font-bold text-xs uppercase tracking-wider shadow-lg flex items-center justify-center gap-2 transition-all"
          >
            <MessageCircle className="w-4 h-4 fill-current" />
            <span>{t('confirmation.whatsappBtn')}</span>
          </a>

          {/* Print Slip Button */}
          <button
            onClick={handlePrint}
            className="w-full sm:w-auto py-3.5 px-5 rounded-xl border border-astro-gold/40 hover:border-astro-gold text-astro-cream hover:text-astro-gold text-xs font-semibold flex items-center justify-center gap-2 transition-colors"
          >
            <Printer className="w-4 h-4 text-astro-gold" />
            <span>{t('confirmation.printBtn')}</span>
          </button>

          {/* Done / Book Another */}
          <button
            onClick={onBookAnother}
            className="w-full sm:w-auto py-3.5 px-5 rounded-xl bg-astro-card hover:bg-astro-cardHover text-astro-cream text-xs font-semibold flex items-center justify-center gap-1.5 transition-colors"
          >
            <span>{t('confirmation.bookAnotherBtn')}</span>
          </button>

        </div>

      </div>
    </div>
  );
};
