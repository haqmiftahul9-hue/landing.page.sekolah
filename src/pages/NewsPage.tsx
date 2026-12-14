import { useId, useMemo, useState, type MouseEvent } from 'react';
import { ArrowRight, ArrowUpRight, Search, X } from 'lucide-react';
import { NEWS_CATEGORIES, type NewsArticle, type NewsCategory } from '../data/contentData';
import { CampusVisitBanner } from '../components/CampusVisitBanner';

interface NewsPageProps {
  articles: NewsArticle[];
  onNavigate: (to: string) => void;
  onOpenVisitModal: () => void;
}

export function NewsPage({
  articles,
  onNavigate,
  onOpenVisitModal,
}: NewsPageProps) {
  const [selectedCategory, setSelectedCategory] = useState<NewsCategory>('Semua');
  const [searchQuery, setSearchQuery] = useState('');
  const searchInputId = useId();

  const normalizedQuery = searchQuery.trim().toLowerCase();
  const isFiltered = selectedCategory !== 'Semua' || normalizedQuery.length > 0;

  const filteredArticles = useMemo(() => {
    return articles.filter((item) => {
      const matchesCat = selectedCategory === 'Semua' || item.category === selectedCategory;
      if (!matchesCat) return false;
      if (!normalizedQuery) return true;
      return (
        item.title.toLowerCase().includes(normalizedQuery) ||
        item.excerpt.toLowerCase().includes(normalizedQuery) ||
        item.category.toLowerCase().includes(normalizedQuery) ||
        item.authorName.toLowerCase().includes(normalizedQuery)
      );
    });
  }, [articles, selectedCategory, normalizedQuery]);

  const leadArticle = !isFiltered
    ? filteredArticles.find((a) => a.featured) ?? filteredArticles[0]
    : undefined;

  const secondaryStories = useMemo(() => {
    if (!leadArticle) return [];
    return filteredArticles.filter((a) => a.id !== leadArticle.id).slice(0, 2);
  }, [filteredArticles, leadArticle]);

  const ledgerArticles = useMemo(() => {
    if (!leadArticle) return filteredArticles;
    const shownIds = new Set([leadArticle.id, ...secondaryStories.map((s) => s.id)]);
    return filteredArticles.filter((a) => !shownIds.has(a.id));
  }, [filteredArticles, leadArticle, secondaryStories]);

  const handleArticleClick = (e: MouseEvent<HTMLAnchorElement>, slug: string) => {
    if (!e.metaKey && !e.ctrlKey && !e.shiftKey && !e.altKey) {
      e.preventDefault();
      onNavigate(`/berita/${encodeURIComponent(slug)}`);
    }
  };

  const resetFilters = () => {
    setSelectedCategory('Semua');
    setSearchQuery('');
  };

  return (
    <>
      <section className="px-gutter-lg lg:px-gutter-xl pt-6 pb-6 lg:pt-8 lg:pb-8 max-w-7xl mx-auto">
        <div className="flex flex-col gap-5 border-b border-on-surface/10 pb-6 lg:pb-7">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <h1
              tabIndex={-1}
              className="font-headline text-display-lg-mobile lg:text-display-lg text-on-surface text-balance max-w-3xl outline-none"
            >
              Warta &amp; Catatan{' '}
              <em className="font-display italic font-normal text-primary text-display-xl-mobile lg:text-display-xl">
                Keilmuan
              </em>{' '}
              Kampus.
            </h1>
            <p className="font-body text-body-md text-on-surface-muted max-w-md text-pretty">
              Dokumentasi kegiatan belajar, gagasan pendidikan berakar adab, riset siswa, serta
              kabar terbaru penerimaan peserta didik Yayasan Aksara Hikmah Indonesia.
            </p>
          </div>

          {/* Filter & Search Bar */}
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 pt-2">
            <div
              role="group"
              aria-label="Filter kategori berita"
              className="inline-flex flex-nowrap overflow-x-auto max-w-full items-center gap-1.5 p-1.5 rounded-full bg-surface-stone border border-on-surface/10"
            >
              {NEWS_CATEGORIES.map((category) => {
                const active = selectedCategory === category;
                return (
                  <button
                    key={category}
                    type="button"
                    aria-pressed={active}
                    onClick={() => setSelectedCategory(category)}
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

            <search className="w-full lg:w-80">
              <form
                onSubmit={(e) => e.preventDefault()}
                className="relative flex items-center"
              >
                <label htmlFor={searchInputId} className="sr-only">
                  Cari artikel berita
                </label>
                <Search
                  className="w-4 h-4 text-on-surface-muted absolute left-4 pointer-events-none"
                  aria-hidden="true"
                />
                <input
                  id={searchInputId}
                  type="search"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Cari judul, topik, atau penulis…"
                  autoCorrect="off"
                  spellCheck={false}
                  className="w-full rounded-full border border-outline bg-surface-card pl-10 pr-10 py-2.5 min-h-[44px] font-body text-body-sm text-on-surface placeholder:text-on-surface-muted/75 focus:border-primary focus:ring-primary"
                />
                {searchQuery && (
                  <button
                    type="button"
                    onClick={() => setSearchQuery('')}
                    aria-label="Bersihkan kata kunci pencarian"
                    className="absolute right-2 inline-flex items-center justify-center w-8 h-8 rounded-full text-on-surface-muted hover:text-on-surface hover:bg-surface-stone transition-colors duration-state-change"
                  >
                    <X className="w-4 h-4" aria-hidden="true" />
                  </button>
                )}
              </form>
            </search>
          </div>
        </div>
      </section>

      <section className="px-gutter-lg lg:px-gutter-xl pb-section-md max-w-7xl mx-auto">
        <div className="sr-only" aria-live="polite">
          Menampilkan {filteredArticles.length} artikel warta kampus.
        </div>

        {filteredArticles.length === 0 ? (
          <div className="bg-surface-stone border border-on-surface/10 rounded-2xl p-8 lg:p-14 flex flex-col items-start gap-4">
            <h2 className="font-headline text-headline-md text-on-surface">
              Belum ada warta yang sesuai dengan pencarian Anda.
            </h2>
            <p className="font-body text-body-md text-on-surface-muted max-w-prose">
              Coba gunakan kata kunci yang lebih singkat atau kembalikan ke seluruh kategori untuk
              membaca arsip catatan kampus kami.
            </p>
            <button
              type="button"
              onClick={resetFilters}
              className="inline-flex items-center justify-center gap-2 rounded-full bg-primary text-on-primary px-6 py-3 font-label text-label-lg hover:bg-primary-hover transition-colors duration-state-change min-h-[44px]"
            >
              <span>Reset Pencarian &amp; Filter</span>
            </button>
          </div>
        ) : (
          <div className="flex flex-col gap-14">
            {/* 1. Lead Dispatch (Asymmetric 7:5 Split when unfiltered) */}
            {leadArticle && (
              <article>
                <a
                  id="news-lead-link"
                  href={`/berita/${leadArticle.slug}`}
                  onClick={(e) => handleArticleClick(e, leadArticle.slug)}
                  className="group card-hover-lift bg-surface-card border border-on-surface/10 rounded-2xl p-5 lg:p-6 grid grid-cols-1 lg:grid-cols-12 gap-gutter-lg items-center"
                >
                  <div className="lg:col-span-7 overflow-hidden rounded-xl aspect-[16/10] bg-surface-stone border border-on-surface/10">
                    <img
                      src={leadArticle.coverImageUrl}
                      alt={leadArticle.coverImageAlt}
                      fetchPriority="high"
                      decoding="sync"
                      className="w-full h-full object-cover card-hover-photo"
                    />
                  </div>
                  <div className="lg:col-span-5 flex flex-col gap-4">
                    <div className="flex flex-wrap items-center gap-2.5">
                      <span className="inline-flex items-center rounded-full bg-accent-container text-on-accent-container px-3.5 py-1 font-label text-label-md">
                        {leadArticle.category}
                      </span>
                      <time
                        dateTime={leadArticle.publishedAt}
                        className="font-label text-label-md text-on-surface-muted tabular-nums"
                      >
                        {leadArticle.publishedLabel}
                      </time>
                    </div>

                    <h2 className="font-headline text-headline-lg-mobile lg:text-headline-md text-on-surface text-balance group-hover:text-primary transition-colors duration-state-change">
                      {leadArticle.title}
                    </h2>

                    <p className="font-body text-body-md text-on-surface-muted text-pretty">
                      {leadArticle.excerpt}
                    </p>

                    <div className="pt-2 border-t border-on-surface/10 flex items-center justify-between gap-4">
                      <div className="flex flex-col">
                        <span className="font-title text-body-sm font-semibold text-on-surface">
                          {leadArticle.authorName}
                        </span>
                        <span className="font-body text-body-sm text-on-surface-muted tabular-nums">
                          {leadArticle.readTimeMinutes} menit baca
                        </span>
                      </div>
                      <span className="inline-flex items-center gap-2 font-label text-label-lg text-primary">
                        <span>Baca Artikel</span>
                        <ArrowUpRight className="w-4 h-4 card-hover-arrow" aria-hidden="true" />
                      </span>
                    </div>
                  </div>
                </a>
              </article>
            )}

            {/* 2. Two Visual Editorial Highlights */}
            {secondaryStories.length > 0 && (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-gutter-lg">
                {secondaryStories.map((article) => (
                  <article key={article.id}>
                    <a
                      href={`/berita/${article.slug}`}
                      onClick={(e) => handleArticleClick(e, article.slug)}
                      className="group card-hover-lift h-full bg-surface-stone border border-on-surface/10 rounded-2xl p-6 flex flex-col justify-between gap-6"
                    >
                      <div className="flex flex-col gap-4">
                        <div className="overflow-hidden rounded-xl aspect-[16/10] bg-surface-card border border-on-surface/10">
                          <img
                            src={article.coverImageUrl}
                            alt={article.coverImageAlt}
                            decoding="sync"
                            className="w-full h-full object-cover card-hover-photo"
                          />
                        </div>
                        <div className="flex flex-wrap items-center gap-2.5">
                          <span className="inline-flex items-center rounded-full bg-surface-sage text-on-surface-sage px-3.5 py-1 font-label text-label-md">
                            {article.category}
                          </span>
                          <time
                            dateTime={article.publishedAt}
                            className="font-label text-label-md text-on-surface-muted tabular-nums"
                          >
                            {article.publishedLabel}
                          </time>
                        </div>
                        <h2 className="font-headline text-headline-sm text-on-surface text-balance group-hover:text-primary transition-colors duration-state-change">
                          {article.title}
                        </h2>
                        <p className="font-body text-body-md text-on-surface-muted text-pretty">
                          {article.excerpt}
                        </p>
                      </div>

                      <div className="pt-3 border-t border-on-surface/10 flex items-center justify-between gap-4">
                        <span className="font-body text-body-sm text-on-surface-muted tabular-nums">
                          {article.readTimeMinutes} menit baca · {article.authorName}
                        </span>
                        <span className="inline-flex items-center justify-center w-9 h-9 rounded-full bg-surface-card text-on-surface shrink-0">
                          <ArrowUpRight className="w-4 h-4 card-hover-arrow" aria-hidden="true" />
                        </span>
                      </div>
                    </a>
                  </article>
                ))}
              </div>
            )}

            {/* 3. Editorial Archive Ledger */}
            {ledgerArticles.length > 0 && (
              <div className="flex flex-col gap-4">
                <div className="flex items-center justify-between border-b border-on-surface/15 pb-3">
                  <h2 className="font-headline text-headline-sm text-on-surface">
                    {isFiltered ? 'Hasil Pencarian & Kategori' : 'Arsip Catatan & Liputan'}
                  </h2>
                  <span className="font-label text-label-md text-on-surface-muted tabular-nums">
                    {ledgerArticles.length} tulisan
                  </span>
                </div>

                <div className="divide-y divide-on-surface/10">
                  {ledgerArticles.map((article) => (
                    <article key={article.id}>
                      <a
                        href={`/berita/${article.slug}`}
                        onClick={(e) => handleArticleClick(e, article.slug)}
                        className="group py-6 grid grid-cols-1 md:grid-cols-12 gap-5 items-center rounded-xl transition-colors duration-state-change hover:bg-surface-stone/60 px-2 -mx-2"
                      >
                        <div className="md:col-span-3 flex flex-col gap-1.5">
                          <span className="inline-flex w-fit items-center rounded-full bg-surface-sage text-on-surface-sage px-3 py-0.5 font-label text-label-sm">
                            {article.category}
                          </span>
                          <time
                            dateTime={article.publishedAt}
                            className="font-body text-body-sm text-on-surface-muted tabular-nums"
                          >
                            {article.publishedLabel}
                          </time>
                          <span className="font-body text-body-sm text-on-surface-muted tabular-nums">
                            {article.readTimeMinutes} menit baca
                          </span>
                        </div>

                        <div className="md:col-span-6 flex flex-col gap-2 min-w-0">
                          <h3 className="font-headline text-title-lg text-on-surface text-balance group-hover:text-primary transition-colors duration-state-change">
                            {article.title}
                          </h3>
                          <p className="font-body text-body-sm text-on-surface-muted text-pretty">
                            {article.excerpt}
                          </p>
                        </div>

                        <div className="md:col-span-3 flex items-center justify-between md:justify-end gap-4">
                          <div className="w-28 sm:w-32 aspect-[4/3] overflow-hidden rounded-lg border border-on-surface/10 bg-surface-stone shrink-0">
                            <img
                              src={article.coverImageUrl}
                              alt={article.coverImageAlt}
                              decoding="sync"
                              className="w-full h-full object-cover card-hover-photo"
                            />
                          </div>
                          <span className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-surface-card border border-on-surface/10 text-on-surface group-hover:bg-primary group-hover:text-on-primary transition-colors duration-state-change shrink-0">
                            <ArrowRight className="w-4 h-4" aria-hidden="true" />
                          </span>
                        </div>
                      </a>
                    </article>
                  ))}
                </div>
              </div>
            )}
          </div>
        )}
      </section>

      <CampusVisitBanner onOpenVisitModal={onOpenVisitModal} fadeOnScroll={false} />
    </>
  );
}
