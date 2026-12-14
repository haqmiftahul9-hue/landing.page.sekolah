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
import {
  FALLBACK_GALLERY_ITEMS,
  FALLBACK_NEWS_POSTS,
  type GalleryItem,
  type NewsArticle,
} from './data/contentData';
import type { EducationUnit } from './data/schoolData';
import { useSpaRouter } from './lib/router';
import { fetchGalleryItems, fetchNewsPosts, isSupabaseConfigured } from './lib/supabase';
import { GalleryPage } from './pages/GalleryPage';
import { NewsDetailPage } from './pages/NewsDetailPage';
import { NewsPage } from './pages/NewsPage';

export function App() {
  const { route, navigate } = useSpaRouter();
  const [activeUnitId, setActiveUnitId] = useState<EducationUnit['id']>('paud');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [visitModalOpen, setVisitModalOpen] = useState(false);

  const [newsArticles, setNewsArticles] = useState<NewsArticle[]>(FALLBACK_NEWS_POSTS);
  const [galleryItems, setGalleryItems] = useState<GalleryItem[]>(FALLBACK_GALLERY_ITEMS);

  /* Hybrid Supabase sync: hydrates silently in background when .env is configured */
  useEffect(() => {
    if (!isSupabaseConfigured()) return;

    const controller = new AbortController();
    let mounted = true;

    const loadRemoteContent = async () => {
      const [newsRes, galleryRes] = await Promise.all([
        fetchNewsPosts(controller.signal),
        fetchGalleryItems(controller.signal),
      ]);
      if (!mounted) return;
      setNewsArticles(newsRes.items);
      setGalleryItems(galleryRes.items);
    };

    loadRemoteContent();
    return () => {
      mounted = false;
      controller.abort();
    };
  }, []);

  /* Scroll-fade observer for sections on the Home landing page */
  useEffect(() => {
    if (route.page !== 'home') return;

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
  }, [route.page]);

  return (
    <div className="min-h-screen bg-surface text-on-surface flex flex-col">
      <a href="#main-content" className="skip-link">
        Lewati ke konten utama
      </a>

      <Navbar
        currentRoute={route}
        onNavigate={navigate}
        mobileMenuOpen={mobileMenuOpen}
        onToggleMobileMenu={() => setMobileMenuOpen((prev) => !prev)}
        onCloseMobileMenu={() => setMobileMenuOpen(false)}
        onOpenVisitModal={() => setVisitModalOpen(true)}
      />

      <main id="main-content" tabIndex={-1} className="flex-1 outline-none">
        {route.page === 'home' && (
          <>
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
          </>
        )}

        {route.page === 'news' && (
          <NewsPage
            articles={newsArticles}
            onNavigate={navigate}
            onOpenVisitModal={() => setVisitModalOpen(true)}
          />
        )}

        {route.page === 'news-detail' && (
          <NewsDetailPage
            slug={route.slug}
            articles={newsArticles}
            onNavigate={navigate}
            onOpenVisitModal={() => setVisitModalOpen(true)}
          />
        )}

        {route.page === 'gallery' && (
          <GalleryPage
            items={galleryItems}
            onOpenVisitModal={() => setVisitModalOpen(true)}
          />
        )}
      </main>

      <Footer onNavigate={navigate} />

      <VisitModal open={visitModalOpen} onClose={() => setVisitModalOpen(false)} />
    </div>
  );
}

export default App;
