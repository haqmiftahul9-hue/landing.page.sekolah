import { useRef, type KeyboardEvent } from 'react';
import { Check } from 'lucide-react';
import { EDUCATION_UNITS, type EducationUnit } from '../data/schoolData';

interface EducationUnitsSectionProps {
  activeUnitId: EducationUnit['id'];
  onSelectUnit: (id: EducationUnit['id']) => void;
}

export function EducationUnitsSection({
  activeUnitId,
  onSelectUnit,
}: EducationUnitsSectionProps) {
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const activeUnit =
    EDUCATION_UNITS.find((unit) => unit.id === activeUnitId) ?? EDUCATION_UNITS[0];

  const handleTabKeyDown = (e: KeyboardEvent<HTMLButtonElement>, currentIdx: number) => {
    const count = EDUCATION_UNITS.length;
    let nextIdx: number | null = null;

    if (e.key === 'ArrowRight') nextIdx = (currentIdx + 1) % count;
    else if (e.key === 'ArrowLeft') nextIdx = (currentIdx - 1 + count) % count;
    else if (e.key === 'Home') nextIdx = 0;
    else if (e.key === 'End') nextIdx = count - 1;

    if (nextIdx !== null) {
      e.preventDefault();
      const nextUnit = EDUCATION_UNITS[nextIdx];
      onSelectUnit(nextUnit.id);
      tabRefs.current[nextIdx]?.focus();
    }
  };

  return (
    <section
      id="jenjang"
      className="bg-surface-stone border-y border-on-surface/10 px-gutter-lg lg:px-gutter-xl py-section-md lg:py-section-lg"
    >
      <div className="max-w-7xl mx-auto flex flex-col gap-gutter-xl scroll-fade">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-gutter-lg">
          <div className="flex flex-col gap-3 max-w-2xl">
            <span className="font-label text-label-sm uppercase tracking-widest text-on-accent-container">
              Jenjang Pendidikan
            </span>
            <h2 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-on-surface text-balance">
              Perjalanan belajar yang bertumbuh selaras dengan usia fitrah anak.
            </h2>
          </div>

          {/* Accessible Interactive Tab Switcher */}
          <div
            role="tablist"
            aria-label="Pilih Jenjang Pendidikan"
            className="inline-flex flex-nowrap overflow-x-auto max-w-full items-center gap-1.5 p-1.5 rounded-full bg-surface border border-on-surface/10 w-fit"
          >
            {EDUCATION_UNITS.map((unit, idx) => {
              const isActive = unit.id === activeUnitId;
              return (
                <button
                  key={unit.id}
                  ref={(el) => {
                    tabRefs.current[idx] = el;
                  }}
                  id={`tab-${unit.id}`}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  tabIndex={isActive ? 0 : -1}
                  onClick={() => onSelectUnit(unit.id)}
                  onKeyDown={(e) => handleTabKeyDown(e, idx)}
                  className={`shrink-0 whitespace-nowrap rounded-full px-4 sm:px-5 py-2.5 font-label text-label-lg transition-colors duration-state-change ease-state-change min-h-[44px] ${
                    isActive
                      ? 'bg-primary text-on-primary'
                      : 'text-on-surface-muted hover:text-on-surface'
                  }`}
                >
                  <span>{unit.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Active Unit Panel */}
        <div
          key={activeUnit.id}
          id={`panel-${activeUnit.id}`}
          role="tabpanel"
          aria-labelledby={`tab-${activeUnit.id}`}
          tabIndex={0}
          className="panel-animate bg-surface-card border border-on-surface/10 rounded-2xl p-6 lg:p-10 grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-center"
        >
          <div className="lg:col-span-6 overflow-hidden rounded-xl border border-on-surface/10 aspect-[4/3] bg-surface-stone">
            <img
              src={activeUnit.image}
              alt={activeUnit.imageAlt}
              className="w-full h-full object-cover"
            />
          </div>

          <div className="lg:col-span-6 flex flex-col gap-gutter-lg">
            <div className="flex flex-wrap items-center gap-gutter-sm">
              <span className="inline-flex items-center rounded-full bg-surface-sage text-on-surface-sage px-4 py-1 font-label text-label-md">
                {activeUnit.age}
              </span>
              <span className="inline-flex items-center rounded-full bg-accent-container text-on-accent-container px-4 py-1 font-label text-label-md tabular-nums">
                Rasio Guru &amp; Siswa {activeUnit.ratio}
              </span>
            </div>

            <h3 className="font-headline text-headline-md text-on-surface text-balance">
              {activeUnit.title}
            </h3>

            <p className="font-body text-body-md text-on-surface-muted text-pretty">
              {activeUnit.description}
            </p>

            <div className="border-t border-on-surface/10 pt-gutter-md flex flex-col gap-3">
              <span className="font-label text-label-sm uppercase tracking-widest text-on-surface-muted">
                Pembiasaan &amp; Fokus Program
              </span>
              <ul className="flex flex-col gap-2.5">
                {activeUnit.habits.map((habit) => (
                  <li
                    key={habit}
                    className="flex items-start gap-3 font-body text-body-md text-on-surface"
                  >
                    <Check
                      className="w-4 h-4 text-primary mt-1 shrink-0"
                      aria-hidden="true"
                    />
                    <span>{habit}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
