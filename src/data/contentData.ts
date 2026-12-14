export type NewsCategory =
  | 'Semua'
  | 'Kegiatan Kampus'
  | 'Gagasan & Adab'
  | 'Riset Siswa'
  | 'Warta PPDB';

export interface NewsArticle {
  id: string;
  slug: string;
  title: string;
  excerpt: string;
  content: string[];
  pullQuote?: string;
  category: Exclude<NewsCategory, 'Semua'>;
  coverImageUrl: string;
  coverImageAlt: string;
  authorName: string;
  authorRole: string;
  publishedAt: string;
  publishedLabel: string;
  readTimeMinutes: number;
  featured?: boolean;
}

export type GalleryCategory =
  | 'Semua'
  | 'Arsitektur & Ruang'
  | 'Kegiatan Belajar'
  | 'Tahfidz & Adab'
  | 'Riset & Alam';

export interface GalleryItem {
  id: string;
  title: string;
  category: Exclude<GalleryCategory, 'Semua'>;
  caption: string;
  unitLabel: string;
  dateLabel: string;
  imageUrl: string;
  imageAlt: string;
}

export const NEWS_CATEGORIES: NewsCategory[] = [
  'Semua',
  'Kegiatan Kampus',
  'Gagasan & Adab',
  'Riset Siswa',
  'Warta PPDB',
];

export const GALLERY_CATEGORIES: GalleryCategory[] = [
  'Semua',
  'Arsitektur & Ruang',
  'Kegiatan Belajar',
  'Tahfidz & Adab',
  'Riset & Alam',
];

export const FALLBACK_NEWS_POSTS: NewsArticle[] = [
  {
    id: 'news-1',
    slug: 'merawat-tradisi-literasi-dan-halaqah-pagi',
    title: 'Merawat Tradisi Literasi dan Halaqah Pagi Sebelum Jam Pelajaran Pertama',
    excerpt:
      'Bagaimana tiga puluh menit hening di paviliun kayu membentuk ketenangan batin dan kejernihan nalar siswa sebelum memasuki kelas sains maupun bahasa.',
    content: [
      'Setiap pagi pukul tujuh tepat, halaman kampus Yayasan Aksara Hikmah Indonesia di Cimenyan masih diselimuti kabut tipis pegunungan. Sebelum papan tulis diisi rumus matematika atau catatan eksperimen laboratorium, siswa dan guru berkumpul di paviliun kayu terbuka untuk menjalani halaqah pagi dan pembacaan sunyi.',
      'Ritme ini dirancang bukan sebagai seremonial rutin semata, melainkan sebagai jeda sadar agar anak-anak hadir utuh secara ruhani sebelum memikul beban intelektual sepanjang hari. Dalam sesi ini, siswa membaca ayat Al-Qur’an secara tartil beserta terjemahan tematiknya, lalu menuliskan satu refleksi pendek di jurnal harian mereka.',
      'Para pendidik mengamati bahwa kebiasaan memulai hari dengan ketenangan berdampak langsung pada kualitas dialog di dalam kelas. Siswa lebih sabar menyimak pendapat teman, berani mengajukan pertanyaan yang jernih, dan tidak tergesa-gesa menyimpulkan persoalan.',
      'Di tengah arus informasi yang serba cepat, memberi ruang hening di pagi hari menjadi fondasi penting agar literasi tidak berhenti pada kemampuan membaca teks, tetapi juga membaca makna di balik setiap peristiwa belajar.',
    ],
    pullQuote:
      'Ilmu yang masuk ke dalam hati yang tenang akan tumbuh menjadi hikmah, bukan sekadar hafalan ujian.',
    category: 'Gagasan & Adab',
    coverImageUrl: '/images/bento_tahfidz.jpg',
    coverImageAlt: 'Suasana pagi yang tenang di ruang tahfidz berarsitektur kayu jati Aksara Hikmah',
    authorName: 'Ustadz Ahmad Fauzan, M.Pd.',
    authorRole: 'Direktur Kurikulum & Adab',
    publishedAt: '2026-11-28',
    publishedLabel: '28 November 2026',
    readTimeMinutes: 5,
    featured: true,
  },
  {
    id: 'news-2',
    slug: 'ekspedisi-botani-cimenyan-riset-siswa-smp',
    title: 'Ekspedisi Botani Lereng Cimenyan: Catatan Lapangan Peneliti Muda SMP',
    excerpt:
      'Siswa kelas VIII mendokumentasikan dua belas spesies tumbuhan penutup tanah di sekitar kampus untuk proyek konservasi air hujan terpadu.',
    content: [
      'Selama empat pekan terakhir, kelas riset terapan SMP Aksara Hikmah mengubah lereng hijau di sisi timur kampus menjadi laboratorium terbuka. Berbekal kaca pembesar, buku sketsa lapangan, dan perangkat ukur kelembapan tanah sederhana, kelompok kecil siswa meneliti kemampuan akar tanaman lokal dalam menahan erosi.',
      'Alih-alih hanya menyalin definisi dari buku teks biologi, setiap kelompok diminta merumuskan pertanyaan penelitian mereka sendiri, mengambil sampel daun secara etis, lalu menyusun laporan tertulis berbahasa Indonesia baku yang dipresentasikan di hadapan guru dan wali murid.',
      'Hasil pendataan siswa ini selanjutnya dimanfaatkan oleh tim pengelola kebun sekolah sebagai acuan penataan zona resapan baru di area kampus hijau seluas 4,2 hektare.',
    ],
    pullQuote:
      'Alam sekitar adalah kitab terbuka yang menunggu untuk dibaca dengan ketekunan dan rasa tanggung jawab.',
    category: 'Riset Siswa',
    coverImageUrl: '/images/unit_smp.jpg',
    coverImageAlt: 'Siswa SMP Aksara Hikmah mengamati spesimen daun dan menulis catatan riset laboratorium',
    authorName: 'Nadia Rahmawati, S.Si.',
    authorRole: 'Koordinator Riset Sains SMP',
    publishedAt: '2026-11-19',
    publishedLabel: '19 November 2026',
    readTimeMinutes: 4,
  },
  {
    id: 'news-3',
    slug: 'pembukaan-tur-kampus-privat-ppdb-2026-2027',
    title: 'Jadwal Observasi & Tur Kampus Privat PPDB 2026/2027 Resmi Dibuka',
    excerpt:
      'Ayah dan Bunda kini dapat menjadwalkan kunjungan keluarga setiap Selasa dan Sabtu pagi untuk melihat langsung ritme kelas PAUD hingga SMA Boarding.',
    content: [
      'Penerimaan Peserta Didik Baru (PPDB) Tahun Ajaran 2026/2027 di Yayasan Aksara Hikmah Indonesia diawali dengan tahap pengenalan menyeluruh melalui Tur Kampus Privat. Kami membatasi jumlah keluarga dalam setiap sesi agar dialog bersama pimpinan unit berlangsung akrab dan mendalam.',
      'Selama kunjungan 90 menit, orang tua akan diajak menyusuri ruang belajar bernuansa kayu jati, perpustakaan, kebun pangan sekolah, hingga area asrama SMA Boarding. Tim pendidik juga membuka ruang diskusi terbuka mengenai kesiapan tumbuh kembang ananda serta keselarasan visi pengasuhan di rumah dan sekolah.',
      'Keluarga yang berhalangan hadir di hari kerja dapat memilih sesi Sabtu pagi melalui formulir penjadwalan kunjungan di laman utama maupun melalui sekretariat admisi kami.',
    ],
    category: 'Warta PPDB',
    coverImageUrl: '/images/hero_campus.jpg',
    coverImageAlt: 'Halaman kampus Yayasan Aksara Hikmah Indonesia dengan arsitektur paviliun kayu di pagi hari',
    authorName: 'Tim Admisi Yayasan',
    authorRole: 'Sekretariat PPDB Aksara Hikmah',
    publishedAt: '2026-11-04',
    publishedLabel: '4 November 2026',
    readTimeMinutes: 3,
  },
  {
    id: 'news-4',
    slug: 'mengenal-jurnal-refleksi-harian-siswa-sd',
    title: 'Mengapa Siswa SD Kami Menulis Jurnal Refleksi Sebelum Pulang Sekolah',
    excerpt:
      'Kebiasaan menulis dua hingga tiga kalimat refleksi dengan tangan melatih kepekaan rasa, kerapian struktur berpikir, dan syukur harian anak.',
    content: [
      'Di penghujung jam belajar kelas dasar, suasana kelas SD Aksara Hikmah kembali hening selama lima belas menit. Setiap siswa membuka buku jurnal bersampul kain polos dan menuliskan apa yang paling mereka syukuri hari itu serta satu hal baru yang membuat mereka penasaran.',
      'Pendekatan ini membantu anak mengenali emosinya sendiri sekaligus mengikat pengetahuan baru dengan bahasa yang mereka pilih sendiri. Guru tidak menilai jurnal dengan tinta merah, melainkan menuliskan catatan dialog kecil di margin halaman sebagai sapaan personal bagi setiap murid.',
    ],
    category: 'Kegiatan Kampus',
    coverImageUrl: '/images/unit_sd.jpg',
    coverImageAlt: 'Buku jurnal refleksi dan pensil kayu di atas meja belajar siswa SD Aksara Hikmah',
    authorName: 'Rini Kusuma, S.Pd.',
    authorRole: 'Wali Kelas & Pembina Literasi SD',
    publishedAt: '2026-10-22',
    publishedLabel: '22 Oktober 2026',
    readTimeMinutes: 4,
  },
  {
    id: 'news-5',
    slug: 'merancang-ruang-belajar-bernapas-alam',
    title: 'Arsitektur yang Mendidik: Ruang Kelas Terbuka Tanpa Sekat Kaku',
    excerpt:
      'Sirkulasi udara pegunungan, pencahayaan alami, dan material kayu jati dipilih untuk mendukung fokus belajar yang sehat dan ramah bagi gerak anak.',
    content: [
      'Lingkungan fisik sekolah adalah pendidik ketiga setelah orang tua dan guru. Karena itulah tata letak paviliun di kampus Aksara Hikmah dirancang dengan bukaan lebar menghadap taman, sehingga cahaya matahari pagi dan udara segar Cimenyan mengalir leluasa ke dalam ruang belajar.',
      'Dengan meminimalkan sekat masif dan menjaga koridor tetap lapang, transisi antaraktivitas—dari diskusi meja bundar ke pengamatan kebun—berlangsung alami tanpa mengganggu konsentrasi kelas sebelah.',
    ],
    category: 'Gagasan & Adab',
    coverImageUrl: '/images/bento_campus.jpg',
    coverImageAlt: 'Halaman terbuka kampus yang asri dengan tanaman tropis rindang dan pencahayaan alami',
    authorName: 'Ar. Hilman Pratama, IAI',
    authorRole: 'Tim Pengembangan Sarana Kampus',
    publishedAt: '2026-10-10',
    publishedLabel: '10 Oktober 2026',
    readTimeMinutes: 5,
  },
  {
    id: 'news-6',
    slug: 'seminar-portofolio-riset-sma-boarding',
    title: 'Seminar Karya Tulis Akhir & Persiapan Studi Lanjut Angkatan SMA Boarding',
    excerpt:
      'Siswa kelas XII mempresentasikan kajian interdisipliner mulai dari etika kecerdasan buatan hingga tata kelola air bersih berbasis komunitas.',
    content: [
      'Menjelang semester genap, siswa SMA Boarding Aksara Hikmah mengikuti sidang seminar terbuka untuk memaparkan proyek riset minat khusus yang telah mereka tekuni selama dua semester bersama mentor akademik.',
      'Forum ini mengasah ketajaman argumen dwibahasa—Indonesia, Inggris, dan Arab—sekaligus membangun kesiapan portofolio intelektual sebelum para santri melanjutkan studi ke perguruan tinggi unggulan dalam maupun luar negeri.',
    ],
    category: 'Riset Siswa',
    coverImageUrl: '/images/unit_sma.jpg',
    coverImageAlt: 'Tumpukan buku literatur dan referensi riset ilmiah bagi siswa SMA Boarding Aksara Hikmah',
    authorName: 'Dr. Sulaiman Hakim',
    authorRole: 'Kepala Unit SMA Boarding',
    publishedAt: '2026-09-29',
    publishedLabel: '29 September 2026',
    readTimeMinutes: 4,
  },
];

export const FALLBACK_GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 'gal-1',
    title: 'Pagi Teduh di Pelataran Utama',
    category: 'Arsitektur & Ruang',
    caption:
      'Sinar matahari pagi menyentuh selasar kayu jati dan taman hijau yang menghubungkan paviliun kelas utama.',
    unitLabel: 'Kampus Terpadu',
    dateLabel: 'November 2026',
    imageUrl: '/images/hero_campus.jpg',
    imageAlt:
      'Suasana pagi di halaman kampus Yayasan Aksara Hikmah Indonesia dengan arsitektur kayu jati dan pepohonan rindang',
  },
  {
    id: 'gal-2',
    title: 'Paviliun Tahfidz & Halaqah',
    category: 'Tahfidz & Adab',
    caption:
      'Ruang terbuka dengan kisi-kisi kayu alami untuk menjaga sirkulasi udara sekaligus menghadirkan suasana khusyuk saat tadabbur Al-Qur’an.',
    unitLabel: 'Seluruh Jenjang',
    dateLabel: 'Oktober 2026',
    imageUrl: '/images/bento_tahfidz.jpg',
    imageAlt: 'Ruang tahfidz berarsitektur kayu jati dengan pencahayaan pagi yang tenang',
  },
  {
    id: 'gal-3',
    title: 'Eksperimen Botani Siswa SMP',
    category: 'Riset & Alam',
    caption:
      'Kolaborasi kelompok siswa mengidentifikasi struktur tulang daun dan mencatat pengamatan laboratorium secara langsung.',
    unitLabel: 'SMP',
    dateLabel: 'November 2026',
    imageUrl: '/images/unit_smp.jpg',
    imageAlt: 'Siswa SMP berkolaborasi pada proyek riset sains dan literasi',
  },
  {
    id: 'gal-4',
    title: 'Eksplorasi Geometri Kayu PAUD',
    category: 'Kegiatan Belajar',
    caption:
      'Media belajar berbahan kayu alami melatih kepekaan motorik halus, pengenalan pola, dan kesabaran anak sejak usia dini.',
    unitLabel: 'TK / PAUD',
    dateLabel: 'Oktober 2026',
    imageUrl: '/images/unit_paud.jpg',
    imageAlt: 'Kegiatan menyusun balok kayu edukatif untuk melatih motorik dan rasa ingin tahu anak PAUD',
  },
  {
    id: 'gal-5',
    title: 'Sudut Baca & Perpustakaan Cahaya',
    category: 'Arsitektur & Ruang',
    caption:
      'Koleksi literatur lintas bahasa tertata di rak kayu terbuka untuk menumbuhkan kebiasaan membaca mandiri setiap hari.',
    unitLabel: 'SD – SMA',
    dateLabel: 'September 2026',
    imageUrl: '/images/philosophy_study.jpg',
    imageAlt: 'Ruang perpustakaan Aksara Hikmah dengan rak buku kayu dan meja baca yang diterangi cahaya pagi',
  },
  {
    id: 'gal-6',
    title: 'Koleksi Spesimen Rumah Kaca',
    category: 'Riset & Alam',
    caption:
      'Tanaman sukulen dan flora lokal dirawat oleh tim riset siswa sebagai bagian dari pembelajaran ekologi terapan.',
    unitLabel: 'SD & SMP',
    dateLabel: 'Oktober 2026',
    imageUrl: '/images/bento_science.jpg',
    imageAlt: 'Koleksi tanaman botani di rumah kaca sekolah sebagai media pengamatan riset sains siswa',
  },
  {
    id: 'gal-7',
    title: 'Jurnal Refleksi Pagi Siswa',
    category: 'Kegiatan Belajar',
    caption:
      'Setiap siswa SD membiasakan menulis gagasan singkat dengan tulisan tangan yang rapi sebelum memulai proyek kelompok.',
    unitLabel: 'SD',
    dateLabel: 'November 2026',
    imageUrl: '/images/unit_sd.jpg',
    imageAlt: 'Buku jurnal refleksi dan pensil kayu di atas meja belajar siswa SD Aksara Hikmah',
  },
  {
    id: 'gal-8',
    title: 'Pustaka Riset SMA Boarding',
    category: 'Tahfidz & Adab',
    caption:
      'Kajian kitab klasik dan literatur sains modern menjadi bekal siswa asrama menyiapkan karya tulis akhir.',
    unitLabel: 'SMA / Boarding',
    dateLabel: 'September 2026',
    imageUrl: '/images/unit_sma.jpg',
    imageAlt: 'Tumpukan buku literatur dan referensi riset ilmiah bagi siswa SMA Boarding Aksara Hikmah',
  },
  {
    id: 'gal-9',
    title: 'Teras Hijau & Koridor Terbuka',
    category: 'Arsitektur & Ruang',
    caption:
      'Koridor antar ruang kelas dirancang menyatu dengan vegetasi tropis agar anak bergerak bebas di ruang yang sehat.',
    unitLabel: 'Kampus Terpadu',
    dateLabel: 'Agustus 2026',
    imageUrl: '/images/bento_campus.jpg',
    imageAlt: 'Halaman terbuka kampus yang asri dengan tanaman tropis rindang dan pencahayaan alami',
  },
];
