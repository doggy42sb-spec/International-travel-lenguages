'use client';

import React, { useState } from 'react';
import AnnouncementBar from '@/components/AnnouncementBar';
import Navbar from '@/components/Navbar';
import HeroSection from '@/components/HeroSection';
import PartnersSection from '@/components/PartnersSection';
import DestinationCard from '@/components/DestinationCard';
import AccreditationsSection from '@/components/AccreditationsSection';
import ValleActivations from '@/components/ValleActivations';
import ContactFormSupabase from '@/components/ContactFormSupabase';
import Footer from '@/components/Footer';

export default function HomePageClient() {
  const [prefillQuote, setPrefillQuote] = useState(null);

  const handlePrefillAndScrollToForm = (quoteContext) => {
    setPrefillQuote(quoteContext);
    const contactEl = document.getElementById('contactar');
    if (contactEl) {
      contactEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <div className="home-surface">
      <AnnouncementBar />
      <Navbar />
      <main>
        <HeroSection onSelectFormQuote={handlePrefillAndScrollToForm} />
        <PartnersSection />
        <DestinationCard onQuoteDestination={handlePrefillAndScrollToForm} />
        <AccreditationsSection />
        <ValleActivations />
        <ContactFormSupabase
          prefillQuote={prefillQuote}
          onClearPrefill={() => setPrefillQuote(null)}
        />
      </main>
      <Footer />
    </div>
  );
}
