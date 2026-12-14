import { ArrowUpRight, Menu, X } from 'lucide-react';
import { NAV_LINKS } from '../data/schoolData';
import { BrandLogo } from './BrandLogo';
import { MagneticButton } from './MagneticButton';

interface NavbarProps {
  mobileMenuOpen: boolean;
  onToggleMobileMenu: () => void;
  onCloseMobileMenu: () => void;
  onOpenVisitModal: () => void;
}

export function Navbar({
  mobileMenuOpen,
  onToggleMobileMenu,
  onCloseMobileMenu,
  onOpenVisitModal,
}: NavbarProps) {
  return (
    <header className="sticky top-0 z-40 px-gutter-md lg:px-gutter-xl pt-gutter-md">
      <nav
        aria-label="Navigasi Utama"
        className="max-w-7xl mx-auto flex items-center justify-between gap-gutter-md px-gutter-lg py-3 rounded-full bg-surface/85 backdrop-blur-md border border-on-surface/10"
      >
        <BrandLogo />

        <div className="hidden lg:flex items-center gap-gutter-xl">
          {NAV_LINKS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="font-label text-label-lg text-on-surface-muted hover:text-primary transition-colors duration-state-change"
            >
              {item.label}
            </a>
          ))}
        </div>

        <div className="flex items-center gap-gutter-sm">
          <MagneticButton
            onClick={onOpenVisitModal}
            className="hidden sm:inline-flex items-center justify-center gap-2 rounded-full bg-primary text-on-primary px-6 py-2.5 font-label text-label-lg hover:bg-primary-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2"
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
          {NAV_LINKS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              onClick={onCloseMobileMenu}
              className="font-label text-label-lg text-on-surface py-2.5 px-2 rounded-sm hover:bg-surface-stone transition-colors duration-state-change"
            >
              {item.label}
            </a>
          ))}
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
