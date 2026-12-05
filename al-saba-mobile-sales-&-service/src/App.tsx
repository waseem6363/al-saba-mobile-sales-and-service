import { useCallback, useEffect, useRef, useState } from 'react';
import { BrandsSection } from './components/BrandsSection';
import { TopAnnouncementStrip } from './components/DeveloperPromo';
import { EnquirySection } from './components/EnquirySection';
import { FloatingWhatsApp } from './components/FloatingWhatsApp';
import { GalleryReviewsSection } from './components/GalleryReviewsSection';
import { HeroSection } from './components/HeroSection';
import { LocationFooterSection } from './components/LocationFooterSection';
import { Navbar } from './components/Navbar';
import { SecondHandSection } from './components/SecondHandSection';
import { ServicesSection } from './components/ServicesSection';
import { getWhatsAppUrl } from './data/storeData';

export default function App() {
  const [selectedBrand, setSelectedBrand] = useState<string | undefined>(undefined);
  const [selectedService, setSelectedService] = useState<string | undefined>(undefined);
  const [toast, setToast] = useState<{ label: string; url: string } | null>(null);
  const toastTimerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (toastTimerRef.current !== null) {
        window.clearTimeout(toastTimerRef.current);
      }
    };
  }, []);

  const handleNavigate = useCallback((sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }, []);

  const handleWhatsApp = useCallback((message: string, label = 'AL-SABA Desk') => {
    const url = getWhatsAppUrl(message);
    window.open(url, '_blank', 'noopener,noreferrer');

    setToast({ label, url });
    if (toastTimerRef.current !== null) {
      window.clearTimeout(toastTimerRef.current);
    }
    toastTimerRef.current = window.setTimeout(() => {
      setToast(null);
    }, 6500);
  }, []);

  const handleSelectBrand = useCallback(
    (brandName: string) => {
      setSelectedBrand(brandName);
      handleNavigate('enquiry');
    },
    [handleNavigate]
  );

  const handleStartExchange = useCallback(() => {
    setSelectedService('Sell Old Phone');
    handleNavigate('enquiry');
  }, [handleNavigate]);

  return (
    <div className="min-h-screen overflow-x-clip bg-white text-slate-900">
      {/* Slim Top Developer Announcement Strip above Sticky Navbar */}
      <TopAnnouncementStrip />

      {/* Section 1: Sticky Top Bar & Navigation */}
      <Navbar onNavigate={handleNavigate} />

      <main>
        {/* Section 2: High-Impact Hero Section (Black & Gold) */}
        <HeroSection
          onWhatsApp={handleWhatsApp}
          onScrollToEnquiry={() => handleNavigate('enquiry')}
        />

        {/* Section 3: Interactive Search & Category Filter + Complete Services Grid */}
        <ServicesSection onWhatsApp={handleWhatsApp} />

        {/* Section 4: Featured Certified 2nd-Hand Smartphones Showcase */}
        <SecondHandSection
          onWhatsApp={handleWhatsApp}
          onStartExchange={handleStartExchange}
        />

        {/* Section 5: Supported Brands Showcase */}
        <BrandsSection onSelectBrand={handleSelectBrand} />

        {/* Section 6: Instant Repair & Price Enquiry Calculator */}
        <EnquirySection
          preselectedBrand={selectedBrand}
          preselectedService={selectedService}
          onWhatsApp={handleWhatsApp}
        />

        {/* Section 7: Inside Our Shop Gallery & Customer Reviews */}
        <GalleryReviewsSection onWhatsApp={handleWhatsApp} />
      </main>

      {/* Section 8: Location, Contact & Professional Footer */}
      <LocationFooterSection
        onNavigate={handleNavigate}
        onWhatsApp={handleWhatsApp}
      />

      {/* Sticky Floating Bottom-Right WhatsApp CTA */}
      <FloatingWhatsApp
        onWhatsApp={handleWhatsApp}
        toast={toast}
        onDismissToast={() => setToast(null)}
      />
    </div>
  );
}
