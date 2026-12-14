import { useEffect, useRef, useState } from 'react';
import { ArrowUpRight, Calendar, ChevronRight, Info } from 'lucide-react';
import { PPDB_STEPS } from '../data/schoolData';
import { MagneticButton } from './MagneticButton';

interface PpdbStepperSectionProps {
  onOpenVisitModal: () => void;
}

export function PpdbStepperSection({ onOpenVisitModal }: PpdbStepperSectionProps) {
  const [activeStepIdx, setActiveStepIdx] = useState(0);
  const [ppdbProgress, setPpdbProgress] = useState(25);
  const sectionRef = useRef<HTMLElement>(null);

  const activeStep = PPDB_STEPS[activeStepIdx] ?? PPDB_STEPS[0];

  useEffect(() => {
    const handleScroll = () => {
      if (!sectionRef.current) return;
      const rect = sectionRef.current.getBoundingClientRect();
      const winH = window.innerHeight;
      const raw = (winH * 0.65 - rect.top) / rect.height;
      const clamped = Math.max(0.15, Math.min(1, raw));
      setPpdbProgress(Math.round(clamped * 100));
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <section
      id="ppdb"
      ref={sectionRef}
      className="bg-surface-stone border-y border-on-surface/10 px-gutter-lg lg:px-gutter-xl py-section-md lg:py-section-lg"
    >
      <div className="max-w-7xl mx-auto flex flex-col gap-gutter-xl scroll-fade">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-gutter-lg">
          <div className="flex flex-col gap-3 max-w-2xl">
            <span className="font-label text-label-sm uppercase tracking-widest text-on-accent-container">
              Alur Pendaftaran 2026/2027
            </span>
            <h2 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-on-surface text-balance">
              Empat langkah mengenal kami dan bergabung sebagai keluarga besar Aksara Hikmah.
            </h2>
          </div>
          <p className="font-body text-body-md text-on-surface-muted max-w-md">
            Klik setiap tahapan untuk melihat rincian berkas, rentang waktu, dan proses
            pendampingan penerimaan.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-start">
          {/* Left: Vertical Stepper with Scroll-Linked Progress Line */}
          <div className="lg:col-span-6 relative pl-8 flex flex-col gap-4">
            <div
              className="absolute left-3 top-4 bottom-4 w-0.5 bg-on-surface/10 rounded-full"
              aria-hidden="true"
            >
              <div
                className="w-full bg-primary rounded-full transition-[height] duration-state-change"
                style={{ height: `${ppdbProgress}%` }}
              />
            </div>

            {PPDB_STEPS.map((item, idx) => {
              const isSelected = idx === activeStepIdx;
              return (
                <button
                  key={item.step}
                  type="button"
                  onClick={() => setActiveStepIdx(idx)}
                  aria-current={isSelected ? 'step' : undefined}
                  className={`relative text-left rounded-xl p-5 border transition-colors duration-state-change ease-state-change ${
                    isSelected
                      ? 'bg-surface-card border-primary'
                      : 'bg-surface/60 border-on-surface/10 hover:bg-surface-card'
                  }`}
                >
                  <span
                    aria-hidden="true"
                    className={`absolute -left-[27px] top-7 w-4 h-4 rounded-full border-2 ${
                      isSelected ? 'bg-primary border-primary' : 'bg-surface border-outline-strong'
                    }`}
                  />
                  <div className="flex items-center justify-between gap-2 mb-1">
                    <span className="font-label text-label-sm uppercase tracking-widest text-on-accent-container tabular-nums">
                      Tahap {item.step} · {item.window}
                    </span>
                    {isSelected && (
                      <ChevronRight className="w-4 h-4 text-primary shrink-0" aria-hidden="true" />
                    )}
                  </div>
                  <h3 className="font-title text-title-lg text-on-surface">{item.title}</h3>
                  <p className="font-body text-body-sm text-on-surface-muted mt-1 text-balance">
                    {item.summary}
                  </p>
                </button>
              );
            })}
          </div>

          {/* Right: Active Step Detail Card */}
          <div className="lg:col-span-6 bg-surface-card border border-on-surface/10 rounded-2xl p-6 lg:p-10 flex flex-col gap-gutter-lg lg:sticky lg:top-28">
            <div className="flex items-center justify-between border-b border-on-surface/10 pb-4">
              <span className="inline-flex items-center rounded-full bg-surface-sage text-on-surface-sage px-4 py-1 font-label text-label-md tabular-nums">
                Tahap {activeStep.step} — {activeStep.window}
              </span>
              <Calendar className="w-5 h-5 text-primary shrink-0" aria-hidden="true" />
            </div>

            <h3 className="font-headline text-headline-md text-on-surface">{activeStep.title}</h3>

            <p className="font-body text-body-lg text-on-surface-muted text-pretty">
              {activeStep.detail}
            </p>

            <div className="bg-surface-stone rounded-xl p-4 flex items-start gap-3">
              <Info className="w-5 h-5 text-primary mt-0.5 shrink-0" aria-hidden="true" />
              <p className="font-body text-body-sm text-on-surface">{activeStep.deliverable}</p>
            </div>

            <div className="pt-2">
              <MagneticButton
                onClick={onOpenVisitModal}
                className="inline-flex items-center justify-center gap-2.5 rounded-full bg-primary text-on-primary px-7 py-3.5 font-label text-label-lg hover:bg-primary-hover min-h-[44px]"
              >
                <span>Mulai Tahap Pertama</span>
                <ArrowUpRight className="w-4 h-4 shrink-0" aria-hidden="true" />
              </MagneticButton>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
