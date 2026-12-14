import type { MouseEvent } from 'react';
import { ArrowUpRight, Menu, X } from 'lucide-react';
import { NAV_LINKS } from '../data/schoolData';
import type { AppRoute } from '../lib/router';
import { BrandLogo } from './BrandLogo';
import { MagneticButton } from './MagneticButton';

interface NavbarProps {
  currentRoute: AppRoute;
  onNavigate: (to: string) => void;
  mobileMenuOpen: boolean;
  onToggleMobileMenu: () => void;
  onCloseMobileMenu: () => void;
  onOpenVisitModal: () => void;
}

export function Navbar({
  currentRoute,
  onNavigate,
  mobileMenuOpen,
  onToggleMobileMenu,
  onCloseMobileMenu,
  onOpenVisitModal,
}: NavbarProps) {
  const isItemActive = (href: string) => {
    if (href === '/berita') {
      return currentRoute.page === 'news' || currentRoute.page === 'news-detail';
    }
    if (href === '/galeri') {
      return currentRoute.page === 'gallery';
    }
    return false;
  };

  const handleLinkClick = (e: MouseEvent<HTMLAnchorElement>, href: string) => {
    if (!e.metaKey && !e.ctrlKey && !e.shiftKey && !e.altKey) {
      e.preventDefault();
      onCloseMobileMenu();
      onNavigate(href);
    }
  };

  return (
    <header className="sticky top-0 z-40 px-gutter-md lg:px-gutter-xl pt-gutter-md">
      <nav
        aria-label="Navigasi Utama"
        className="max-w-7xl mx-auto flex items-center justify-between gap-gutter-md px-gutter-lg py-3 rounded-full bg-surface/85 backdrop-blur-md border border-on-surface/10"
      >
        <BrandLogo onNavigate={onNavigate} />

        <div className="hidden lg:flex items-center gap-gutter-lg xl:gap-gutter-xl">
          {NAV_LINKS.map((item) => {
            const active = isItemActive(item.href);
            return (
              <a
                key={item.href}
                href={item.href}
                onClick={(e) => handleLinkClick(e, item.href)}
                aria-current={active ? 'page' : undefined}
                className="nav-link-item whitespace-nowrap font-label text-label-lg text-on-surface-muted hover:text-primary transition-colors duration-state-change"
              >
                {item.label}
              </a>
            );
          })}
        </div>

        <div className="flex items-center gap-gutter-sm">
          <MagneticButton
            onClick={onOpenVisitModal}
            className="hidden sm:inline-flex items-center justify-center gap-2 rounded-full bg-primary text-on-primary px-6 py-2.5 font-label text-label-lg hover:bg-primary-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 whitespace-nowrap"
          >
            <span>Daftar Sekarang</span>
            <ArrowUpRight className="w-4 h-4 shrink-0" aria-hidden="true" />
          </MagneticButton>

          <button
            type="button"
            onClick={onToggleMobileMenu}
            aria-label={mobileMenuOpen ? 'Tutup menu' : 'Buka menu'}
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-nav-drawer"
            className="lg:hidden inline-flex items-center justify-center w-11 h-11 rounded-full bg-surface-stone border border-on-surface/10 text-on-surface"
          >
            {mobileMenuOpen ? (
              <X className="w-5 h-5" aria-hidden="true" />
            ) : (
              <Menu className="w-5 h-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </nav>

      {mobileMenuOpen && (
        <div
          id="mobile-nav-drawer"
          className="lg:hidden max-w-7xl mx-auto mt-2 p-gutter-lg rounded-xl bg-surface-card border border-on-surface/10 flex flex-col gap-gutter-sm"
        >
          {NAV_LINKS.map((item) => {
            const active = isItemActive(item.href);
            return (
              <a
                key={item.href}
                href={item.href}
                onClick={(e) => handleLinkClick(e, item.href)}
                aria-current={active ? 'page' : undefined}
                className={`font-label text-label-lg py-2.5 px-3 rounded-sm transition-colors duration-state-change ${
                  active
                    ? 'bg-surface-sage text-primary'
                    : 'text-on-surface hover:bg-surface-stone'
                }`}
              >
                {item.label}
              </a>
            );
          })}
          <button
            type="button"
            onClick={() => {
              onCloseMobileMenu();
              onOpenVisitModal();
            }}
            className="inline-flex items-center justify-center gap-2 rounded-full bg-primary text-on-primary px-6 py-3 font-label text-label-lg mt-2 min-h-[44px]"
          >
            <span>Daftar Sekarang</span>
            <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>
      )}
    </header>
  );
}
