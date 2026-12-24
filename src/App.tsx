import { useState } from 'react';
import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { ServicesSection } from './components/ServicesSection';
import { TalentSection } from './components/TalentSection';
import { AboutSection } from './components/AboutSection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { CreatorModal } from './components/CreatorModal';
import type { CreatorProfile } from './utils/agency';

export default function App() {
  const [selectedCreator, setSelectedCreator] = useState<CreatorProfile | null>(null);
  const [prefillInquiry, setPrefillInquiry] = useState<{
    creatorName: string;
    token: number;
  } | null>(null);

  const handleInquireCreator = (creator: CreatorProfile) => {
    setSelectedCreator(null);
    setPrefillInquiry({ creatorName: creator.name, token: Date.now() });

    window.setTimeout(() => {
      const contactEl = document.getElementById('work-with-us');
      if (contactEl) {
        contactEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
      const nameInput = document.getElementById('contact-name') as HTMLInputElement | null;
      nameInput?.focus({ preventScroll: true });
    }, 100);
  };

  return (
    <div className="min-h-screen bg-white text-[#1F151E]">
      <Header />
      <main>
        <HeroSection />
        <ServicesSection />
        <TalentSection onSelectCreator={setSelectedCreator} />
        <AboutSection />
        <ContactSection prefillInquiry={prefillInquiry} />
      </main>
      <Footer />
      <CreatorModal
        creator={selectedCreator}
        onClose={() => setSelectedCreator(null)}
        onInquire={handleInquireCreator}
      />
    </div>
  );
}
