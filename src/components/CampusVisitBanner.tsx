import { ArrowUpRight } from 'lucide-react';
import { MagneticButton } from './MagneticButton';

interface CampusVisitBannerProps {
  onOpenVisitModal: () => void;
  fadeOnScroll?: boolean;
}

export function CampusVisitBanner({
  onOpenVisitModal,
  fadeOnScroll = true,
}: CampusVisitBannerProps) {
  return (
    <section
      id="kunjungan"
      className={`px-gutter-lg lg:px-gutter-xl pb-section-md max-w-7xl mx-auto ${
        fadeOnScroll ? 'scroll-fade' : ''
      }`}
    >
      <div className="bg-primary text-on-primary rounded-2xl p-8 lg:p-16 grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-center">
        <div className="lg:col-span-8 flex flex-col gap-gutter-md">
          <span className="font-label text-label-sm uppercase tracking-widest text-ochre-tint">
            Kunjungan Kampus
          </span>
          <h2 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-on-primary text-balance">
            Rasakan langsung ketenangan dan kehangatan ruang belajar kami bersama keluarga.
          </h2>
          <p className="font-body text-body-md text-on-primary/80 max-w-prose text-pretty">
            Kami membuka sesi tur kampus privat setiap Selasa dan Sabtu pagi. Ayah dan Bunda dapat
            mengamati aktivitas kelas serta berdiskusi langsung dengan tim pendidik.
          </p>
        </div>
        <div className="lg:col-span-4 flex lg:justify-end">
          <MagneticButton
            onClick={onOpenVisitModal}
            className="inline-flex items-center justify-center gap-2.5 rounded-full bg-surface text-on-surface px-7 py-4 font-label text-label-lg hover:bg-surface-stone min-h-[44px]"
          >
            <span>Jadwalkan Kunjungan Kampus</span>
            <ArrowUpRight className="w-4 h-4 shrink-0" aria-hidden="true" />
          </MagneticButton>
        </div>
      </div>
    </section>
  );
}
