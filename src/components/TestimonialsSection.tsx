import { useState } from 'react';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { TESTIMONIALS } from '../data/schoolData';

export function TestimonialsSection() {
  const [testimonialIdx, setTestimonialIdx] = useState(0);

  const handleNext = () => {
    setTestimonialIdx((prev) => (prev + 1) % TESTIMONIALS.length);
  };

  const handlePrev = () => {
    setTestimonialIdx((prev) => (prev - 1 + TESTIMONIALS.length) % TESTIMONIALS.length);
  };

  const current = TESTIMONIALS[testimonialIdx] ?? TESTIMONIALS[0];

  return (
    <section
      id="suara"
      className="px-gutter-lg lg:px-gutter-xl py-section-md lg:py-section-lg max-w-5xl mx-auto"
    >
      <div className="flex flex-col gap-gutter-xl scroll-fade">
        <div className="flex items-center justify-between gap-4">
          <span className="font-label text-label-sm uppercase tracking-widest text-on-accent-container">
            Suara Orang Tua &amp; Alumni
          </span>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={handlePrev}
              aria-label="Kutipan sebelumnya"
              className="inline-flex items-center justify-center w-11 h-11 rounded-full bg-surface-card text-on-surface border border-on-surface/10 transition-colors duration-state-change hover:bg-primary hover:text-on-primary"
            >
              <ArrowLeft className="w-4 h-4" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={handleNext}
              aria-label="Kutipan berikutnya"
              className="inline-flex items-center justify-center w-11 h-11 rounded-full bg-surface-card text-on-surface border border-on-surface/10 transition-colors duration-state-change hover:bg-primary hover:text-on-primary"
            >
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>
        </div>

        <figure
          key={testimonialIdx}
          aria-live="polite"
          className="panel-animate bg-surface-stone border border-on-surface/10 rounded-2xl p-8 lg:p-12 flex flex-col gap-gutter-lg"
        >
          <blockquote className="font-quote italic text-headline-md lg:text-quote-serif text-on-surface text-pretty">
            &ldquo;{current.quote}&rdquo;
          </blockquote>
          <figcaption className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-4 border-t border-on-surface/10">
            <div>
              <div className="font-title text-title-md text-on-surface">{current.author}</div>
              <div className="font-body text-body-sm text-on-surface-muted">{current.role}</div>
            </div>
            <div className="flex items-center gap-1" role="group" aria-label="Pilih kutipan">
              {TESTIMONIALS.map((item, idx) => {
                const active = idx === testimonialIdx;
                return (
                  <button
                    key={item.author}
                    type="button"
                    onClick={() => setTestimonialIdx(idx)}
                    aria-label={`Lihat kutipan ${idx + 1}: ${item.author}`}
                    aria-current={active ? 'true' : undefined}
                    className="inline-flex items-center justify-center min-h-[44px] px-1.5"
                  >
                    <span
                      aria-hidden="true"
                      className={`block h-2 rounded-full transition-[width,background-color] duration-state-change ${
                        active ? 'w-8 bg-primary' : 'w-2 bg-outline-strong/40'
                      }`}
                    />
                  </button>
                );
              })}
            </div>
          </figcaption>
        </figure>
      </div>
    </section>
  );
}
