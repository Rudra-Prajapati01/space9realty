import { useEffect, useState } from 'react';
import Lenis from 'lenis';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { MessageCircle } from 'lucide-react';
import Navbar from './components/Navbar';
import HeroCanvas from './components/HeroCanvas';
import PropertiesSection from './components/PropertiesSection';
import AdvisoryAndNotes from './components/AdvisoryAndNotes';
import SiteVisitModal from './components/SiteVisitModal';

gsap.registerPlugin(ScrollTrigger);

const DEFAULT_FILTERS = {
  category: 'BUY',
  city: 'All cities',
  locality: 'Any locality',
  bhk: 'Any',
  budget: 'any',
};

export default function App() {
  const [filters, setFilters] = useState(DEFAULT_FILTERS);
  const [modalProject, setModalProject] = useState(null);

  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      touchMultiplier: 1.4,
    });

    lenis.on('scroll', ScrollTrigger.update);

    const onTick = (time) => {
      lenis.raf(time * 1000);
    };

    gsap.ticker.add(onTick);
    gsap.ticker.lagSmoothing(0);

    return () => {
      gsap.ticker.remove(onTick);
      lenis.destroy();
    };
  }, []);

  return (
    <div className="min-h-screen bg-[#F7F7F5] text-[#111111]">
      <Navbar onBookVisit={(project) => setModalProject(project)} />
      <main>
        <HeroCanvas />
        <PropertiesSection
          filters={filters}
          onResetFilters={() => setFilters(DEFAULT_FILTERS)}
          onBookVisit={(project) => setModalProject(project)}
        />
        <AdvisoryAndNotes onBookVisit={(project) => setModalProject(project)} />
      </main>

      {/* Fixed Bottom-Right WhatsApp Quick-Chat Button */}
      <a
        href="https://wa.me/919876543210"
        target="_blank"
        rel="noreferrer"
        aria-label="Chat on WhatsApp"
        className="fixed bottom-5 right-5 z-40 w-13 h-13 rounded-full bg-[#25D366] hover:bg-[#1FB857] text-white shadow-[0_8px_24px_rgba(37,211,102,0.4)] flex items-center justify-center transition-transform hover:scale-105"
      >
        <MessageCircle className="w-6 h-6 fill-current" />
      </a>

      <SiteVisitModal
        project={modalProject}
        onClose={() => setModalProject(null)}
      />
    </div>
  );
}
