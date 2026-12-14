import { useEffect, useState } from 'react';
import { CampusVisitBanner } from './components/CampusVisitBanner';
import { EducationUnitsSection } from './components/EducationUnitsSection';
import { Footer } from './components/Footer';
import { HeroSection } from './components/HeroSection';
import { Navbar } from './components/Navbar';
import { PhilosophySection } from './components/PhilosophySection';
import { PpdbStepperSection } from './components/PpdbStepperSection';
import { SchoolLifeBento } from './components/SchoolLifeBento';
import { TestimonialsSection } from './components/TestimonialsSection';
import { ValueMarquee } from './components/ValueMarquee';
import { VisitModal } from './components/VisitModal';
import type { EducationUnit } from './data/schoolData';

export function App() {
  const [activeUnitId, setActiveUnitId] = useState<EducationUnit['id']>('paud');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [visitModalOpen, setVisitModalOpen] = useState(false);

  /* Scroll-fade observer for sections below the fold */
  useEffect(() => {
    const els = document.querySelectorAll('.scroll-fade');
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      els.forEach((el) => el.classList.add('is-visible'));
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.05, rootMargin: '0px 0px 60px 0px' }
    );

    els.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <div className="min-h-screen bg-surface text-on-surface flex flex-col">
      <a href="#main-content" className="skip-link">
        Lewati ke konten utama
      </a>

      <Navbar
        mobileMenuOpen={mobileMenuOpen}
        onToggleMobileMenu={() => setMobileMenuOpen((prev) => !prev)}
        onCloseMobileMenu={() => setMobileMenuOpen(false)}
        onOpenVisitModal={() => setVisitModalOpen(true)}
      />

      <main id="main-content" tabIndex={-1} className="flex-1 outline-none">
        <HeroSection onOpenVisitModal={() => setVisitModalOpen(true)} />
        <ValueMarquee />
        <PhilosophySection />
        <EducationUnitsSection
          activeUnitId={activeUnitId}
          onSelectUnit={setActiveUnitId}
        />
        <SchoolLifeBento />
        <PpdbStepperSection onOpenVisitModal={() => setVisitModalOpen(true)} />
        <TestimonialsSection />
        <CampusVisitBanner onOpenVisitModal={() => setVisitModalOpen(true)} />
      </main>

      <Footer />

      <VisitModal open={visitModalOpen} onClose={() => setVisitModalOpen(false)} />
    </div>
  );
}

export default App;
