import { AnimatedCounter } from './AnimatedCounter';

export function PhilosophySection() {
  return (
    <section
      id="filosofi"
      className="px-gutter-lg lg:px-gutter-xl py-section-md lg:py-section-lg max-w-7xl mx-auto"
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl lg:gap-14 items-start scroll-fade">
        <div className="lg:col-span-5 flex flex-col gap-gutter-lg">
          <span className="font-label text-label-sm uppercase tracking-widest text-on-accent-container">
            Filosofi Pendidikan
          </span>
          <h2 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-on-surface text-balance">
            Keseimbangan antara kedalaman{' '}
            <em className="font-display italic font-normal text-primary">hikmah</em>, ketajaman{' '}
            <em className="font-display italic font-normal text-primary">aksara</em>, dan keluhuran{' '}
            <em className="font-display italic font-normal text-primary">adab</em>.
          </h2>
          <p className="font-body text-body-md text-on-surface-muted text-pretty">
            Kami percaya bahwa sekolah bukan sekadar tempat mengejar angka ujian. Di Aksara Hikmah,
            setiap pagi dimulai dengan ketenangan batin sebelum membuka buku. Anak-anak diajak
            membaca tanda-tanda kebesaran Allah baik melalui ayat-ayat Al-Qur’an maupun fenomena
            alam dan sains modern.
          </p>
          <p className="font-body text-body-md text-on-surface-muted text-pretty">
            Dengan memadukan tradisi keilmuan Islam klasik dan pedagogi progresif kontemporer,
            lulusan kami diharapkan hadir dengan akal yang jernih, hati yang lembut, dan kontribusi
            nyata bagi masyarakat.
          </p>
        </div>

        <div className="lg:col-span-7 flex flex-col gap-gutter-lg">
          <div className="rounded-2xl overflow-hidden border border-on-surface/10 bg-surface-stone aspect-[4/3]">
            <img
              src="/images/philosophy_study.jpg"
              alt="Ruang perpustakaan Aksara Hikmah dengan rak buku kayu dan meja baca yang diterangi cahaya pagi"
              loading="lazy"
              decoding="async"
              className="w-full h-full object-cover"
            />
          </div>

          {/* Jejak & Dampak Animated Metrics */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-gutter-md">
            <div className="bg-surface-stone border border-on-surface/10 rounded-xl p-5 flex flex-col gap-1">
              <span className="font-headline text-headline-md text-primary tabular-nums">
                1 : <AnimatedCounter target={10} />
              </span>
              <span className="font-body text-body-sm text-on-surface-muted">
                Rasio Pendampingan
              </span>
            </div>
            <div className="bg-surface-stone border border-on-surface/10 rounded-xl p-5 flex flex-col gap-1">
              <span className="font-headline text-headline-md text-primary tabular-nums">
                <AnimatedCounter target={18} suffix=" Th" />
              </span>
              <span className="font-body text-body-sm text-on-surface-muted">
                Merawat Pendidikan
              </span>
            </div>
            <div className="bg-surface-stone border border-on-surface/10 rounded-xl p-5 flex flex-col gap-1">
              <span className="font-headline text-headline-md text-primary tabular-nums">
                <AnimatedCounter target={94} suffix="%" />
              </span>
              <span className="font-body text-body-sm text-on-surface-muted">
                Studi Lanjut Unggulan
              </span>
            </div>
            <div className="bg-surface-sage border border-on-surface/10 rounded-xl p-5 flex flex-col gap-1">
              <span className="font-headline text-headline-md text-on-surface-sage tabular-nums">
                <AnimatedCounter target={100} suffix="%" />
              </span>
              <span className="font-body text-body-sm text-on-surface-sage/80">
                Kurikulum Terpadu Adab
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
