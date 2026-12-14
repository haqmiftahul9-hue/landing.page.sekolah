import { useState } from 'react';
import { Leaf, Pause, Play } from 'lucide-react';
import { VALUE_MARQUEE_ITEMS } from '../data/schoolData';

export function ValueMarquee() {
  const [paused, setPaused] = useState(false);

  return (
    <section
      aria-label="Pilar Nilai Yayasan"
      className="relative border-y border-on-surface/10 bg-surface-stone py-5 overflow-hidden"
    >
      <div className="marquee-track items-center gap-10 pr-14" data-paused={paused}>
        {[0, 1].map((dup) => (
          <div
            key={dup}
            aria-hidden={dup === 1}
            className="flex items-center gap-10 pr-10 shrink-0"
          >
            {VALUE_MARQUEE_ITEMS.map((item) => (
              <div key={`${dup}-${item.text}`} className="flex items-center gap-10 shrink-0">
                <span
                  className={`font-label text-label-lg tracking-widest uppercase ${
                    item.primary ? 'text-primary' : 'text-on-surface'
                  }`}
                >
                  {item.text}
                </span>
                <Leaf className="w-3.5 h-3.5 text-accent shrink-0" strokeWidth={1.75} aria-hidden="true" />
              </div>
            ))}
          </div>
        ))}
      </div>

      {/* WCAG 2.2.2 Pause/Play control for continuous >5s animation */}
      <div className="absolute right-0 inset-y-0 flex items-center pl-8 pr-3 bg-gradient-to-l from-surface-stone via-surface-stone/95 to-transparent">
        <button
          type="button"
          onClick={() => setPaused((p) => !p)}
          aria-label={paused ? 'Putar teks pilar nilai' : 'Jeda teks pilar nilai'}
          className="inline-flex items-center justify-center w-9 h-9 rounded-full bg-surface-card border border-on-surface/10 text-on-surface hover:bg-surface-sage transition-colors duration-state-change"
        >
          {paused ? (
            <Play className="w-3.5 h-3.5" aria-hidden="true" />
          ) : (
            <Pause className="w-3.5 h-3.5" aria-hidden="true" />
          )}
        </button>
      </div>
    </section>
  );
}
