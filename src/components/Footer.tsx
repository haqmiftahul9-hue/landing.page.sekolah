import type { MouseEvent } from 'react';
import { BrandLogo } from './BrandLogo';

interface FooterProps {
  onNavigate: (to: string) => void;
}

export function Footer({ onNavigate }: FooterProps) {
  const handleLinkClick = (e: MouseEvent<HTMLAnchorElement>, href: string) => {
    if (!e.metaKey && !e.ctrlKey && !e.shiftKey && !e.altKey) {
      e.preventDefault();
      onNavigate(href);
    }
  };

  return (
    <footer className="border-t border-on-surface/10 bg-surface-stone px-gutter-lg lg:px-gutter-xl py-section-sm">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-12 gap-gutter-xl">
        <div className="md:col-span-5 flex flex-col gap-4 items-start">
          <BrandLogo size="footer" onNavigate={onNavigate} />
          <p className="font-body text-body-sm text-on-surface-muted max-w-sm text-pretty">
            Yayasan Aksara Hikmah Indonesia merawat pendidikan Islam modern yang berakar pada adab,
            kedalaman literasi, dan kepedulian terhadap sesama.
          </p>
        </div>

        <div className="md:col-span-3 flex flex-col gap-3">
          <span className="font-label text-label-sm uppercase tracking-widest text-on-surface">
            Tautan Cepat
          </span>
          <a
            href="/#filosofi"
            onClick={(e) => handleLinkClick(e, '/#filosofi')}
            className="font-body text-body-sm text-on-surface-muted hover:text-primary py-0.5"
          >
            Filosofi Pendidikan
          </a>
          <a
            href="/#jenjang"
            onClick={(e) => handleLinkClick(e, '/#jenjang')}
            className="font-body text-body-sm text-on-surface-muted hover:text-primary py-0.5"
          >
            Jenjang PAUD – SMA
          </a>
          <a
            href="/berita"
            onClick={(e) => handleLinkClick(e, '/berita')}
            className="font-body text-body-sm text-on-surface-muted hover:text-primary py-0.5"
          >
            Warta &amp; Artikel
          </a>
          <a
            href="/galeri"
            onClick={(e) => handleLinkClick(e, '/galeri')}
            className="font-body text-body-sm text-on-surface-muted hover:text-primary py-0.5"
          >
            Galeri Kampus
          </a>
          <a
            href="/#ppdb"
            onClick={(e) => handleLinkClick(e, '/#ppdb')}
            className="font-body text-body-sm text-on-surface-muted hover:text-primary py-0.5"
          >
            Informasi PPDB 2026/2027
          </a>
        </div>

        <div className="md:col-span-4 flex flex-col gap-3">
          <span className="font-label text-label-sm uppercase tracking-widest text-on-surface">
            Kampus Terpadu
          </span>
          <p className="font-body text-body-sm text-on-surface-muted">
            Jl. Lembah Cendekia No. 18, Cimenyan, Kab. Bandung, Jawa Barat 40191
          </p>
          <p className="font-body text-body-sm text-on-surface-muted tabular-nums text-balance">
            Sekretariat: +62 22 8740 1920 · WhatsApp: +62 812 2400 8819
          </p>
          <p className="font-body text-body-sm text-on-surface-muted">
            <a
              href="mailto:salam@aksarahikmah.sch.id"
              className="hover:text-primary transition-colors duration-state-change"
            >
              salam@aksarahikmah.sch.id
            </a>
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto mt-12 pt-6 border-t border-on-surface/10 flex flex-col sm:flex-row items-center justify-between gap-4 font-body text-body-sm text-on-surface-muted">
        <span>&copy; 2026 Yayasan Aksara Hikmah Indonesia. Seluruh hak cipta dilindungi.</span>
        <span>Dibangun dengan ketenangan adab &amp; ketekunan ilmu.</span>
      </div>
    </footer>
  );
}
