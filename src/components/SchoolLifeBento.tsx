import { ArrowUpRight, Languages } from 'lucide-react';

export function SchoolLifeBento() {
  return (
    <section
      id="keunggulan"
      className="px-gutter-lg lg:px-gutter-xl py-section-md lg:py-section-lg max-w-7xl mx-auto"
    >
      <div className="flex flex-col gap-gutter-xl scroll-fade">
        <div className="flex flex-col gap-3 max-w-2xl">
          <span className="font-label text-label-sm uppercase tracking-widest text-on-accent-container">
            Kehidupan Sekolah
          </span>
          <h2 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-on-surface text-balance">
            Ekosistem belajar yang memuliakan nalar, ruhani, dan ruang hidup bersama.
          </h2>
        </div>

        {/* 12-Column Asymmetric Bento Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-lg items-stretch">
          {/* Card 1: Large Left */}
          <a
            href="#ppdb"
            className="lg:col-span-7 group card-hover-lift bg-surface-card border border-on-surface/10 rounded-2xl p-6 lg:p-8 flex flex-col justify-between gap-gutter-lg"
          >
            <div className="flex items-start justify-between gap-4">
              <div className="flex flex-col gap-2 max-w-lg">
                <span className="font-label text-label-sm uppercase tracking-widest text-primary">
                  Spiritualitas Membumi
                </span>
                <h3 className="font-headline text-headline-sm text-on-surface">
                  Tahfidz &amp; Tadabbur Kontekstual
                </h3>
                <p className="font-body text-body-md text-on-surface-muted text-pretty">
                  Hafalan Al-Qur’an dijalani tanpa beban target mekanis, melainkan disertai
                  pemahaman makna ayat dan penerapannya dalam akhlak sehari-hari.
                </p>
              </div>
              <span className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-surface-stone text-on-surface shrink-0">
                <ArrowUpRight className="w-4 h-4 card-hover-arrow" aria-hidden="true" />
              </span>
            </div>
            <div className="overflow-hidden rounded-xl aspect-[16/9] bg-surface-stone">
              <img
                src="/images/bento_tahfidz.jpg"
                alt="Ruang tahfidz berarsitektur kayu jati dengan pencahayaan pagi yang tenang"
                loading="lazy"
                decoding="async"
                className="w-full h-full object-cover card-hover-photo"
              />
            </div>
          </a>

          {/* Card 2: Right Top */}
          <a
            href="#ppdb"
            className="lg:col-span-5 group card-hover-lift bg-surface-sage border border-on-surface/10 rounded-2xl p-6 lg:p-8 flex flex-col justify-between gap-gutter-lg"
          >
            <div className="flex items-start justify-between gap-4">
              <div className="flex flex-col gap-2">
                <span className="font-label text-label-sm uppercase tracking-widest text-on-surface-sage">
                  Ekspedisi Ilmiah
                </span>
                <h3 className="font-headline text-headline-sm text-on-surface-sage">
                  Riset &amp; Literasi Sains
                </h3>
                <p className="font-body text-body-md text-on-surface-sage/85 text-pretty">
                  Belajar langsung dari kebun botani, laboratorium terpadu, dan penulisan karya
                  riset sejak dini.
                </p>
              </div>
              <span className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-surface-card text-on-surface shrink-0">
                <ArrowUpRight className="w-4 h-4 card-hover-arrow" aria-hidden="true" />
              </span>
            </div>
            <div className="overflow-hidden rounded-xl aspect-[4/3] bg-surface-stone">
              <img
                src="/images/bento_science.jpg"
                alt="Koleksi tanaman botani di rumah kaca sekolah sebagai media pengamatan riset sains siswa"
                loading="lazy"
                decoding="async"
                className="w-full h-full object-cover card-hover-photo"
              />
            </div>
          </a>

          {/* Card 3: Bottom Left (Text + Architectural Accent) */}
          <div className="lg:col-span-5 bg-surface-stone border border-on-surface/10 rounded-2xl p-6 lg:p-8 flex flex-col justify-between gap-gutter-lg">
            <div className="flex items-center justify-between gap-4">
              <span className="inline-flex items-center justify-center w-11 h-11 rounded-full bg-primary text-on-primary shrink-0">
                <Languages className="w-5 h-5" aria-hidden="true" />
              </span>
              <span className="font-label text-label-md text-on-surface-muted">
                Indonesia · Inggris · Arab
              </span>
            </div>
            <div className="flex flex-col gap-2">
              <h3 className="font-headline text-headline-sm text-on-surface">
                Komunikasi Dwibahasa &amp; Retorika
              </h3>
              <p className="font-body text-body-md text-on-surface-muted text-pretty">
                Kemampuan menyimak, berdialog dengan santun, dan mempresentasikan gagasan secara
                jernih dalam bahasa Indonesia baku, Inggris, serta Arab.
              </p>
            </div>
          </div>

          {/* Card 4: Bottom Right Wide */}
          <a
            href="#kunjungan"
            className="lg:col-span-7 group card-hover-lift bg-surface-card border border-on-surface/10 rounded-2xl p-6 lg:p-8 grid grid-cols-1 sm:grid-cols-12 gap-gutter-lg items-center"
          >
            <div className="sm:col-span-6 flex flex-col gap-3">
              <span className="font-label text-label-sm uppercase tracking-widest text-on-accent-container">
                Ruang Tumbuh
              </span>
              <h3 className="font-headline text-headline-sm text-on-surface">
                Lingkungan Belajar Asri
              </h3>
              <p className="font-body text-body-md text-on-surface-muted text-pretty">
                Arsitektur paviliun terbuka dengan sirkulasi udara alami, ruang baca tenang, dan
                lapangan hijau yang ramah bagi gerak anak.
              </p>
              <span className="inline-flex items-center gap-2 font-label text-label-lg text-primary pt-1">
                <span>Lihat Jadwal Kunjungan</span>
                <ArrowUpRight className="w-4 h-4 card-hover-arrow shrink-0" aria-hidden="true" />
              </span>
            </div>
            <div className="sm:col-span-6 overflow-hidden rounded-xl aspect-[16/10] sm:aspect-[4/3] bg-surface-stone">
              <img
                src="/images/bento_campus.jpg"
                alt="Halaman terbuka kampus yang asri dengan tanaman tropis rindang dan pencahayaan alami"
                loading="lazy"
                decoding="async"
                className="w-full h-full object-cover card-hover-photo"
              />
            </div>
          </a>
        </div>
      </div>
    </section>
  );
}
