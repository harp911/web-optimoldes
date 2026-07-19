import React, { useEffect } from 'react';
import { LanguageProvider } from './context/LanguageContext';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { StatsStrip } from './components/StatsStrip';
import { BusinessLines } from './components/BusinessLines';
import { MoldsLine } from './components/MoldsLine';
import { ContractMolding } from './components/ContractMolding';
import { PlantEquipment } from './components/PlantEquipment';
import { OptiferrosCard } from './components/OptiferrosCard';
import { ProcessJourney } from './components/ProcessJourney';
import { Sectors } from './components/Sectors';
import { Faq } from './components/Faq';
import { ContactForm } from './components/ContactForm';
import { Footer } from './components/Footer';
import { WhatsAppFab } from './components/WhatsAppFab';
import { CustomCursor } from './components/CustomCursor';

function AppContent() {
  // Intersection Observer for scroll-reveal elements
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('reveal-in');
            observer.unobserve(entry.target); // Reveal only once
          }
        });
      },
      { threshold: 0.08 }
    );

    const revealElements = document.querySelectorAll('.reveal-el');
    revealElements.forEach((el) => observer.observe(el));

    return () => observer.disconnect();
  }, []);

  return (
    <>
      <CustomCursor />
      <Header />
      <main className="overflow-hidden">
        <Hero />
        <StatsStrip />
        
        {/* Wrap content sections in reveal-el for scroll animations */}
        <div className="reveal-el">
          <BusinessLines />
        </div>
        <div className="reveal-el">
          <MoldsLine />
        </div>
        <div className="reveal-el">
          <ContractMolding />
        </div>
        <div className="reveal-el">
          <PlantEquipment />
        </div>
        <div className="reveal-el">
          <OptiferrosCard />
        </div>
        <div className="reveal-el">
          <ProcessJourney />
        </div>
        <div className="reveal-el">
          <Sectors />
        </div>
        <div className="reveal-el">
          <Faq />
        </div>
        <div className="reveal-el">
          <ContactForm />
        </div>
      </main>
      <Footer />
      <WhatsAppFab />
    </>
  );
}

function App() {
  return (
    <LanguageProvider>
      <AppContent />
    </LanguageProvider>
  );
}

export default App;
