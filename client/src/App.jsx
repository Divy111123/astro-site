import React, { useState } from 'react';
import { LanguageProvider, useLanguage } from './context/LanguageContext';
import { CelestialBackground } from './components/CelestialBackground';
import { Navbar } from './components/Navbar';
import { OpeningOfferBanner } from './components/OpeningOfferBanner';
import { Hero } from './components/Hero';
import { AboutSection } from './components/AboutSection';
import { ServicesSection } from './components/ServicesSection';
import { HowItWorksSection } from './components/HowItWorksSection';
import { PricingCard } from './components/PricingCard';
import { BookingWizard } from './components/BookingWizard';
import { PaymentModal } from './components/PaymentModal';
import { ConfirmationModal } from './components/ConfirmationModal';
import { TestimonialsSection } from './components/TestimonialsSection';
import { FaqSection } from './components/FaqSection';
import { Footer } from './components/Footer';
import { AdminDashboard } from './components/AdminDashboard';

function MainApp() {
  const { t } = useLanguage();

  // Booking Flow State
  const [preselectedService, setPreselectedService] = useState(null);
  const [pendingBooking, setPendingBooking] = useState(null);
  const [confirmedBooking, setConfirmedBooking] = useState(null);
  const [adminOpen, setAdminOpen] = useState(false);

  const scrollToBooking = () => {
    const el = document.getElementById('booking-section');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const scrollToServices = () => {
    const el = document.getElementById('services');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleSelectService = (serviceTitle) => {
    setPreselectedService(serviceTitle);
    scrollToBooking();
  };

  const handleBookingCreated = (booking) => {
    // Booking created in database with status PENDING, now trigger payment modal
    setPendingBooking(booking);
  };

  const handlePaymentSuccess = (booking) => {
    // Payment verified cryptographically on server, now confirmed!
    setPendingBooking(null);
    setConfirmedBooking(booking);
  };

  const handleBookAnother = () => {
    setConfirmedBooking(null);
    scrollToBooking();
  };

  return (
    <div className="min-h-screen bg-astro-darkest text-astro-cream font-sans relative selection:bg-astro-gold selection:text-astro-darkest">
      
      {/* Dynamic Starfield Canvas Background */}
      <CelestialBackground />

      {/* Main Content Layout */}
      <div className="relative z-10 flex flex-col min-h-screen">
        
        {/* Navigation Bar */}
        <Navbar
          onOpenBooking={scrollToBooking}
          onOpenAdmin={() => setAdminOpen(true)}
        />

        <main className="flex-grow">
          {/* Top Hero Section */}
          <Hero
            onBookClick={scrollToBooking}
            onExploreClick={scrollToServices}
          />

          {/* Sticky/Prominent Opening Offer Banner */}
          <OpeningOfferBanner
            onClaimOffer={scrollToBooking}
          />

          {/* About Astro by Ramar & Guruji */}
          <AboutSection />

          {/* Astrology Services Grid */}
          <ServicesSection
            onSelectService={handleSelectService}
          />

          {/* How It Works 4-Step Process */}
          <HowItWorksSection />

          {/* Premium Pricing Card (₹299 Offer Highlight) */}
          <PricingCard
            onBookNow={scrollToBooking}
          />

          {/* Functional 2-Hour Appointment Booking System */}
          <BookingWizard
            preselectedService={preselectedService}
            onBookingCreated={handleBookingCreated}
          />

          {/* Authentic Testimonials */}
          <TestimonialsSection />

          {/* Frequently Asked Questions */}
          <FaqSection />
        </main>

        {/* Footer */}
        <Footer
          onOpenAdmin={() => setAdminOpen(true)}
          onOpenBooking={scrollToBooking}
        />

      </div>

      {/* Payment Modal for Pending Booking */}
      {pendingBooking && (
        <PaymentModal
          booking={pendingBooking}
          onClose={() => setPendingBooking(null)}
          onPaymentSuccess={handlePaymentSuccess}
        />
      )}

      {/* Booking Confirmation Celebration Modal */}
      {confirmedBooking && (
        <ConfirmationModal
          booking={confirmedBooking}
          onClose={() => setConfirmedBooking(null)}
          onBookAnother={handleBookAnother}
        />
      )}

      {/* Secure Admin Dashboard */}
      <AdminDashboard
        isOpen={adminOpen}
        onClose={() => setAdminOpen(false)}
      />

    </div>
  );
}

export default function App() {
  return (
    <LanguageProvider>
      <MainApp />
    </LanguageProvider>
  );
}
