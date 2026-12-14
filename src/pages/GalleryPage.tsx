import { useMemo, useState } from 'react';
import { Expand } from 'lucide-react';
import { CampusVisitBanner } from '../components/CampusVisitBanner';
import { GalleryLightbox } from '../components/GalleryLightbox';
import {
  GALLERY_CATEGORIES,
  type GalleryCategory,
  type GalleryItem,
} from '../data/contentData';

interface GalleryPageProps {
  items: GalleryItem[];
  onOpenVisitModal: () => void;
}

interface GalleryRowSlot {
  item: GalleryItem;
  originalIndex: number;
  spanClass: string;
  heightClass: string;
}

/**
 * Arranges visible photographs into balanced 12-column rows (7+5, 4+4+4, 5+7)
 * so every row aligns flush with the left and right edges regardless of filter count.
 */
function buildArchitecturalRows(items: GalleryItem[]): GalleryRowSlot[][] {
  const rows: GalleryRowSlot[][] = [];
  let cursor = 0;
  let cycle = 0;

  while (cursor < items.length) {
    const remaining = items.length - cursor;

    if (remaining === 1) {
      rows.push([
        {
          item: items[cursor],
          originalIndex: cursor,
          spanClass: 'lg:col-span-12',
          heightClass: 'aspect-[16/10] lg:aspect-[21/9]',
        },
      ]);
      cursor += 1;
      continue;
    }

    if (remaining === 2 || remaining === 4 || cycle % 3 === 0 || cycle % 3 === 2) {
      const flip = cycle % 3 === 2;
      rows.push([
        {
          item: items[cursor],
          originalIndex: cursor,
          spanClass: flip ? 'lg:col-span-5' : 'lg:col-span-7',
          heightClass: 'aspect-[4/3] lg:aspect-auto lg:h-[420px]',
        },
        {
          item: items[cursor + 1],
          originalIndex: cursor + 1,
          spanClass: flip ? 'lg:col-span-7' : 'lg:col-span-5',
          heightClass: 'aspect-[4/3] lg:aspect-auto lg:h-[420px]',
        },
      ]);
      cursor += 2;
      cycle += 1;
      continue;
    }

    // 3-item balanced triptych row
    rows.push([
      {
        item: items[cursor],
        originalIndex: cursor,
        spanClass: 'lg:col-span-4',
        heightClass: 'aspect-[4/3] lg:aspect-auto lg:h-[310px]',
      },
      {
        item: items[cursor + 1],
        originalIndex: cursor + 1,
        spanClass: 'lg:col-span-4',
        heightClass: 'aspect-[4/3] lg:aspect-auto lg:h-[310px]',
      },
      {
        item: items[cursor + 2],
        originalIndex: cursor + 2,
        spanClass: 'lg:col-span-4',
        heightClass: 'aspect-[4/3] lg:aspect-auto lg:h-[310px]',
      },
    ]);
    cursor += 3;
    cycle += 1;
  }

  return rows;
}

export function GalleryPage({ items, onOpenVisitModal }: GalleryPageProps) {
  const [selectedCategory, setSelectedCategory] = useState<GalleryCategory>('Semua');
  const [activePhotoIndex, setActivePhotoIndex] = useState<number | null>(null);

  const filteredItems = useMemo(() => {
    if (selectedCategory === 'Semua') return items;
    return items.filter((item) => item.category === selectedCategory);
  }, [items, selectedCategory]);

  const rows = useMemo(() => buildArchitecturalRows(filteredItems), [filteredItems]);

  return (
    <>
      <section className="px-gutter-lg lg:px-gutter-xl pt-10 pb-8 lg:pt-14 lg:pb-10 max-w-7xl mx-auto">
        <div className="flex flex-col gap-6 border-b border-on-surface/10 pb-8">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <h1
              tabIndex={-1}
              className="font-headline text-display-lg-mobile lg:text-display-lg text-on-surface text-balance max-w-3xl outline-none"
            >
              Ruang, Ritme &amp;{' '}
              <em className="font-display italic font-normal text-primary text-display-xl-mobile lg:text-display-xl">
                Kehidupan
              </em>{' '}
              Kampus.
            </h1>
            <p className="font-body text-body-md text-on-surface-muted max-w-md text-pretty">
              Rekam visual suasana belajar harian, ruang kayu jati yang terbuka, dan kegiatan riset
              alam di lingkungan Yayasan Aksara Hikmah Indonesia.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-1">
            <div
              role="group"
              aria-label="Filter album galeri"
              className="inline-flex flex-nowrap overflow-x-auto max-w-full items-center gap-1.5 p-1.5 rounded-full bg-surface-stone border border-on-surface/10"
            >
              {GALLERY_CATEGORIES.map((category) => {
                const active = selectedCategory === category;
                return (
                  <button
                    key={category}
                    type="button"
                    aria-pressed={active}
                    onClick={() => {
                      setSelectedCategory(category);
                      setActivePhotoIndex(null);
                    }}
                    className={`shrink-0 whitespace-nowrap rounded-full px-4 py-2 font-label text-label-md transition-colors duration-state-change min-h-[44px] ${
                      active
                        ? 'bg-primary text-on-primary'
                        : 'text-on-surface-muted hover:text-on-surface'
                    }`}
                  >
                    {category}
                  </button>
                );
              })}
            </div>

            <span className="font-label text-label-md text-on-surface-muted tabular-nums shrink-0">
              {filteredItems.length} dokumentasi
            </span>
          </div>
        </div>
      </section>

      <section
        aria-label="Koleksi Foto Kampus"
        className="px-gutter-lg lg:px-gutter-xl pb-section-md max-w-7xl mx-auto"
      >
        {filteredItems.length === 0 ? (
          <div className="bg-surface-stone border border-on-surface/10 rounded-2xl p-8 lg:p-14 flex flex-col items-start gap-4">
            <h2 className="font-headline text-headline-md text-on-surface">
              Belum ada dokumentasi pada kategori ini.
            </h2>
            <button
              type="button"
              onClick={() => setSelectedCategory('Semua')}
              className="inline-flex items-center justify-center rounded-full bg-primary text-on-primary px-6 py-3 font-label text-label-lg hover:bg-primary-hover transition-colors duration-state-change min-h-[44px]"
            >
              Tampilkan Seluruh Galeri
            </button>
          </div>
        ) : (
          <div className="flex flex-col gap-gutter-lg">
            {rows.map((row, rowIdx) => (
              <div key={rowIdx} className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-lg">
                {row.map(({ item, originalIndex, spanClass, heightClass }) => (
                  <button
                    key={item.id}
                    id={originalIndex === 0 ? 'gallery-first-photo' : undefined}
                    type="button"
                    onClick={() => setActivePhotoIndex(originalIndex)}
                    aria-label={`Lihat foto ${item.title} (${item.category})`}
                    className={`${spanClass} ${heightClass} group card-hover-lift relative w-full overflow-hidden rounded-2xl border border-on-surface/10 bg-surface-stone text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2`}
                  >
                    <img
                      src={item.imageUrl}
                      alt={item.imageAlt}
                      fetchPriority={originalIndex === 0 ? 'high' : undefined}
                      decoding={originalIndex === 0 ? 'sync' : 'async'}
                      className="w-full h-full object-cover card-hover-photo"
                    />
                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute top-4 right-4 inline-flex items-center justify-center w-10 h-10 rounded-full bg-surface-card/90 backdrop-blur-sm border border-on-surface/10 text-on-surface opacity-0 group-hover:opacity-100 group-focus-visible:opacity-100 transition-opacity duration-state-change"
                    >
                      <Expand className="w-4 h-4" />
                    </span>
                  </button>
                ))}
              </div>
            ))}
          </div>
        )}
      </section>

      <CampusVisitBanner onOpenVisitModal={onOpenVisitModal} fadeOnScroll={false} />

      <GalleryLightbox
        items={filteredItems}
        activeIndex={activePhotoIndex}
        onClose={() => setActivePhotoIndex(null)}
        onSelectIndex={setActivePhotoIndex}
      />
    </>
  );
}
