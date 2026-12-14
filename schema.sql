-- ============================================================================
-- Yayasan Aksara Hikmah Indonesia (Yayasan Pendidikan Islam)
-- Supabase PostgreSQL Schema & Seed Script
-- Compatible with Supabase SQL Editor & Supabase CLI migrations
-- ============================================================================

-- 1. EXTENSIONS
create extension if not exists pgcrypto with schema extensions;

-- 2. CUSTOM ENUM TYPES
do $$
begin
  if not exists (select 1 from pg_type where typname = 'education_unit_code') then
    create type public.education_unit_code as enum ('paud', 'sd', 'smp', 'sma');
  end if;

  if not exists (select 1 from pg_type where typname = 'visit_status') then
    create type public.visit_status as enum ('pending', 'contacted', 'scheduled', 'completed', 'cancelled');
  end if;

  if not exists (select 1 from pg_type where typname = 'ppdb_application_status') then
    create type public.ppdb_application_status as enum (
      'draft',
      'submitted',
      'reviewing',
      'assessment_scheduled',
      'accepted',
      'waitlisted',
      'enrolled',
      'declined'
    );
  end if;

  if not exists (select 1 from pg_type where typname = 'staff_role') then
    create type public.staff_role as enum ('admin', 'staff_admisi', 'editor');
  end if;
end
$$;

-- 3. UTILITY TRIGGER & AUTH HELPER FUNCTIONS
create or replace function public.set_updated_at()
returns trigger
language plpgsql
as $$
begin
  new.updated_at = timezone('utc', now());
  return new;
end;
$$;

-- 4. ADMIN & STAFF PROFILES (linked to Supabase Auth)
create table if not exists public.admin_profiles (
  id uuid primary key references auth.users (id) on delete cascade,
  full_name text not null check (char_length(trim(full_name)) >= 2),
  role public.staff_role not null default 'staff_admisi',
  is_active boolean not null default true,
  created_at timestamptz not null default timezone('utc', now()),
  updated_at timestamptz not null default timezone('utc', now())
);

create trigger trg_admin_profiles_updated_at
  before update on public.admin_profiles
  for each row execute function public.set_updated_at();

create or replace function public.is_staff()
returns boolean
language sql
stable
security definer
set search_path = public
as $$
  select exists (
    select 1
    from public.admin_profiles
    where id = auth.uid()
      and is_active = true
  );
$$;

create or replace function public.is_admin()
returns boolean
language sql
stable
security definer
set search_path = public
as $$
  select exists (
    select 1
    from public.admin_profiles
    where id = auth.uid()
      and is_active = true
      and role = 'admin'
  );
$$;

-- 5. INSTITUTIONAL SETTINGS (Singleton CMS Config)
create table if not exists public.school_settings (
  id smallint primary key default 1 check (id = 1),
  brand_name text not null default 'Aksara Hikmah',
  brand_subtitle text not null default 'Yayasan Pendidikan Islam',
  foundation_name text not null default 'Yayasan Aksara Hikmah Indonesia',
  academic_year text not null default '2026/2027',
  ppdb_open boolean not null default true,
  ppdb_badge_text text not null default 'Penerimaan Peserta Didik Baru (PPDB) 2026/2027 Dibuka',
  campus_area_label text not null default 'Kampus Hijau 4,2 Ha',
  units_summary_label text not null default 'PAUD – SMA Boarding',
  accreditation_label text not null default 'Akreditasi A Unggul',
  address text not null default 'Jl. Lembah Cendekia No. 18, Cimenyan, Kab. Bandung, Jawa Barat 40191',
  phone_office text not null default '+62 22 8740 1920',
  whatsapp_number text not null default '+62 812 2400 8819',
  email text not null default 'salam@aksarahikmah.sch.id',
  visit_schedule_note text not null default 'Sesi tur kampus privat dibuka setiap Selasa dan Sabtu pagi.',
  updated_at timestamptz not null default timezone('utc', now())
);

create trigger trg_school_settings_updated_at
  before update on public.school_settings
  for each row execute function public.set_updated_at();

-- 6. EDUCATION UNITS (TK/PAUD, SD, SMP, SMA/Boarding)
create table if not exists public.education_units (
  id uuid primary key default gen_random_uuid(),
  code public.education_unit_code not null unique,
  label text not null,
  age_range text not null,
  title text not null,
  description text not null,
  teacher_student_ratio text not null,
  image_url text not null,
  image_alt text not null,
  habits text[] not null default '{}',
  quota_per_year integer check (quota_per_year is null or quota_per_year > 0),
  sort_order integer not null default 0,
  is_active boolean not null default true,
  created_at timestamptz not null default timezone('utc', now()),
  updated_at timestamptz not null default timezone('utc', now())
);

create index if not exists idx_education_units_sort
  on public.education_units (sort_order)
  where is_active = true;

create trigger trg_education_units_updated_at
  before update on public.education_units
  for each row execute function public.set_updated_at();

-- 7. VALUE PILLARS (Running Marquee)
create table if not exists public.value_pillars (
  id uuid primary key default gen_random_uuid(),
  title text not null unique,
  is_primary_tone boolean not null default true,
  sort_order integer not null default 0,
  is_active boolean not null default true,
  created_at timestamptz not null default timezone('utc', now()),
  updated_at timestamptz not null default timezone('utc', now())
);

create trigger trg_value_pillars_updated_at
  before update on public.value_pillars
  for each row execute function public.set_updated_at();

-- 8. IMPACT METRICS (Filosofi Pendidikan & Jejak Dampak)
create table if not exists public.impact_metrics (
  id uuid primary key default gen_random_uuid(),
  prefix text not null default '',
  target_value integer not null check (target_value >= 0),
  suffix text not null default '',
  label text not null,
  surface_variant text not null default 'stone' check (surface_variant in ('stone', 'sage')),
  sort_order integer not null default 0,
  is_active boolean not null default true,
  created_at timestamptz not null default timezone('utc', now()),
  updated_at timestamptz not null default timezone('utc', now())
);

create trigger trg_impact_metrics_updated_at
  before update on public.impact_metrics
  for each row execute function public.set_updated_at();

-- 9. SCHOOL PROGRAMS / BENTO CARDS (Keunggulan & Kehidupan Sekolah)
create table if not exists public.school_programs (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique,
  eyebrow text,
  title text not null,
  description text not null,
  meta_label text,
  image_url text,
  image_alt text,
  cta_label text,
  cta_href text,
  surface_variant text not null default 'card' check (surface_variant in ('card', 'sage', 'stone')),
  grid_span text not null default 'col-span-6',
  sort_order integer not null default 0,
  is_published boolean not null default true,
  created_at timestamptz not null default timezone('utc', now()),
  updated_at timestamptz not null default timezone('utc', now())
);

create trigger trg_school_programs_updated_at
  before update on public.school_programs
  for each row execute function public.set_updated_at();

-- 10. PPDB STEPS (Alur Pendaftaran Interaktif)
create table if not exists public.ppdb_steps (
  id uuid primary key default gen_random_uuid(),
  academic_year text not null default '2026/2027',
  step_number text not null,
  title text not null,
  schedule_window text not null,
  summary text not null,
  detail text not null,
  deliverable text not null,
  sort_order integer not null default 0,
  is_active boolean not null default true,
  created_at timestamptz not null default timezone('utc', now()),
  updated_at timestamptz not null default timezone('utc', now()),
  unique (academic_year, step_number)
);

create index if not exists idx_ppdb_steps_year_order
  on public.ppdb_steps (academic_year, sort_order)
  where is_active = true;

create trigger trg_ppdb_steps_updated_at
  before update on public.ppdb_steps
  for each row execute function public.set_updated_at();

-- 11. TESTIMONIALS (Suara Orang Tua & Alumni)
create table if not exists public.testimonials (
  id uuid primary key default gen_random_uuid(),
  quote text not null,
  author_name text not null,
  author_role text not null,
  unit_code public.education_unit_code,
  sort_order integer not null default 0,
  is_published boolean not null default true,
  created_at timestamptz not null default timezone('utc', now()),
  updated_at timestamptz not null default timezone('utc', now())
);

create index if not exists idx_testimonials_published_order
  on public.testimonials (sort_order)
  where is_published = true;

create trigger trg_testimonials_updated_at
  before update on public.testimonials
  for each row execute function public.set_updated_at();

-- 12. NEWS & ARTICLES (Berita Yayasan)
create table if not exists public.news_posts (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique,
  title text not null,
  excerpt text not null,
  content text not null,
  pull_quote text,
  category text not null default 'Kegiatan Kampus',
  cover_image_url text,
  cover_image_alt text,
  author_id uuid references public.admin_profiles (id) on delete set null,
  author_name text not null default 'Redaksi Aksara Hikmah',
  author_role text not null default 'Tim Kurikulum & Literasi',
  read_time_minutes integer not null default 4 check (read_time_minutes > 0),
  is_featured boolean not null default false,
  is_published boolean not null default false,
  published_at timestamptz,
  created_at timestamptz not null default timezone('utc', now()),
  updated_at timestamptz not null default timezone('utc', now())
);

-- 12b. GALLERY ITEMS (Galeri Dokumentasi Kampus)
create table if not exists public.gallery_items (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  category text not null default 'Kegiatan Belajar',
  caption text not null,
  unit_label text not null default 'Kampus Terpadu',
  taken_at_label text not null default '2026',
  image_url text not null,
  image_alt text not null,
  sort_order integer not null default 0,
  is_published boolean not null default true,
  created_at timestamptz not null default timezone('utc', now()),
  updated_at timestamptz not null default timezone('utc', now())
);

create index if not exists idx_gallery_items_published_order
  on public.gallery_items (sort_order)
  where is_published = true;

create trigger trg_gallery_items_updated_at
  before update on public.gallery_items
  for each row execute function public.set_updated_at();

create index if not exists idx_news_posts_published
  on public.news_posts (published_at desc)
  where is_published = true;

create trigger trg_news_posts_updated_at
  before update on public.news_posts
  for each row execute function public.set_updated_at();

-- 13. CAMPUS VISIT REQUESTS (Formulir Modal Jadwalkan Kunjungan Kampus)
create table if not exists public.campus_visit_requests (
  id uuid primary key default gen_random_uuid(),
  parent_name text not null check (char_length(trim(parent_name)) >= 3),
  whatsapp_number text not null check (
    char_length(regexp_replace(whatsapp_number, '\D', '', 'g')) between 9 and 15
  ),
  unit_code public.education_unit_code not null,
  unit_label text not null,
  preferred_day text not null default 'Fleksibel' check (preferred_day in ('Selasa', 'Sabtu', 'Fleksibel')),
  preferred_date date,
  notes text,
  status public.visit_status not null default 'pending',
  handled_by uuid references public.admin_profiles (id) on delete set null,
  admin_notes text,
  created_at timestamptz not null default timezone('utc', now()),
  updated_at timestamptz not null default timezone('utc', now())
);

create index if not exists idx_campus_visit_requests_status_created
  on public.campus_visit_requests (status, created_at desc);

create trigger trg_campus_visit_requests_updated_at
  before update on public.campus_visit_requests
  for each row execute function public.set_updated_at();

-- 14. PPDB APPLICATIONS (Tahap 02–04 Pendaftaran Peserta Didik Baru)
create sequence if not exists public.ppdb_reg_seq start 1;

create or replace function public.generate_ppdb_registration_number()
returns trigger
language plpgsql
as $$
declare
  year_prefix text;
begin
  if new.registration_number is null or trim(new.registration_number) = '' then
    year_prefix := split_part(new.academic_year, '/', 1);
    new.registration_number := format(
      'AH-%s-%s',
      coalesce(nullif(year_prefix, ''), to_char(timezone('utc', now()), 'YYYY')),
      lpad(nextval('public.ppdb_reg_seq')::text, 4, '0')
    );
  end if;
  return new;
end;
$$;

create table if not exists public.ppdb_applications (
  id uuid primary key default gen_random_uuid(),
  registration_number text not null unique default '',
  academic_year text not null default '2026/2027',
  unit_code public.education_unit_code not null,
  visit_request_id uuid references public.campus_visit_requests (id) on delete set null,
  student_full_name text not null check (char_length(trim(student_full_name)) >= 2),
  student_nickname text,
  birth_place text not null,
  birth_date date not null,
  gender text not null check (gender in ('Laki-laki', 'Perempuan')),
  previous_school text,
  parent_name text not null check (char_length(trim(parent_name)) >= 3),
  parent_whatsapp text not null check (
    char_length(regexp_replace(parent_whatsapp, '\D', '', 'g')) between 9 and 15
  ),
  parent_email text check (parent_email is null or parent_email ~* '^[^@\s]+@[^@\s]+\.[^@\s]+$'),
  parent_essay text,
  birth_certificate_path text,
  family_card_path text,
  report_card_path text,
  status public.ppdb_application_status not null default 'submitted',
  assessment_scheduled_at timestamptz,
  decision_notes text,
  reviewed_by uuid references public.admin_profiles (id) on delete set null,
  created_at timestamptz not null default timezone('utc', now()),
  updated_at timestamptz not null default timezone('utc', now())
);

create index if not exists idx_ppdb_applications_unit_status
  on public.ppdb_applications (academic_year, unit_code, status, created_at desc);

create trigger trg_ppdb_registration_number
  before insert on public.ppdb_applications
  for each row execute function public.generate_ppdb_registration_number();

create trigger trg_ppdb_applications_updated_at
  before update on public.ppdb_applications
  for each row execute function public.set_updated_at();

-- ============================================================================
-- 15. ROW LEVEL SECURITY (RLS) POLICIES
-- ============================================================================

alter table public.admin_profiles enable row level security;
alter table public.school_settings enable row level security;
alter table public.education_units enable row level security;
alter table public.value_pillars enable row level security;
alter table public.impact_metrics enable row level security;
alter table public.school_programs enable row level security;
alter table public.ppdb_steps enable row level security;
alter table public.testimonials enable row level security;
alter table public.news_posts enable row level security;
alter table public.gallery_items enable row level security;
alter table public.campus_visit_requests enable row level security;
alter table public.ppdb_applications enable row level security;

-- admin_profiles
create policy "Staff can view own profile or admins view all"
  on public.admin_profiles for select
  to authenticated
  using (id = auth.uid() or public.is_admin());

create policy "Admins manage staff profiles"
  on public.admin_profiles for all
  to authenticated
  using (public.is_admin())
  with check (public.is_admin());

-- Public read-only catalog tables
create policy "Public can read school settings"
  on public.school_settings for select
  to anon, authenticated
  using (true);

create policy "Staff can update school settings"
  on public.school_settings for update
  to authenticated
  using (public.is_staff())
  with check (public.is_staff());

create policy "Public can read active education units"
  on public.education_units for select
  to anon, authenticated
  using (is_active = true or public.is_staff());

create policy "Staff can manage education units"
  on public.education_units for all
  to authenticated
  using (public.is_staff())
  with check (public.is_staff());

create policy "Public can read active value pillars"
  on public.value_pillars for select
  to anon, authenticated
  using (is_active = true or public.is_staff());

create policy "Staff can manage value pillars"
  on public.value_pillars for all
  to authenticated
  using (public.is_staff())
  with check (public.is_staff());

create policy "Public can read active impact metrics"
  on public.impact_metrics for select
  to anon, authenticated
  using (is_active = true or public.is_staff());

create policy "Staff can manage impact metrics"
  on public.impact_metrics for all
  to authenticated
  using (public.is_staff())
  with check (public.is_staff());

create policy "Public can read published school programs"
  on public.school_programs for select
  to anon, authenticated
  using (is_published = true or public.is_staff());

create policy "Staff can manage school programs"
  on public.school_programs for all
  to authenticated
  using (public.is_staff())
  with check (public.is_staff());

create policy "Public can read active PPDB steps"
  on public.ppdb_steps for select
  to anon, authenticated
  using (is_active = true or public.is_staff());

create policy "Staff can manage PPDB steps"
  on public.ppdb_steps for all
  to authenticated
  using (public.is_staff())
  with check (public.is_staff());

create policy "Public can read published testimonials"
  on public.testimonials for select
  to anon, authenticated
  using (is_published = true or public.is_staff());

create policy "Staff can manage testimonials"
  on public.testimonials for all
  to authenticated
  using (public.is_staff())
  with check (public.is_staff());

create policy "Public can read published news posts"
  on public.news_posts for select
  to anon, authenticated
  using (is_published = true or public.is_staff());

create policy "Staff can manage news posts"
  on public.news_posts for all
  to authenticated
  using (public.is_staff())
  with check (public.is_staff());

create policy "Public can read published gallery items"
  on public.gallery_items for select
  to anon, authenticated
  using (is_published = true or public.is_staff());

create policy "Staff can manage gallery items"
  on public.gallery_items for all
  to authenticated
  using (public.is_staff())
  with check (public.is_staff());

-- Operational lead & admission tables (write-only for public, full access for staff)
create policy "Anyone can submit a campus visit request"
  on public.campus_visit_requests for insert
  to anon, authenticated
  with check (
    status = 'pending'
    and handled_by is null
    and admin_notes is null
  );

create policy "Staff can read and manage campus visit requests"
  on public.campus_visit_requests for all
  to authenticated
  using (public.is_staff())
  with check (public.is_staff());

create policy "Anyone can submit a PPDB application"
  on public.ppdb_applications for insert
  to anon, authenticated
  with check (
    status = 'submitted'
    and reviewed_by is null
    and decision_notes is null
    and assessment_scheduled_at is null
  );

create policy "Staff can read and manage PPDB applications"
  on public.ppdb_applications for all
  to authenticated
  using (public.is_staff())
  with check (public.is_staff());

-- ============================================================================
-- 16. SUPABASE STORAGE BUCKETS (Media Publik & Berkas PPDB Privat)
-- ============================================================================

insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values
  ('campus-media', 'campus-media', true, 5242880, array['image/jpeg', 'image/png', 'image/webp', 'image/avif']),
  ('ppdb-documents', 'ppdb-documents', false, 10485760, array['application/pdf', 'image/jpeg', 'image/png'])
on conflict (id) do nothing;

create policy "Public can view campus media"
  on storage.objects for select
  to public
  using (bucket_id = 'campus-media');

create policy "Staff can manage campus media"
  on storage.objects for all
  to authenticated
  using (bucket_id = 'campus-media' and public.is_staff())
  with check (bucket_id = 'campus-media' and public.is_staff());

create policy "Public can upload PPDB documents"
  on storage.objects for insert
  to anon, authenticated
  with check (bucket_id = 'ppdb-documents');

create policy "Staff can inspect and manage PPDB documents"
  on storage.objects for select
  to authenticated
  using (bucket_id = 'ppdb-documents' and public.is_staff());

-- Catatan aktivasi admin pertama (jalankan di Supabase SQL Editor setelah user daftar di Auth):
-- insert into public.admin_profiles (id, full_name, role)
-- values ('<UUID-USER-DARI-AUTH-USERS>', 'Admin Yayasan', 'admin');

-- ============================================================================
-- 17. SEED DATA (Sesuai Konten Website Aksara Hikmah)
-- ============================================================================

insert into public.school_settings (id)
values (1)
on conflict (id) do nothing;

insert into public.value_pillars (title, is_primary_tone, sort_order) values
  ('Beradab', true, 1),
  ('Literat', false, 2),
  ('Berpikir Kritis', true, 3),
  ('Berwawasan Global', false, 4),
  ('Berakar Pada Hikmah', true, 5)
on conflict (title) do nothing;

insert into public.impact_metrics (prefix, target_value, suffix, label, surface_variant, sort_order)
select * from (values
  ('1 : ', 10, '', 'Rasio Pendampingan', 'stone', 1),
  ('', 18, ' Th', 'Merawat Pendidikan', 'stone', 2),
  ('', 94, '%', 'Studi Lanjut Unggulan', 'stone', 3),
  ('', 100, '%', 'Kurikulum Terpadu Adab', 'sage', 4)
) as v(prefix, target_value, suffix, label, surface_variant, sort_order)
where not exists (select 1 from public.impact_metrics);

insert into public.education_units (
  code, label, age_range, title, description, teacher_student_ratio, image_url, image_alt, habits, sort_order
) values
  (
    'paud',
    'TK / PAUD',
    'Usia 4–6 Tahun',
    'Menumbuhkan Rasa Takjub & Adab Lembut',
    'Fase awal kanak-kanak dirawat melalui eksplorasi alam, literasi cerita, dan pembiasaan adab keseharian tanpa tekanan akademik yang terburu-buru.',
    '1 : 6',
    '/images/unit_paud.jpg',
    'Kegiatan menyusun balok kayu edukatif untuk melatih motorik dan rasa ingin tahu anak PAUD',
    array[
      'Tadabbur alam pagi di kebun sekolah',
      'Lingkaran cerita & pengenalan huruf hijaiyah serta aksara',
      'Kemandirian merawat diri dan berbagi dengan teman'
    ],
    1
  ),
  (
    'sd',
    'SD',
    'Usia 7–12 Tahun',
    'Fondasi Literasi, Numerasi & Kemandirian',
    'Siswa membangun kecintaan membaca, kemampuan menulis gagasan secara jernih, dan pemahaman sains terapan yang terhubung dengan nilai-nilai Al-Qur’an.',
    '1 : 10',
    '/images/unit_sd.jpg',
    'Buku jurnal refleksi dan pensil kayu di atas meja belajar siswa SD Aksara Hikmah',
    array[
      'Pojok baca harian & jurnal refleksi berbahasa Indonesia',
      'Tahfidz bertahap dengan pendekatan makna kontekstual',
      'Proyek sains lingkungan dan kebun pangan sekolah'
    ],
    2
  ),
  (
    'smp',
    'SMP',
    'Usia 13–15 Tahun',
    'Nalar Kritis, Riset & Kepemimpinan Diri',
    'Masa transisi menuju kedewasaan intelektual. Siswa dilatih menyusun argumen berbasis riset, berdiskusi lintas perspektif, dan bertanggung jawab atas amanah sosial.',
    '1 : 12',
    '/images/unit_smp.jpg',
    'Siswa SMP berkolaborasi pada proyek riset sains dan literasi',
    array[
      'Kajian karya tulis ilmiah & seminar mini bulanan',
      'Program kepemimpinan komunitas dan bakti masyarakat',
      'Penguatan bahasa Arab dan Inggris aktif dalam diskusi'
    ],
    3
  ),
  (
    'sma',
    'SMA / Boarding',
    'Usia 16–18 Tahun',
    'Kedalaman Hikmah & Kesiapan Peradaban',
    'Lingkungan asrama yang hangat membentuk kemandirian hidup, kedalaman spiritual, serta persiapan matang menuju perguruan tinggi unggulan dalam dan luar negeri.',
    '1 : 10',
    '/images/unit_sma.jpg',
    'Tumpukan buku literatur dan referensi riset ilmiah bagi siswa SMA Boarding Aksara Hikmah',
    array[
      'Halaqah pemikiran Islam kontemporer & etika sains',
      'Mentoring riset minat khusus dan portofolio universitas',
      'Tata kelola kehidupan asrama berbasis musyawarah & adab'
    ],
    4
  )
on conflict (code) do update set
  label = excluded.label,
  age_range = excluded.age_range,
  title = excluded.title,
  description = excluded.description,
  teacher_student_ratio = excluded.teacher_student_ratio,
  image_url = excluded.image_url,
  image_alt = excluded.image_alt,
  habits = excluded.habits,
  sort_order = excluded.sort_order;

insert into public.school_programs (
  slug, eyebrow, title, description, meta_label, image_url, image_alt, cta_label, cta_href, surface_variant, grid_span, sort_order
) values
  (
    'tahfidz-tadabbur',
    'Spiritualitas Membumi',
    'Tahfidz & Tadabbur Kontekstual',
    'Hafalan Al-Qur’an dijalani tanpa beban target mekanis, melainkan disertai pemahaman makna ayat dan penerapannya dalam akhlak sehari-hari.',
    null,
    '/images/bento_tahfidz.jpg',
    'Ruang tahfidz berarsitektur kayu jati dengan pencahayaan pagi yang tenang',
    null,
    '#ppdb',
    'card',
    'lg:col-span-7',
    1
  ),
  (
    'riset-literasi-sains',
    'Ekspedisi Ilmiah',
    'Riset & Literasi Sains',
    'Belajar langsung dari kebun botani, laboratorium terpadu, dan penulisan karya riset sejak dini.',
    null,
    '/images/bento_science.jpg',
    'Koleksi tanaman botani di rumah kaca sekolah sebagai media pengamatan riset sains siswa',
    null,
    '#ppdb',
    'sage',
    'lg:col-span-5',
    2
  ),
  (
    'komunikasi-dwibahasa',
    null,
    'Komunikasi Dwibahasa & Retorika',
    'Kemampuan menyimak, berdialog dengan santun, dan mempresentasikan gagasan secara jernih dalam bahasa Indonesia baku, Inggris, serta Arab.',
    'Indonesia · Inggris · Arab',
    null,
    null,
    null,
    null,
    'stone',
    'lg:col-span-5',
    3
  ),
  (
    'lingkungan-belajar-asri',
    'Ruang Tumbuh',
    'Lingkungan Belajar Asri',
    'Arsitektur paviliun terbuka dengan sirkulasi udara alami, ruang baca tenang, dan lapangan hijau yang ramah bagi gerak anak.',
    null,
    '/images/bento_campus.jpg',
    'Halaman terbuka kampus yang asri dengan tanaman tropis rindang dan pencahayaan alami',
    'Lihat Jadwal Kunjungan',
    '#kunjungan',
    'card',
    'lg:col-span-7',
    4
  )
on conflict (slug) do nothing;

insert into public.ppdb_steps (
  academic_year, step_number, title, schedule_window, summary, detail, deliverable, sort_order
) values
  (
    '2026/2027',
    '01',
    'Observasi & Tur Kampus',
    'Oktober – Januari',
    'Mengenal ruang belajar, budaya adab, dan berdialog langsung dengan pimpinan unit.',
    'Kami mengundang Ayah dan Bunda hadir langsung di kampus untuk merasakan ritme harian sekolah, melihat proses belajar di kelas, serta berdiskusi mengenai keselarasan visi pengasuhan keluarga dan sekolah.',
    'Kunjungan privat berdurasi 90 menit setiap Selasa & Sabtu pagi.',
    1
  ),
  (
    '2026/2027',
    '02',
    'Pendaftaran Daring',
    'November – Februari',
    'Pengisian profil ananda, riwayat tumbuh kembang, dan esai singkat orang tua.',
    'Formulir pendaftaran dirancang tidak hanya mencatat data administratif, melainkan juga memahami minat, kebiasaan belajar, serta harapan orang tua terhadap perjalanan pendidikan ananda.',
    'Unggah akta kelahiran, kartu keluarga, dan rapor 2 semester terakhir.',
    2
  ),
  (
    '2026/2027',
    '03',
    'Asesmen Kesiapan Belajar',
    'Januari – Maret',
    'Sesi interaksi hangat bagi ananda dan wawancara kemitraan bersama orang tua.',
    'Bukan ujian hafalan kaku. Ananda mengikuti aktivitas kelompok, observasi literasi-numerasi sesuai usia, sementara orang tua berdialog dengan tim pendidik mengenai kesiapan pendampingan bersama.',
    'Dilaksanakan secara tatap muka di kampus dalam suasana yang tenang.',
    3
  ),
  (
    '2026/2027',
    '04',
    'Pengumuman & Daftar Ulang',
    'Maret – April',
    'Penerimaan resmi, pertemuan awal wali murid, dan penyiapan transisi ananda.',
    'Hasil asesmen disampaikan secara personal disertai catatan kekuatan serta area pendampingan ananda. Setelah daftar ulang, keluarga tergabung dalam program orientasi sebelum tahun ajaran dimulai.',
    'Surat keputusan penerimaan & jadwal orientasi keluarga baru.',
    4
  )
on conflict (academic_year, step_number) do update set
  title = excluded.title,
  schedule_window = excluded.schedule_window,
  summary = excluded.summary,
  detail = excluded.detail,
  deliverable = excluded.deliverable,
  sort_order = excluded.sort_order;

insert into public.testimonials (quote, author_name, author_role, unit_code, sort_order)
select * from (values
  (
    'Yang paling kami syukuri bukanlah sekadar nilai rapor, melainkan bagaimana anak kami pulang dengan rasa ingin tahu yang hidup, tutur kata yang santun, dan ketenangan saat menghadapi masalah.',
    'dr. Ratna Kusumawardhani',
    'Orang Tua Siswa SD & SMP — Bergabung sejak 2021',
    'sd'::public.education_unit_code,
    1
  ),
  (
    'Di asrama Aksara Hikmah, kami tidak diajari menghafal untuk sekadar lulus ujian. Para guru mengajak kami membaca buku-buku besar, merenungi ayat alam, dan mempertanyakan bagaimana ilmu bisa bermanfaat bagi sekitar.',
    'Muhammad Farhan Al-Farisi',
    'Alumni SMA Boarding 2024 — Mahasiswa Teknik Lingkungan ITB',
    'sma'::public.education_unit_code,
    2
  ),
  (
    'Suasana kampusnya yang tenang dan terbuka membuat anak saya yang awalnya pemalu perlahan berani menyuarakan pendapatnya di forum diskusi, dengan adab mendengarkan yang sangat baik.',
    'Hendra Wijaya, M.Sc.',
    'Orang Tua Siswa SMA Boarding — Bandung',
    'sma'::public.education_unit_code,
    3
  )
) as v(quote, author_name, author_role, unit_code, sort_order)
where not exists (select 1 from public.testimonials);

insert into public.news_posts (
  slug, title, excerpt, content, pull_quote, category, cover_image_url, cover_image_alt, author_name, author_role, read_time_minutes, is_featured, is_published, published_at
) values
  (
    'merawat-tradisi-literasi-dan-halaqah-pagi',
    'Merawat Tradisi Literasi dan Halaqah Pagi Sebelum Jam Pelajaran Pertama',
    'Bagaimana tiga puluh menit hening di paviliun kayu membentuk ketenangan batin dan kejernihan nalar siswa sebelum memasuki kelas sains maupun bahasa.',
    E'Setiap pagi pukul tujuh tepat, halaman kampus Yayasan Aksara Hikmah Indonesia di Cimenyan masih diselimuti kabut tipis pegunungan. Sebelum papan tulis diisi rumus matematika atau catatan eksperimen laboratorium, siswa dan guru berkumpul di paviliun kayu terbuka untuk menjalani halaqah pagi dan pembacaan sunyi.\n\nRitme ini dirancang bukan sebagai seremonial rutin semata, melainkan sebagai jeda sadar agar anak-anak hadir utuh secara ruhani sebelum memikul beban intelektual sepanjang hari. Dalam sesi ini, siswa membaca ayat Al-Qur''an secara tartil beserta terjemahan tematiknya, lalu menuliskan satu refleksi pendek di jurnal harian mereka.\n\nPara pendidik mengamati bahwa kebiasaan memulai hari dengan ketenangan berdampak langsung pada kualitas dialog di dalam kelas. Siswa lebih sabar menyimak pendapat teman, berani mengajukan pertanyaan yang jernih, dan tidak tergesa-gesa menyimpulkan persoalan.',
    'Ilmu yang masuk ke dalam hati yang tenang akan tumbuh menjadi hikmah, bukan sekadar hafalan ujian.',
    'Gagasan & Adab',
    '/images/bento_tahfidz.jpg',
    'Suasana pagi yang tenang di ruang tahfidz berarsitektur kayu jati Aksara Hikmah',
    'Ustadz Ahmad Fauzan, M.Pd.',
    'Direktur Kurikulum & Adab',
    5,
    true,
    true,
    '2026-11-28T07:00:00Z'
  ),
  (
    'ekspedisi-botani-cimenyan-riset-siswa-smp',
    'Ekspedisi Botani Lereng Cimenyan: Catatan Lapangan Peneliti Muda SMP',
    'Siswa kelas VIII mendokumentasikan dua belas spesies tumbuhan penutup tanah di sekitar kampus untuk proyek konservasi air hujan terpadu.',
    E'Selama empat pekan terakhir, kelas riset terapan SMP Aksara Hikmah mengubah lereng hijau di sisi timur kampus menjadi laboratorium terbuka. Berbekal kaca pembesar, buku sketsa lapangan, dan perangkat ukur kelembapan tanah sederhana, kelompok kecil siswa meneliti kemampuan akar tanaman lokal dalam menahan erosi.\n\nAlih-alih hanya menyalin definisi dari buku teks biologi, setiap kelompok diminta merumuskan pertanyaan penelitian mereka sendiri, mengambil sampel daun secara etis, lalu menyusun laporan tertulis berbahasa Indonesia baku yang dipresentasikan di hadapan guru dan wali murid.\n\nHasil pendataan siswa ini selanjutnya dimanfaatkan oleh tim pengelola kebun sekolah sebagai acuan penataan zona resapan baru di area kampus hijau seluas 4,2 hektare.',
    'Alam sekitar adalah kitab terbuka yang menunggu untuk dibaca dengan ketekunan dan rasa tanggung jawab.',
    'Riset Siswa',
    '/images/unit_smp.jpg',
    'Siswa SMP Aksara Hikmah mengamati spesimen daun dan menulis catatan riset laboratorium',
    'Nadia Rahmawati, S.Si.',
    'Koordinator Riset Sains SMP',
    4,
    false,
    true,
    '2026-11-19T08:30:00Z'
  ),
  (
    'pembukaan-tur-kampus-privat-ppdb-2026-2027',
    'Jadwal Observasi & Tur Kampus Privat PPDB 2026/2027 Resmi Dibuka',
    'Ayah dan Bunda kini dapat menjadwalkan kunjungan keluarga setiap Selasa dan Sabtu pagi untuk melihat langsung ritme kelas PAUD hingga SMA Boarding.',
    E'Penerimaan Peserta Didik Baru (PPDB) Tahun Ajaran 2026/2027 di Yayasan Aksara Hikmah Indonesia diawali dengan tahap pengenalan menyeluruh melalui Tur Kampus Privat. Kami membatasi jumlah keluarga dalam setiap sesi agar dialog bersama pimpinan unit berlangsung akrab dan mendalam.\n\nSelama kunjungan 90 menit, orang tua akan diajak menyusuri ruang belajar bernuansa kayu jati, perpustakaan, kebun pangan sekolah, hingga area asrama SMA Boarding. Tim pendidik juga membuka ruang diskusi terbuka mengenai kesiapan tumbuh kembang ananda serta keselarasan visi pengasuhan di rumah dan sekolah.',
    null,
    'Warta PPDB',
    '/images/hero_campus.jpg',
    'Halaman kampus Yayasan Aksara Hikmah Indonesia dengan arsitektur paviliun kayu di pagi hari',
    'Tim Admisi Yayasan',
    'Sekretariat PPDB Aksara Hikmah',
    3,
    false,
    true,
    '2026-11-04T06:00:00Z'
  )
on conflict (slug) do nothing;

insert into public.gallery_items (
  title, category, caption, unit_label, taken_at_label, image_url, image_alt, sort_order
)
select * from (values
  (
    'Pagi Teduh di Pelataran Utama',
    'Arsitektur & Ruang',
    'Sinar matahari pagi menyentuh selasar kayu jati dan taman hijau yang menghubungkan paviliun kelas utama.',
    'Kampus Terpadu',
    'November 2026',
    '/images/hero_campus.jpg',
    'Suasana pagi di halaman kampus Yayasan Aksara Hikmah Indonesia dengan arsitektur kayu jati dan pepohonan rindang',
    1
  ),
  (
    'Paviliun Tahfidz & Halaqah',
    'Tahfidz & Adab',
    'Ruang terbuka dengan kisi-kisi kayu alami untuk menjaga sirkulasi udara sekaligus menghadirkan suasana khusyuk saat tadabbur Al-Qur''an.',
    'Seluruh Jenjang',
    'Oktober 2026',
    '/images/bento_tahfidz.jpg',
    'Ruang tahfidz berarsitektur kayu jati dengan pencahayaan pagi yang tenang',
    2
  ),
  (
    'Eksperimen Botani Siswa SMP',
    'Riset & Alam',
    'Kolaborasi kelompok siswa mengidentifikasi struktur tulang daun dan mencatat pengamatan laboratorium secara langsung.',
    'SMP',
    'November 2026',
    '/images/unit_smp.jpg',
    'Siswa SMP berkolaborasi pada proyek riset sains dan literasi',
    3
  ),
  (
    'Eksplorasi Geometri Kayu PAUD',
    'Kegiatan Belajar',
    'Media belajar berbahan kayu alami melatih kepekaan motorik halus, pola, dan kesabaran anak sejak usia dini.',
    'TK / PAUD',
    'Oktober 2026',
    '/images/unit_paud.jpg',
    'Kegiatan menyusun balok kayu edukatif untuk melatih motorik dan rasa ingin tahu anak PAUD',
    4
  ),
  (
    'Sudut Baca & Perpustakaan Cahaya',
    'Arsitektur & Ruang',
    'Koleksi literatur lintas bahasa tertata di rak kayu terbuka untuk menumbuhkan kebiasaan membaca mandiri.',
    'SD – SMA',
    'September 2026',
    '/images/philosophy_study.jpg',
    'Ruang perpustakaan Aksara Hikmah dengan rak buku kayu dan meja baca yang diterangi cahaya pagi',
    5
  ),
  (
    'Koleksi Spesimen Rumah Kaca',
    'Riset & Alam',
    'Tanaman sukulen dan flora lokal dirawat oleh tim riset siswa sebagai bagian dari pembelajaran ekologi terapan.',
    'SD & SMP',
    'Oktober 2026',
    '/images/bento_science.jpg',
    'Koleksi tanaman botani di rumah kaca sekolah sebagai media pengamatan riset sains siswa',
    6
  ),
  (
    'Jurnal Refleksi Pagi Siswa',
    'Kegiatan Belajar',
    'Setiap siswa SD membiasakan menulis gagasan singkat dengan tulisan tangan yang rapi sebelum memulai proyek kelompok.',
    'SD',
    'November 2026',
    '/images/unit_sd.jpg',
    'Buku jurnal refleksi dan pensil kayu di atas meja belajar siswa SD Aksara Hikmah',
    7
  ),
  (
    'Pustaka Riset SMA Boarding',
    'Tahfidz & Adab',
    'Kajian kitab klasik dan literatur sains modern menjadi bekal siswa asrama menyiapkan karya tulis akhir.',
    'SMA / Boarding',
    'September 2026',
    '/images/unit_sma.jpg',
    'Tumpukan buku literatur dan referensi riset ilmiah bagi siswa SMA Boarding Aksara Hikmah',
    8
  ),
  (
    'Teras Hijau & Koridor Terbuka',
    'Arsitektur & Ruang',
    'Koridor antar ruang kelas dirancang menyatu dengan vegetasi tropis agar anak bergerak bebas di ruang yang sehat.',
    'Kampus Terpadu',
    'Agustus 2026',
    '/images/bento_campus.jpg',
    'Halaman terbuka kampus yang asri dengan tanaman tropis rindang dan pencahayaan alami',
    9
  )
) as v(title, category, caption, unit_label, taken_at_label, image_url, image_alt, sort_order)
where not exists (select 1 from public.gallery_items);
