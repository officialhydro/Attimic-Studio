import { useState, useEffect } from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { DemoTransformation } from './components/DemoTransformation';
import { Portfolio } from './components/Portfolio';
import { ProjectModal } from './components/ProjectModal';
import { BusinessImpact } from './components/BusinessImpact';
import { Services } from './components/Services';
import { Industries } from './components/Industries';
import { OfferPricing } from './components/OfferPricing';
import { HowItWorks } from './components/HowItWorks';
import { Ownership } from './components/Ownership';
import { WhyAttimic } from './components/WhyAttimic';
import { SpeedSection } from './components/SpeedSection';
import { WhatsAppFeature } from './components/WhatsAppFeature';
import { SocialProof } from './components/SocialProof';
import { FAQ } from './components/FAQ';
import { FinalCTA } from './components/FinalCTA';
import { Footer } from './components/Footer';
import { LeadModal } from './components/LeadModal';
import { FloatingWhatsApp } from './components/FloatingWhatsApp';
import { portfolioProjects } from './data/portfolioData';
import type { PortfolioProject } from './types';

export function App() {
  const [darkMode, setDarkMode] = useState<boolean>(true);
  const [selectedProject, setSelectedProject] = useState<PortfolioProject | null>(null);
  const [leadModalOpen, setLeadModalOpen] = useState<boolean>(false);
  const [leadModalNote, setLeadModalNote] = useState<string>('');

  // Handle dark mode class on <html>
  useEffect(() => {
    const root = document.documentElement;
    if (darkMode) {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
  }, [darkMode]);

  const handleOpenLeadModal = (note?: string) => {
    setLeadModalNote(note || '');
    setLeadModalOpen(true);
  };

  const handleSelectProjectById = (id: string) => {
    const proj = portfolioProjects.find((p) => p.id === id);
    if (proj) {
      setSelectedProject(proj);
    }
  };

  const handleSelectProjectByName = (name: string) => {
    const proj = portfolioProjects.find(
      (p) => p.title.toLowerCase().includes(name.toLowerCase()) || name.toLowerCase().includes(p.title.toLowerCase())
    );
    if (proj) {
      setSelectedProject(proj);
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-white dark:bg-[#08090d] text-neutral-900 dark:text-neutral-100 selection:bg-sky-500/20 selection:text-sky-400">
      
      {/* Sticky Navigation */}
      <Navbar
        darkMode={darkMode}
        setDarkMode={setDarkMode}
        onOpenLeadModal={handleOpenLeadModal}
      />

      {/* Main Page Flow */}
      <main className="flex-1">
        {/* 1. Hero Section */}
        <Hero
          onOpenLeadModal={handleOpenLeadModal}
          onSelectProject={handleSelectProjectById}
        />

        {/* 2. Free Demo Offer / Before-After Transformation */}
        <DemoTransformation
          onOpenLeadModal={handleOpenLeadModal}
        />

        {/* 3. Centerpiece Portfolio Gallery */}
        <Portfolio
          onSelectProject={handleSelectProjectById}
          onOpenLeadModal={handleOpenLeadModal}
        />

        {/* 4. Business Impact Section (Discover -> Trust -> Understand -> Act -> Grow) */}
        <BusinessImpact
          onOpenLeadModal={handleOpenLeadModal}
        />

        {/* 5. Editorial Services Section */}
        <Services
          onOpenLeadModal={handleOpenLeadModal}
        />

        {/* 6. Industry-Specific Experience Design */}
        <Industries
          onSelectProjectByName={handleSelectProjectByName}
          onOpenLeadModal={handleOpenLeadModal}
        />

        {/* 7. The Core Offer & Scope Pricing (Starting ₹2,000, One-time payment) */}
        <OfferPricing
          onOpenLeadModal={handleOpenLeadModal}
        />

        {/* 8. 4-Step Process: How It Works */}
        <HowItWorks />

        {/* 9. Full Website Ownership Flow */}
        <Ownership />

        {/* 10. Why Attimic (4 Principles) */}
        <WhyAttimic />

        {/* 11. Speed Section: As little as 3 days */}
        <SpeedSection />

        {/* 12. Free WhatsApp Integration Feature */}
        <WhatsAppFeature
          onOpenLeadModal={handleOpenLeadModal}
        />

        {/* 13. Transparent Social Proof Architecture */}
        <SocialProof />

        {/* 14. Comprehensive FAQ Accordion */}
        <FAQ />

        {/* 15. Final Conversion Section */}
        <FinalCTA
          onOpenLeadModal={handleOpenLeadModal}
        />
      </main>

      {/* Footer */}
      <Footer onOpenLeadModal={handleOpenLeadModal} />

      {/* Interactive Project Detail Modal */}
      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
        onOpenLeadModal={handleOpenLeadModal}
      />

      {/* Frictionless Short Lead Modal */}
      <LeadModal
        isOpen={leadModalOpen}
        onClose={() => setLeadModalOpen(false)}
        defaultNote={leadModalNote}
      />

      {/* Floating WhatsApp Action Button */}
      <FloatingWhatsApp />

    </div>
  );
}

export default App;
