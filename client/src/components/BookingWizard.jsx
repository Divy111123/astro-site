import React, { useState, useEffect } from 'react';
import { useLanguage } from '../context/LanguageContext';
import { 
  Calendar as CalendarIcon, 
  Clock, 
  User, 
  Phone, 
  Mail, 
  Globe, 
  MapPin, 
  HelpCircle, 
  Check, 
  AlertCircle, 
  Sparkles, 
  ArrowRight,
  ShieldCheck,
  Lock
} from 'lucide-react';

export const BookingWizard = ({ preselectedService, onBookingCreated }) => {
  const { t, language } = useLanguage();

  // Tomorrow's date formatted as YYYY-MM-DD for initial default
  const getTomorrowDate = () => {
    const d = new Date();
    d.setDate(d.getDate() + 1);
    return d.toISOString().split('T')[0];
  };

  // Form State
  const [formData, setFormData] = useState({
    fullName: '',
    mobile: '',
    email: '',
    preferredLanguage: language || 'en',
    dob: '',
    tob: '',
    pob: '',
    gender: 'Unspecified',
    consultationDate: getTomorrowDate(),
    slotTime: '',
    additionalQuestions: preselectedService ? `Consultation regarding: ${preselectedService}` : '',
  });

  // Slot availability state from API
  const [slotsState, setSlotsState] = useState({
    loading: false,
    isBlocked: false,
    reason: null,
    slots: [],
    error: null
  });

  const [submitting, setSubmitting] = useState(false);
  const [formErrors, setFormErrors] = useState({});
  const [apiError, setApiError] = useState(null);

  // Sync preferred language with global language toggle if user hasn't explicitly changed it
  useEffect(() => {
    setFormData(prev => ({ ...prev, preferredLanguage: language }));
  }, [language]);

  // Fetch slot availability from backend when consultationDate changes
  useEffect(() => {
    if (!formData.consultationDate) return;

    const fetchAvailability = async () => {
      setSlotsState(prev => ({ ...prev, loading: true, error: null }));
      try {
        const res = await fetch(`/api/slots/availability?date=${formData.consultationDate}`);
        const data = await res.json();

        if (data.success) {
          setSlotsState({
            loading: false,
            isBlocked: Boolean(data.isBlocked),
            reason: data.reason,
            slots: data.slots || [],
            error: null
          });

          // If current selected slot is not available in the new date, reset it
          if (formData.slotTime) {
            const currentSlot = (data.slots || []).find(s => s.time === formData.slotTime);
            if (!currentSlot || !currentSlot.available) {
              setFormData(prev => ({ ...prev, slotTime: '' }));
            }
          }
        } else {
          setSlotsState(prev => ({
            ...prev,
            loading: false,
            error: data.message || "Could not fetch slot availability."
          }));
        }
      } catch (err) {
        setSlotsState(prev => ({
          ...prev,
          loading: false,
          error: "Failed to connect to slot server. Please check your network."
        }));
      }
    };

    fetchAvailability();
  }, [formData.consultationDate]);

  const handleInputChange = (field, value) => {
    setFormData(prev => ({ ...prev, [field]: value }));
    if (formErrors[field]) {
      setFormErrors(prev => ({ ...prev, [field]: null }));
    }
    setApiError(null);
  };

  const quickCities = ["Chennai", "Madurai", "Coimbatore", "Tiruchirappalli", "Salem", "Tirunelveli", "Bengaluru"];

  const validateForm = () => {
    const errors = {};
    if (!formData.fullName.trim()) errors.fullName = t('booking.errName');
    if (!formData.mobile.trim() || !/^\+?[0-9\s\-]{8,15}$/.test(formData.mobile.trim())) {
      errors.mobile = t('booking.errMobile');
    }
    if (!formData.dob) errors.dob = t('booking.errDob');
    if (!formData.tob) errors.tob = t('booking.errTob');
    if (!formData.pob.trim()) errors.pob = t('booking.errPob');
    if (!formData.consultationDate) errors.consultationDate = t('booking.errDate');
    if (!formData.slotTime) errors.slotTime = t('booking.errSlot');

    setFormErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const handleBookingSubmit = async (e) => {
    e.preventDefault();
    if (!validateForm()) {
      // Scroll to first error
      window.scrollTo({ top: document.getElementById('booking-section')?.offsetTop - 80, behavior: 'smooth' });
      return;
    }

    setSubmitting(true);
    setApiError(null);

    try {
      const response = await fetch('/api/bookings', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData)
      });

      const result = await response.json();

      if (response.ok && result.success) {
        // Successfully created pending booking & reserved slot! Pass to payment step
        onBookingCreated(result.booking);
      } else {
        setApiError(result.message || t('booking.errSlotTaken'));
        // Refresh slot availability
        const refresh = await fetch(`/api/slots/availability?date=${formData.consultationDate}`);
        const refreshData = await refresh.json();
        if (refreshData.success) {
          setSlotsState(prev => ({
            ...prev,
            isBlocked: Boolean(refreshData.isBlocked),
            slots: refreshData.slots || []
          }));
        }
      }
    } catch (err) {
      setApiError("Network error while reserving consultation. Please try again.");
    } finally {
      setSubmitting(false);
    }
  };

  // Min date: tomorrow, Max date: 90 days from now
  const minDate = new Date().toISOString().split('T')[0];
  const maxDate = new Date(Date.now() + 90 * 24 * 60 * 60 * 1000).toISOString().split('T')[0];

  return (
    <section id="booking-section" className="py-20 bg-astro-dark relative border-t border-astro-border/40">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-14">
          <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-astro-card border border-astro-gold/30 text-xs font-semibold text-astro-gold uppercase tracking-wider">
            <Sparkles className="w-3.5 h-3.5" />
            {t('booking.badge')}
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-serif font-black text-astro-cream">
            {t('booking.title')}
          </h2>
          <p className="text-base text-astro-creamMuted">
            {t('booking.subtitle')}
          </p>
        </div>

        {/* Form Container */}
        <form onSubmit={handleBookingSubmit} className="max-w-5xl mx-auto">
          
          {apiError && (
            <div className="mb-8 p-4 rounded-2xl bg-red-950/80 border border-red-500/50 text-red-200 flex items-start gap-3 shadow-lg">
              <AlertCircle className="w-5 h-5 text-red-400 flex-shrink-0 mt-0.5" />
              <div>
                <p className="font-semibold text-sm">Appointment Reservation Notice</p>
                <p className="text-xs mt-0.5">{apiError}</p>
              </div>
            </div>
          )}

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            
            {/* Left 7 Columns: Date, Slots, and Birth Details */}
            <div className="lg:col-span-8 space-y-8">
              
              {/* STEP 1: DATE & 2-HOUR SLOTS SELECTION */}
              <div className="rounded-2xl glass-panel p-6 sm:p-8 space-y-6">
                
                <div className="flex items-center justify-between border-b border-astro-border/60 pb-4">
                  <div className="flex items-center gap-2.5">
                    <div className="w-8 h-8 rounded-full bg-astro-gold/20 border border-astro-gold text-astro-gold flex items-center justify-center font-bold text-xs">
                      1
                    </div>
                    <h3 className="font-serif font-bold text-lg text-astro-cream">
                      {t('booking.stepHeaderSlot')}
                    </h3>
                  </div>
                  <span className="text-[11px] font-semibold text-astro-gold flex items-center gap-1 bg-astro-card px-2.5 py-1 rounded-full border border-astro-gold/30">
                    <Clock className="w-3 h-3" />
                    Strict 2-Hour Duration
                  </span>
                </div>

                {/* Consultation Date Picker */}
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-astro-gold mb-2">
                    {t('booking.dateLabel')} *
                  </label>
                  <div className="relative">
                    <input
                      type="date"
                      min={minDate}
                      max={maxDate}
                      value={formData.consultationDate}
                      onChange={(e) => handleInputChange('consultationDate', e.target.value)}
                      className="w-full bg-astro-darkest/90 border border-astro-border focus:border-astro-gold focus:ring-1 focus:ring-astro-gold rounded-xl px-4 py-3 text-sm text-astro-cream outline-none transition-all cursor-pointer"
                    />
                    <CalendarIcon className="w-4 h-4 text-astro-gold absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none" />
                  </div>
                  {formErrors.consultationDate && (
                    <p className="text-red-400 text-xs mt-1.5">{formErrors.consultationDate}</p>
                  )}
                </div>

                {/* Slot Availability Grid */}
                <div>
                  <div className="flex items-center justify-between mb-3">
                    <label className="text-xs font-semibold uppercase tracking-wider text-astro-gold">
                      {t('booking.slotsAvailableLabel')} *
                    </label>
                    <span className="text-[10px] text-astro-creamMuted">
                      No double booking guaranteed
                    </span>
                  </div>

                  {slotsState.loading ? (
                    <div className="p-8 text-center rounded-xl bg-astro-darkest/40 border border-astro-border">
                      <div className="w-6 h-6 border-2 border-astro-gold border-t-transparent rounded-full animate-spin mx-auto mb-2" />
                      <p className="text-xs text-astro-creamMuted">Checking real-time calendar availability...</p>
                    </div>
                  ) : slotsState.isBlocked ? (
                    <div className="p-6 rounded-xl bg-amber-950/40 border border-amber-600/40 text-amber-200 text-center space-y-2">
                      <Lock className="w-6 h-6 text-amber-400 mx-auto" />
                      <p className="font-semibold text-sm">Date Currently Unavailable</p>
                      <p className="text-xs text-amber-300/80">
                        {slotsState.reason || t('booking.noSlotsWarning')}
                      </p>
                    </div>
                  ) : (
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      {slotsState.slots.map((slot) => {
                        const isSelected = formData.slotTime === slot.time;
                        const isAvailable = slot.available;

                        return (
                          <button
                            key={slot.id}
                            type="button"
                            disabled={!isAvailable}
                            onClick={() => handleInputChange('slotTime', slot.time)}
                            className={`p-3.5 rounded-xl border text-left transition-all duration-200 flex flex-col justify-between ${
                              !isAvailable
                                ? 'bg-astro-darkest/30 border-astro-border/30 opacity-40 cursor-not-allowed'
                                : isSelected
                                ? 'bg-astro-card border-astro-gold shadow-gold-glow ring-2 ring-astro-gold'
                                : 'bg-astro-darkest/70 border-astro-border hover:border-astro-gold/50 cursor-pointer'
                            }`}
                          >
                            <div className="flex items-center justify-between w-full">
                              <span className="font-serif font-bold text-sm text-astro-cream">
                                {slot.time}
                              </span>
                              <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${
                                !isAvailable
                                  ? 'bg-red-950 text-red-300'
                                  : isSelected
                                  ? 'bg-astro-gold text-astro-darkest'
                                  : 'bg-emerald-950 text-emerald-300'
                              }`}>
                                {!isAvailable
                                  ? t('booking.slotStatusBooked')
                                  : isSelected
                                  ? t('booking.slotStatusSelected')
                                  : t('booking.slotStatusAvailable')}
                              </span>
                            </div>
                            <span className="text-[11px] text-astro-creamMuted mt-1">
                              {slot.label || "2-Hour Consultation"}
                            </span>
                          </button>
                        );
                      })}
                    </div>
                  )}

                  {formErrors.slotTime && (
                    <p className="text-red-400 text-xs mt-2">{formErrors.slotTime}</p>
                  )}
                </div>

              </div>

              {/* STEP 2: BIRTH DETAILS & PERSONAL INFO */}
              <div className="rounded-2xl glass-panel p-6 sm:p-8 space-y-6">
                
                <div className="flex items-center justify-between border-b border-astro-border/60 pb-4">
                  <div className="flex items-center gap-2.5">
                    <div className="w-8 h-8 rounded-full bg-astro-gold/20 border border-astro-gold text-astro-gold flex items-center justify-center font-bold text-xs">
                      2
                    </div>
                    <h3 className="font-serif font-bold text-lg text-astro-cream">
                      {t('booking.stepHeaderDetails')}
                    </h3>
                  </div>
                  <span className="text-[11px] text-astro-creamMuted">
                    Accurate details ensure exact Jathagam
                  </span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  
                  {/* Full Name */}
                  <div className="sm:col-span-2">
                    <label className="block text-xs font-semibold uppercase tracking-wider text-astro-gold mb-1.5">
                      {t('booking.fullNameLabel')} *
                    </label>
                    <div className="relative">
                      <input
                        type="text"
                        placeholder={t('booking.fullNamePlaceholder')}
                        value={formData.fullName}
                        onChange={(e) => handleInputChange('fullName', e.target.value)}
                        className="w-full bg-astro-darkest/90 border border-astro-border focus:border-astro-gold focus:ring-1 focus:ring-astro-gold rounded-xl px-4 py-3 text-sm text-astro-cream outline-none"
                      />
                      <User className="w-4 h-4 text-astro-gold absolute right-4 top-1/2 -translate-y-1/2" />
                    </div>
                    {formErrors.fullName && <p className="text-red-400 text-xs mt-1">{formErrors.fullName}</p>}
                  </div>

                  {/* Mobile Number */}
                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-wider text-astro-gold mb-1.5">
                      {t('booking.mobileLabel')} *
                    </label>
                    <div className="relative">
                      <input
                        type="tel"
                        placeholder={t('booking.mobilePlaceholder')}
                        value={formData.mobile}
                        onChange={(e) => handleInputChange('mobile', e.target.value)}
                        className="w-full bg-astro-darkest/90 border border-astro-border focus:border-astro-gold focus:ring-1 focus:ring-astro-gold rounded-xl px-4 py-3 text-sm text-astro-cream outline-none"
                      />
                      <Phone className="w-4 h-4 text-astro-gold absolute right-4 top-1/2 -translate-y-1/2" />
                    </div>
                    {formErrors.mobile && <p className="text-red-400 text-xs mt-1">{formErrors.mobile}</p>}
                  </div>

                  {/* Email (Optional) */}
                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-wider text-astro-gold mb-1.5">
                      {t('booking.emailLabel')}
                    </label>
                    <div className="relative">
                      <input
                        type="email"
                        placeholder={t('booking.emailPlaceholder')}
                        value={formData.email}
                        onChange={(e) => handleInputChange('email', e.target.value)}
                        className="w-full bg-astro-darkest/90 border border-astro-border focus:border-astro-gold focus:ring-1 focus:ring-astro-gold rounded-xl px-4 py-3 text-sm text-astro-cream outline-none"
                      />
                      <Mail className="w-4 h-4 text-astro-gold absolute right-4 top-1/2 -translate-y-1/2" />
                    </div>
                  </div>

                  {/* Preferred Language */}
                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-wider text-astro-gold mb-1.5">
                      {t('booking.languageLabel')} *
                    </label>
                    <select
                      value={formData.preferredLanguage}
                      onChange={(e) => handleInputChange('preferredLanguage', e.target.value)}
                      className="w-full bg-astro-darkest/90 border border-astro-border focus:border-astro-gold focus:ring-1 focus:ring-astro-gold rounded-xl px-4 py-3 text-sm text-astro-cream outline-none cursor-pointer"
                    >
                      <option value="ta">{t('booking.langOptionTa')}</option>
                      <option value="en">{t('booking.langOptionEn')}</option>
                    </select>
                  </div>

                  {/* Gender (Optional) */}
                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-wider text-astro-gold mb-1.5">
                      {t('booking.genderLabel')}
                    </label>
                    <select
                      value={formData.gender}
                      onChange={(e) => handleInputChange('gender', e.target.value)}
                      className="w-full bg-astro-darkest/90 border border-astro-border focus:border-astro-gold focus:ring-1 focus:ring-astro-gold rounded-xl px-4 py-3 text-sm text-astro-cream outline-none cursor-pointer"
                    >
                      <option value="Unspecified">{t('booking.genderPlaceholder')}</option>
                      <option value="Male">{t('booking.genderMale')}</option>
                      <option value="Female">{t('booking.genderFemale')}</option>
                      <option value="Other">{t('booking.genderOther')}</option>
                    </select>
                  </div>

                  {/* Date of Birth */}
                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-wider text-astro-gold mb-1.5">
                      {t('booking.dobLabel')} *
                    </label>
                    <input
                      type="date"
                      value={formData.dob}
                      onChange={(e) => handleInputChange('dob', e.target.value)}
                      className="w-full bg-astro-darkest/90 border border-astro-border focus:border-astro-gold focus:ring-1 focus:ring-astro-gold rounded-xl px-4 py-3 text-sm text-astro-cream outline-none cursor-pointer"
                    />
                    {formErrors.dob && <p className="text-red-400 text-xs mt-1">{formErrors.dob}</p>}
                  </div>

                  {/* Time of Birth */}
                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-wider text-astro-gold mb-1.5">
                      {t('booking.tobLabel')} *
                    </label>
                    <input
                      type="time"
                      value={formData.tob}
                      onChange={(e) => handleInputChange('tob', e.target.value)}
                      className="w-full bg-astro-darkest/90 border border-astro-border focus:border-astro-gold focus:ring-1 focus:ring-astro-gold rounded-xl px-4 py-3 text-sm text-astro-cream outline-none cursor-pointer"
                    />
                    <p className="text-[10px] text-astro-creamMuted mt-1">{t('booking.tobHint')}</p>
                    {formErrors.tob && <p className="text-red-400 text-xs mt-1">{formErrors.tob}</p>}
                  </div>

                  {/* Place of Birth */}
                  <div className="sm:col-span-2">
                    <label className="block text-xs font-semibold uppercase tracking-wider text-astro-gold mb-1.5">
                      {t('booking.pobLabel')} *
                    </label>
                    <div className="relative">
                      <input
                        type="text"
                        placeholder={t('booking.pobPlaceholder')}
                        value={formData.pob}
                        onChange={(e) => handleInputChange('pob', e.target.value)}
                        className="w-full bg-astro-darkest/90 border border-astro-border focus:border-astro-gold focus:ring-1 focus:ring-astro-gold rounded-xl px-4 py-3 text-sm text-astro-cream outline-none"
                      />
                      <MapPin className="w-4 h-4 text-astro-gold absolute right-4 top-1/2 -translate-y-1/2" />
                    </div>
                    {formErrors.pob && <p className="text-red-400 text-xs mt-1">{formErrors.pob}</p>}

                    {/* Quick City Pills */}
                    <div className="flex flex-wrap items-center gap-1.5 mt-2">
                      <span className="text-[10px] text-astro-creamMuted">Quick select:</span>
                      {quickCities.map((city) => (
                        <button
                          key={city}
                          type="button"
                          onClick={() => handleInputChange('pob', city)}
                          className="text-[10px] px-2 py-0.5 rounded bg-astro-card hover:bg-astro-border border border-astro-border/50 text-astro-cream/80 hover:text-astro-gold"
                        >
                          {city}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Specific Questions / Area of Concern */}
                  <div className="sm:col-span-2">
                    <label className="block text-xs font-semibold uppercase tracking-wider text-astro-gold mb-1.5">
                      {t('booking.questionsLabel')}
                    </label>
                    <textarea
                      rows="3"
                      placeholder={t('booking.questionsPlaceholder')}
                      value={formData.additionalQuestions}
                      onChange={(e) => handleInputChange('additionalQuestions', e.target.value)}
                      className="w-full bg-astro-darkest/90 border border-astro-border focus:border-astro-gold focus:ring-1 focus:ring-astro-gold rounded-xl px-4 py-2.5 text-sm text-astro-cream outline-none resize-none"
                    />
                  </div>

                </div>

              </div>

            </div>

            {/* Right 4 Columns: Sticky Order Summary & Submit Button */}
            <div className="lg:col-span-4">
              <div className="sticky top-28 rounded-2xl glass-panel-gold p-6 space-y-6">
                
                <h3 className="font-serif font-black text-xl text-astro-gold border-b border-astro-gold/30 pb-3">
                  {t('booking.summaryTitle')}
                </h3>

                {/* Service Details */}
                <div className="space-y-3 text-xs">
                  <div className="flex justify-between items-start">
                    <span className="text-astro-creamMuted">Service:</span>
                    <span className="font-bold text-astro-cream text-right">
                      {t('booking.summaryService')}
                    </span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-astro-creamMuted">Duration:</span>
                    <span className="font-bold text-astro-gold">2 Hours Session</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-astro-creamMuted">Scope:</span>
                    <span className="font-semibold text-astro-cream">One Jathagam</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-astro-creamMuted">Language:</span>
                    <span className="font-semibold text-astro-cream uppercase">
                      {formData.preferredLanguage === 'ta' ? 'தமிழ்' : 'English'}
                    </span>
                  </div>
                  {formData.consultationDate && (
                    <div className="flex justify-between items-center">
                      <span className="text-astro-creamMuted">Date:</span>
                      <span className="font-semibold text-astro-cream">
                        {formData.consultationDate}
                      </span>
                    </div>
                  )}
                  {formData.slotTime && (
                    <div className="flex justify-between items-center">
                      <span className="text-astro-creamMuted">Slot:</span>
                      <span className="font-bold text-astro-gold">
                        {formData.slotTime}
                      </span>
                    </div>
                  )}
                </div>

                {/* Price Breakdown */}
                <div className="pt-4 border-t border-astro-border/80 space-y-2 text-xs">
                  <div className="flex justify-between items-center text-astro-creamMuted">
                    <span>{t('booking.summaryOriginal')}:</span>
                    <span className="line-through">₹499</span>
                  </div>
                  <div className="flex justify-between items-center text-emerald-400 font-semibold">
                    <span>{t('booking.summaryDiscount')}:</span>
                    <span>-₹200</span>
                  </div>
                  
                  {/* Total Amount Highlight */}
                  <div className="pt-2 border-t border-astro-gold/40 flex justify-between items-baseline">
                    <span className="font-serif font-bold text-sm text-astro-cream">
                      {t('booking.summaryTotal')}:
                    </span>
                    <span className="font-serif font-black text-3xl text-astro-gold drop-shadow-sm">
                      ₹299
                    </span>
                  </div>
                </div>

                {/* Submit / Proceed Button */}
                <button
                  type="submit"
                  disabled={submitting}
                  className="w-full py-4 rounded-xl bg-gradient-to-r from-astro-goldDark via-astro-gold to-astro-goldLight text-astro-darkest font-serif font-bold text-sm uppercase tracking-wider shadow-gold-glow hover:brightness-110 active:scale-98 transition-all duration-200 disabled:opacity-50 flex items-center justify-center gap-2"
                >
                  {submitting ? (
                    <>
                      <div className="w-4 h-4 border-2 border-astro-darkest border-t-transparent rounded-full animate-spin" />
                      <span>{t('booking.submittingBtn')}</span>
                    </>
                  ) : (
                    <>
                      <Sparkles className="w-4 h-4" />
                      <span>{t('booking.proceedToPayBtn')}</span>
                    </>
                  )}
                </button>

                {/* Security and privacy reassurance */}
                <div className="flex items-center justify-center gap-2 text-[10px] text-astro-creamMuted text-center">
                  <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
                  <span>256-bit encryption • Server slot conflict protection</span>
                </div>

              </div>
            </div>

          </div>

        </form>

      </div>
    </section>
  );
};
