/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { PainPointsSection } from './components/PainPointsSection';
import { RoiCalculatorSection } from './components/RoiCalculatorSection';
import { ServicesSection } from './components/ServicesSection';
import { PortfolioSection } from './components/PortfolioSection';
import { ComparisonSection } from './components/ComparisonSection';
import { OfferPricingSection } from './components/OfferPricingSection';
import { FaqSection } from './components/FaqSection';
import { Footer } from './components/Footer';
import { AuditToolModal } from './components/AuditToolModal';
import { CheckoutModal } from './components/CheckoutModal';

export default function App() {
  const [isCheckoutOpen, setIsCheckoutOpen] = useState<boolean>(false);
  const [isAuditOpen, setIsAuditOpen] = useState<boolean>(false);

  const handleOpenCheckout = () => {
    setIsCheckoutOpen(true);
  };

  const handleCloseCheckout = () => {
    setIsCheckoutOpen(false);
  };

  const handleOpenAudit = () => {
    setIsAuditOpen(true);
  };

  const handleCloseAudit = () => {
    setIsAuditOpen(false);
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#f9f9ff] text-[#191b22] font-['Inter',sans-serif]">
      {/* Navigation Bar */}
      <Navbar
        onOpenCheckout={handleOpenCheckout}
        onOpenAudit={handleOpenAudit}
      />

      {/* Main Page Flow */}
      <main className="flex-1">
        {/* 1. Hero Section (Atención / Google Partner & Oferta $3,499 MXN) */}
        <HeroSection
          onClaimOffer={handleOpenCheckout}
          onOpenAudit={handleOpenAudit}
        />

        {/* 2. Pain Points Section (Interés / ¿Tu sitio web espanta a tus clientes?) */}
        <PainPointsSection
          onOpenAudit={handleOpenAudit}
        />

        {/* 3. Interactive ROI & Google Ads Waste Calculator */}
        <RoiCalculatorSection
          onClaimOffer={handleOpenCheckout}
        />

        {/* 4. Core Services Breakdown */}
        <ServicesSection
          onClaimOffer={handleOpenCheckout}
        />

        {/* 5. Case Studies & Success Stories Portfolio */}
        <PortfolioSection
          onClaimOffer={handleOpenCheckout}
        />

        {/* 6. Traditional Website vs ikeero Landing Page Direct Comparison */}
        <ComparisonSection
          onClaimOffer={handleOpenCheckout}
        />

        {/* 7. Comprehensive Offer & Pricing (Deseo / Reclamar Oferta $3,499 MXN) */}
        <OfferPricingSection
          onClaimOffer={handleOpenCheckout}
          onOpenAudit={handleOpenAudit}
        />

        {/* 8. Frequently Asked Questions Accordion */}
        <FaqSection
          onClaimOffer={handleOpenCheckout}
        />
      </main>

      {/* Footer */}
      <Footer
        onOpenCheckout={handleOpenCheckout}
      />

      {/* Interactive Modals */}
      <AuditToolModal
        isOpen={isAuditOpen}
        onClose={handleCloseAudit}
        onClaimOffer={handleOpenCheckout}
      />

      <CheckoutModal
        isOpen={isCheckoutOpen}
        onClose={handleCloseCheckout}
      />
    </div>
  );
}
