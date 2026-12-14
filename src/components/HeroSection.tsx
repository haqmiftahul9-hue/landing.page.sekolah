import { ArrowRight, Award, BookOpen, Compass, Sun, Trees } from 'lucide-react';
import { MagneticButton } from './MagneticButton';

interface HeroSectionProps {
  onOpenVisitModal: () => void;
}

export function HeroSection({ onOpenVisitModal }: HeroSectionProps) {
  return (
    <section
      id="beranda"
      className="px-gutter-lg lg:px-gutter-xl pt-8 pb-10 lg:pt-10 lg:pb-14 max-w-7xl mx-auto"
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl lg:gap-10 items-center">
        {/* Left Column */}
        <div className="lg:col-span-6 flex flex-col gap-gutter-md lg:gap-6">
          <div className="reveal-mask">
            <div className="reveal-line reveal-delay-1">
              <span
                role="status"
                className="inline-flex items-center gap-2.5 rounded-full bg-accent-container text-on-accent-container border border-accent/30 px-4 py-1.5 font-label text-label-md"
              >
                <span className="w-2 h-2 rounded-full bg-accent shrink-0" aria-hidden="true" />
                <span>Penerimaan Peserta Didik Baru (PPDB) 2026/2027 Dibuka</span>
              </span>
            </div>
          </div>

          <h1 className="font-headline text-display-lg-mobile lg:text-display-lg text-on-surface text-balance">
            <span className="reveal-mask">
              <span className="reveal-line reveal-delay-2">
                Menumbuhkan{' '}
                <em className="font-display italic font-normal text-primary text-display-xl-mobile lg:text-display-xl">
                  Aksara,
                </em>
              </span>
            </span>
            <span className="reveal-mask">
              <span className="reveal-line reveal-delay-3">
                Merawat{' '}
                <em className="font-display italic font-normal text-primary text-display-xl-mobile lg:text-display-xl">
                  Hikmah,
                </em>
              </span>
            </span>
            <span className="reveal-mask">
              <span className="reveal-line reveal-delay-4">Membangun Peradaban.</span>
            </span>
          </h1>

          <p className="font-body text-body-lg text-on-surface-muted max-w-prose text-pretty">
            Lembaga pendidikan Islam modern yang memadukan ketenangan adab, kekuatan literasi dan
            riset ilmiah, serta kepekaan sosial agar setiap anak tumbuh utuh sebagai pembelajar
            sepanjang hayat.
          </p>

          <div className="flex flex-wrap items-center gap-gutter-md pt-1">
            <MagneticButton
              id="hero-primary-cta"
              href="#jenjang"
              className="inline-flex items-center justify-center gap-2.5 rounded-full bg-primary text-on-primary px-7 py-3.5 font-label text-label-lg hover:bg-primary-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 min-h-[44px]"
            >
              <span>Eksplorasi Jenjang</span>
              <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
            </MagneticButton>

            <button
              type="button"
              onClick={onOpenVisitModal}
              className="inline-flex items-center justify-center gap-2.5 rounded-full bg-surface-stone text-on-surface-stone border border-on-surface/10 px-7 py-3.5 font-label text-label-lg transition-colors duration-state-change ease-state-change hover:bg-surface-sage focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 min-h-[44px]"
            >
              <Compass className="w-4 h-4 text-primary shrink-0" aria-hidden="true" />
              <span>Tur Virtual Kampus</span>
            </button>
          </div>

          {/* Grounded Institutional Summary Strip */}
          <div className="mt-2 p-4 rounded-xl bg-surface-stone border border-on-surface/10 grid grid-cols-1 sm:grid-cols-3 gap-gutter-md text-body-sm text-on-surface">
            <div className="flex items-center gap-2.5">
              <Trees className="w-4 h-4 text-primary shrink-0" aria-hidden="true" />
              <span>Kampus Hijau 4,2 Ha</span>
            </div>
            <div className="flex items-center gap-2.5">
              <BookOpen className="w-4 h-4 text-primary shrink-0" aria-hidden="true" />
              <span>PAUD – SMA Boarding</span>
            </div>
            <div className="flex items-center gap-2.5">
              <Award className="w-4 h-4 text-primary shrink-0" aria-hidden="true" />
              <span>Akreditasi A Unggul</span>
            </div>
          </div>
        </div>

        {/* Right Column: Balanced Editorial Photo Frame */}
        <div className="lg:col-span-6 relative">
          <div className="relative rounded-2xl overflow-hidden border border-on-surface/10 bg-surface-stone aspect-[4/3] lg:aspect-[5/4]">
            <img
              src="/images/hero_campus.jpg"
              alt="Suasana pagi di halaman kampus Yayasan Aksara Hikmah Indonesia dengan arsitektur kayu jati dan pepohonan rindang"
              fetchPriority="high"
              decoding="sync"
              className="w-full h-full object-cover hero-pan"
            />
          </div>

          {/* Subtle Floating Campus Atmosphere Card */}
          <div className="mt-4 sm:mt-0 sm:absolute sm:bottom-5 sm:-left-6 sm:max-w-xs bg-surface-card/95 backdrop-blur-md border border-on-surface/10 rounded-xl p-5 flex flex-col gap-2">
            <div className="flex items-center justify-between gap-2">
              <span className="font-label text-label-sm uppercase tracking-widest text-on-accent-container">
                Atmosfer Kampus
              </span>
              <Sun className="w-4 h-4 text-accent shrink-0" aria-hidden="true" />
            </div>
            <p className="font-quote italic text-title-lg text-on-surface leading-snug">
              &ldquo;Belajar dalam ketenangan alam, berdialog dengan adab, dan merawat rasa ingin
              tahu.&rdquo;
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
