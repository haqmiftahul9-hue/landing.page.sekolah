import {
  FALLBACK_GALLERY_ITEMS,
  FALLBACK_NEWS_POSTS,
  type GalleryItem,
  type NewsArticle,
} from '../data/contentData';

interface SupabaseNewsRow {
  id: string;
  slug: string;
  title: string;
  excerpt: string;
  content: string;
  pull_quote?: string | null;
  category: string;
  cover_image_url?: string | null;
  cover_image_alt?: string | null;
  author_name?: string | null;
  author_role?: string | null;
  read_time_minutes?: number | null;
  is_featured?: boolean | null;
  published_at?: string | null;
  created_at: string;
}

interface SupabaseGalleryRow {
  id: string;
  title: string;
  category: string;
  caption: string;
  unit_label?: string | null;
  taken_at_label?: string | null;
  image_url: string;
  image_alt: string;
}

const VALID_NEWS_CATEGORIES = new Set<NewsArticle['category']>([
  'Kegiatan Kampus',
  'Gagasan & Adab',
  'Riset Siswa',
  'Warta PPDB',
]);

const VALID_GALLERY_CATEGORIES = new Set<GalleryItem['category']>([
  'Arsitektur & Ruang',
  'Kegiatan Belajar',
  'Tahfidz & Adab',
  'Riset & Alam',
]);

export function isSupabaseConfigured(): boolean {
  return getSupabaseConfig() !== null;
}

function getSupabaseConfig() {
  const url = import.meta.env.VITE_SUPABASE_URL?.trim();
  const key = import.meta.env.VITE_SUPABASE_ANON_KEY?.trim();

  if (
    !url ||
    !key ||
    url.includes('your-project-ref') ||
    key.includes('your-supabase-anon')
  ) {
    return null;
  }

  return { url: url.replace(/\/$/, ''), key };
}

function formatIndonesianDate(isoDate: string): string {
  const parsed = new Date(isoDate);
  if (Number.isNaN(parsed.getTime())) return isoDate;
  return new Intl.DateTimeFormat('id-ID', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  }).format(parsed);
}

async function fetchSupabaseRest<T>(pathWithQuery: string, signal?: AbortSignal): Promise<T[] | null> {
  const config = getSupabaseConfig();
  if (!config) return null;

  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 5000);

  const onAbort = () => controller.abort();
  signal?.addEventListener('abort', onAbort);

  try {
    const res = await fetch(`${config.url}/rest/v1/${pathWithQuery}`, {
      headers: {
        apikey: config.key,
        Authorization: `Bearer ${config.key}`,
        Accept: 'application/json',
      },
      signal: controller.signal,
    });

    if (!res.ok) return null;
    const data: unknown = await res.json();
    return Array.isArray(data) ? (data as T[]) : null;
  } catch {
    return null;
  } finally {
    clearTimeout(timeout);
    signal?.removeEventListener('abort', onAbort);
  }
}

export async function fetchNewsPosts(signal?: AbortSignal): Promise<{
  items: NewsArticle[];
  source: 'supabase' | 'local';
}> {
  const rows = await fetchSupabaseRest<SupabaseNewsRow>(
    'news_posts?is_published=eq.true&order=is_featured.desc,published_at.desc.nullslast,created_at.desc',
    signal
  );

  if (!rows || rows.length === 0) {
    return { items: FALLBACK_NEWS_POSTS, source: 'local' };
  }

  const mapped: NewsArticle[] = rows.map((row) => {
    const category = VALID_NEWS_CATEGORIES.has(row.category as NewsArticle['category'])
      ? (row.category as NewsArticle['category'])
      : 'Kegiatan Kampus';

    const isoDate = (row.published_at ?? row.created_at).slice(0, 10);
    const paragraphs = row.content
      .split(/\n{2,}/)
      .map((p) => p.trim())
      .filter(Boolean);

    return {
      id: row.id,
      slug: row.slug,
      title: row.title,
      excerpt: row.excerpt,
      content: paragraphs.length > 0 ? paragraphs : [row.excerpt],
      pullQuote: row.pull_quote ?? undefined,
      category,
      coverImageUrl: row.cover_image_url || '/images/hero_campus.jpg',
      coverImageAlt: row.cover_image_alt || row.title,
      authorName: row.author_name || 'Redaksi Aksara Hikmah',
      authorRole: row.author_role || 'Tim Kurikulum & Literasi',
      publishedAt: isoDate,
      publishedLabel: formatIndonesianDate(isoDate),
      readTimeMinutes: row.read_time_minutes || Math.max(2, Math.ceil(row.content.length / 700)),
      featured: Boolean(row.is_featured),
    };
  });

  return { items: mapped, source: 'supabase' };
}

export async function fetchGalleryItems(signal?: AbortSignal): Promise<{
  items: GalleryItem[];
  source: 'supabase' | 'local';
}> {
  const rows = await fetchSupabaseRest<SupabaseGalleryRow>(
    'gallery_items?is_published=eq.true&order=sort_order.asc,created_at.desc',
    signal
  );

  if (!rows || rows.length === 0) {
    return { items: FALLBACK_GALLERY_ITEMS, source: 'local' };
  }

  const mapped: GalleryItem[] = rows.map((row) => {
    const category = VALID_GALLERY_CATEGORIES.has(row.category as GalleryItem['category'])
      ? (row.category as GalleryItem['category'])
      : 'Kegiatan Belajar';

    return {
      id: row.id,
      title: row.title,
      category,
      caption: row.caption,
      unitLabel: row.unit_label || 'Kampus Terpadu',
      dateLabel: row.taken_at_label || '2026',
      imageUrl: row.image_url,
      imageAlt: row.image_alt,
    };
  });

  return { items: mapped, source: 'supabase' };
}
