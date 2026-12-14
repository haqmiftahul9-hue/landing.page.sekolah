export interface EducationUnit {
  id: 'paud' | 'sd' | 'smp' | 'sma';
  label: string;
  age: string;
  title: string;
  description: string;
  ratio: string;
  image: string;
  imageAlt: string;
  habits: string[];
}

export interface PpdbStep {
  step: string;
  title: string;
  window: string;
  summary: string;
  detail: string;
  deliverable: string;
}

export interface Testimonial {
  quote: string;
  author: string;
  role: string;
}

export const NAV_LINKS = [
  { href: '/#filosofi', label: 'Tentang Kami', routePage: 'home' as const },
  { href: '/#jenjang', label: 'Jenjang', routePage: 'home' as const },
  { href: '/#keunggulan', label: 'Kurikulum & Adab', routePage: 'home' as const },
  { href: '/berita', label: 'Berita', routePage: 'news' as const },
  { href: '/galeri', label: 'Galeri', routePage: 'gallery' as const },
  { href: '/#ppdb', label: 'PPDB', routePage: 'home' as const },
] as const;

export const HERO_HIGHLIGHTS = [
  { icon: 'trees' as const, label: 'Kampus Hijau 4,2 Ha' },
  { icon: 'book-open' as const, label: 'PAUD – SMA Boarding' },
  { icon: 'award' as const, label: 'Akreditasi A Unggul' },
];

export const VALUE_MARQUEE_ITEMS = [
  { text: 'Beradab', primary: true },
  { text: 'Literat', primary: false },
  { text: 'Berpikir Kritis', primary: true },
  { text: 'Berwawasan Global', primary: false },
  { text: 'Berakar Pada Hikmah', primary: true },
] as const;

export const EDUCATION_UNITS: EducationUnit[] = [
  {
    id: 'paud',
    label: 'TK / PAUD',
    age: 'Usia 4–6 Tahun',
    title: 'Menumbuhkan Rasa Takjub & Adab Lembut',
    description:
      'Fase awal kanak-kanak dirawat melalui eksplorasi alam, literasi cerita, dan pembiasaan adab keseharian tanpa tekanan akademik yang terburu-buru.',
    ratio: '1 : 6',
    image: '/images/unit_paud.jpg',
    imageAlt: 'Kegiatan menyusun balok kayu edukatif untuk melatih motorik dan rasa ingin tahu anak PAUD',
    habits: [
      'Tadabbur alam pagi di kebun sekolah',
      'Lingkaran cerita & pengenalan huruf hijaiyah serta aksara',
      'Kemandirian merawat diri dan berbagi dengan teman',
    ],
  },
  {
    id: 'sd',
    label: 'SD',
    age: 'Usia 7–12 Tahun',
    title: 'Fondasi Literasi, Numerasi & Kemandirian',
    description:
      'Siswa membangun kecintaan membaca, kemampuan menulis gagasan secara jernih, dan pemahaman sains terapan yang terhubung dengan nilai-nilai Al-Qur’an.',
    ratio: '1 : 10',
    image: '/images/unit_sd.jpg',
    imageAlt: 'Buku jurnal refleksi dan pensil kayu di atas meja belajar siswa SD Aksara Hikmah',
    habits: [
      'Pojok baca harian & jurnal refleksi berbahasa Indonesia',
      'Tahfidz bertahap dengan pendekatan makna kontekstual',
      'Proyek sains lingkungan dan kebun pangan sekolah',
    ],
  },
  {
    id: 'smp',
    label: 'SMP',
    age: 'Usia 13–15 Tahun',
    title: 'Nalar Kritis, Riset & Kepemimpinan Diri',
    description:
      'Masa transisi menuju kedewasaan intelektual. Siswa dilatih menyusun argumen berbasis riset, berdiskusi lintas perspektif, dan bertanggung jawab atas amanah sosial.',
    ratio: '1 : 12',
    image: '/images/unit_smp.jpg',
    imageAlt: 'Siswa SMP berkolaborasi pada proyek riset sains dan literasi',
    habits: [
      'Kajian karya tulis ilmiah & seminar mini bulanan',
      'Program kepemimpinan komunitas dan bakti masyarakat',
      'Penguatan bahasa Arab dan Inggris aktif dalam diskusi',
    ],
  },
  {
    id: 'sma',
    label: 'SMA / Boarding',
    age: 'Usia 16–18 Tahun',
    title: 'Kedalaman Hikmah & Kesiapan Peradaban',
    description:
      'Lingkungan asrama yang hangat membentuk kemandirian hidup, kedalaman spiritual, serta persiapan matang menuju perguruan tinggi unggulan dalam dan luar negeri.',
    ratio: '1 : 10',
    image: '/images/unit_sma.jpg',
    imageAlt: 'Tumpukan buku literatur dan referensi riset ilmiah bagi siswa SMA Boarding Aksara Hikmah',
    habits: [
      'Halaqah pemikiran Islam kontemporer & etika sains',
      'Mentoring riset minat khusus dan portofolio universitas',
      'Tata kelola kehidupan asrama berbasis musyawarah & adab',
    ],
  },
];

export const PPDB_STEPS: PpdbStep[] = [
  {
    step: '01',
    title: 'Observasi & Tur Kampus',
    window: 'Oktober – Januari',
    summary: 'Mengenal ruang belajar, budaya adab, dan berdialog langsung dengan pimpinan unit.',
    detail:
      'Kami mengundang Ayah dan Bunda hadir langsung di kampus untuk merasakan ritme harian sekolah, melihat proses belajar di kelas, serta berdiskusi mengenai keselarasan visi pengasuhan keluarga dan sekolah.',
    deliverable: 'Kunjungan privat berdurasi 90 menit setiap Selasa & Sabtu pagi.',
  },
  {
    step: '02',
    title: 'Pendaftaran Daring',
    window: 'November – Februari',
    summary: 'Pengisian profil ananda, riwayat tumbuh kembang, dan esai singkat orang tua.',
    detail:
      'Formulir pendaftaran dirancang tidak hanya mencatat data administratif, melainkan juga memahami minat, kebiasaan belajar, serta harapan orang tua terhadap perjalanan pendidikan ananda.',
    deliverable: 'Unggah akta kelahiran, kartu keluarga, dan rapor 2 semester terakhir.',
  },
  {
    step: '03',
    title: 'Asesmen Kesiapan Belajar',
    window: 'Januari – Maret',
    summary: 'Sesi interaksi hangat bagi ananda dan wawancara kemitraan bersama orang tua.',
    detail:
      'Bukan ujian hafalan kaku. Ananda mengikuti aktivitas kelompok, observasi literasi-numerasi sesuai usia, sementara orang tua berdialog dengan tim pendidik mengenai kesiapan pendampingan bersama.',
    deliverable: 'Dilaksanakan secara tatap muka di kampus dalam suasana yang tenang.',
  },
  {
    step: '04',
    title: 'Pengumuman & Daftar Ulang',
    window: 'Maret – April',
    summary: 'Penerimaan resmi, pertemuan awal wali murid, dan penyiapan transisi ananda.',
    detail:
      'Hasil asesmen disampaikan secara personal disertai catatan kekuatan serta area pendampingan ananda. Setelah daftar ulang, keluarga tergabung dalam program orientasi sebelum tahun ajaran dimulai.',
    deliverable: 'Surat keputusan penerimaan & jadwal orientasi keluarga baru.',
  },
];

export const TESTIMONIALS: Testimonial[] = [
  {
    quote:
      'Yang paling kami syukuri bukanlah sekadar nilai rapor, melainkan bagaimana anak kami pulang dengan rasa ingin tahu yang hidup, tutur kata yang santun, dan ketenangan saat menghadapi masalah.',
    author: 'dr. Ratna Kusumawardhani',
    role: 'Orang Tua Siswa SD & SMP — Bergabung sejak 2021',
  },
  {
    quote:
      'Di asrama Aksara Hikmah, kami tidak diajari menghafal untuk sekadar lulus ujian. Para guru mengajak kami membaca buku-buku besar, merenungi ayat alam, dan mempertanyakan bagaimana ilmu bisa bermanfaat bagi sekitar.',
    author: 'Muhammad Farhan Al-Farisi',
    role: 'Alumni SMA Boarding 2024 — Mahasiswa Teknik Lingkungan ITB',
  },
  {
    quote:
      'Suasana kampusnya yang tenang dan terbuka membuat anak saya yang awalnya pemalu perlahan berani menyuarakan pendapatnya di forum diskusi, dengan adab mendengarkan yang sangat baik.',
    author: 'Hendra Wijaya, M.Sc.',
    role: 'Orang Tua Siswa SMA Boarding — Bandung',
  },
];
