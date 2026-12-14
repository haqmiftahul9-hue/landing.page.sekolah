import type { MouseEvent } from 'react';
import { ArrowLeft, ArrowUpRight, Clock } from 'lucide-react';
import { CampusVisitBanner } from '../components/CampusVisitBanner';
import type { NewsArticle } from '../data/contentData';

interface NewsDetailPageProps {
  slug: string;
  articles: NewsArticle[];
  onNavigate: (to: string) => void;
  onOpenVisitModal: () => void;
}

export function NewsDetailPage({
  slug,
  articles,
  onNavigate,
  onOpenVisitModal,
}: NewsDetailPageProps) {
  const article = articles.find((item) => item.slug === slug);

  const handleLinkClick = (e: MouseEvent<HTMLAnchorElement>, to: string) => {
    if (!e.metaKey && !e.ctrlKey && !e.shiftKey && !e.altKey) {
      e.preventDefault();
      onNavigate(to);
    }
  };

  if (!article) {
    return (
      <section className="px-gutter-lg lg:px-gutter-xl py-section-md max-w-3xl mx-auto">
        <div className="bg-surface-stone border border-on-surface/10 rounded-2xl p-8 lg:p-12 flex flex-col items-start gap-5">
          <h1 tabIndex={-1} className="font-headline text-headline-lg text-on-surface outline-none">
            Artikel tidak ditemukan.
          </h1>
          <p className="font-body text-body-md text-on-surface-muted">
            Tautan warta yang Anda buka mungkin telah diperbarui atau dipindahkan. Silakan kembali
            ke indeks warta untuk memilih tulisan lainnya.
          </p>
          <a
            href="/berita"
            onClick={(e) => handleLinkClick(e, '/berita')}
            className="inline-flex items-center gap-2 rounded-full bg-primary text-on-primary px-6 py-3 font-label text-label-lg hover:bg-primary-hover transition-colors duration-state-change min-h-[44px]"
          >
            <ArrowLeft className="w-4 h-4" aria-hidden="true" />
            <span>Kembali ke Warta Kampus</span>
          </a>
        </div>
      </section>
    );
  }

  const relatedArticles = articles.filter((item) => item.id !== article.id).slice(0, 2);

  return (
    <>
      <article className="px-gutter-lg lg:px-gutter-xl pt-8 pb-section-md lg:pt-12 max-w-5xl mx-auto">
        <div className="flex flex-col gap-6">
          <div>
            <a
              id="back-to-news-link"
              href="/berita"
              onClick={(e) => handleLinkClick(e, '/berita')}
              className="inline-flex items-center gap-2 rounded-full bg-surface-stone border border-on-surface/10 px-4 py-2 font-label text-label-md text-on-surface hover:bg-surface-sage transition-colors duration-state-change min-h-[44px]"
            >
              <ArrowLeft className="w-4 h-4" aria-hidden="true" />
              <span>Kembali ke Warta Kampus</span>
            </a>
          </div>

          <header className="flex flex-col gap-5">
            <div className="flex flex-wrap items-center gap-3">
              <span className="inline-flex items-center rounded-full bg-accent-container text-on-accent-container px-4 py-1 font-label text-label-md">
                {article.category}
              </span>
              <time
                dateTime={article.publishedAt}
                className="font-label text-label-md text-on-surface-muted tabular-nums"
              >
                {article.publishedLabel}
              </time>
              <span className="inline-flex items-center gap-1.5 font-label text-label-md text-on-surface-muted tabular-nums">
                <Clock className="w-3.5 h-3.5" aria-hidden="true" />
                <span>{article.readTimeMinutes} menit baca</span>
              </span>
            </div>

            <h1
              tabIndex={-1}
              className="font-headline text-display-lg-mobile lg:text-display-lg text-on-surface text-balance outline-none"
            >
              {article.title}
            </h1>

            <p className="font-body text-body-lg text-on-surface-muted max-w-[68ch] text-pretty">
              {article.excerpt}
            </p>

            <div className="flex items-center gap-3 pt-2 border-t border-on-surface/10">
              <div className="flex flex-col">
                <span className="font-title text-title-md text-on-surface">
                  {article.authorName}
                </span>
                <span className="font-body text-body-sm text-on-surface-muted">
                  {article.authorRole}
                </span>
              </div>
            </div>
          </header>

          <div className="overflow-hidden rounded-2xl border border-on-surface/10 bg-surface-stone aspect-[16/9]">
            <img
              src={article.coverImageUrl}
              alt={article.coverImageAlt}
              fetchPriority="high"
              decoding="sync"
              className="w-full h-full object-cover"
            />
          </div>

          {/* Reading body tuned to 65-68ch measure */}
          <div className="mx-auto w-full max-w-[68ch] pt-4 flex flex-col gap-6">
            {article.content.map((paragraph, idx) => (
              <div key={idx} className="flex flex-col gap-6">
                <p className="font-body text-body-lg text-on-surface leading-[1.78] text-pretty">
                  {paragraph}
                </p>

                {article.pullQuote && idx === 1 && (
                  <blockquote className="my-2 bg-surface-stone border border-on-surface/10 rounded-2xl p-6 lg:p-8 font-quote italic text-headline-md lg:text-quote-serif text-primary text-pretty">
                    &ldquo;{article.pullQuote}&rdquo;
                  </blockquote>
                )}
              </div>
            ))}
          </div>
        </div>
      </article>

      {relatedArticles.length > 0 && (
        <section className="border-t border-on-surface/10 bg-surface-stone px-gutter-lg lg:px-gutter-xl py-section-sm">
          <div className="max-w-5xl mx-auto flex flex-col gap-6">
            <div className="flex items-center justify-between gap-4">
              <h2 className="font-headline text-headline-md text-on-surface">Bacaan Lainnya</h2>
              <a
                href="/berita"
                onClick={(e) => handleLinkClick(e, '/berita')}
                className="font-label text-label-lg text-primary hover:underline"
              >
                Lihat Semua Warta
              </a>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-gutter-lg">
              {relatedArticles.map((related) => (
                <a
                  key={related.id}
                  href={`/berita/${related.slug}`}
                  onClick={(e) => handleLinkClick(e, `/berita/${related.slug}`)}
                  className="group card-hover-lift bg-surface-card border border-on-surface/10 rounded-2xl p-6 flex flex-col justify-between gap-4"
                >
                  <div className="flex flex-col gap-2.5">
                    <div className="flex items-center gap-2.5">
                      <span className="inline-flex items-center rounded-full bg-surface-sage text-on-surface-sage px-3 py-0.5 font-label text-label-sm">
                        {related.category}
                      </span>
                      <time
                        dateTime={related.publishedAt}
                        className="font-body text-body-sm text-on-surface-muted tabular-nums"
                      >
                        {related.publishedLabel}
                      </time>
                    </div>
                    <h3 className="font-headline text-title-lg text-on-surface group-hover:text-primary transition-colors duration-state-change text-balance">
                      {related.title}
                    </h3>
                    <p className="font-body text-body-sm text-on-surface-muted text-pretty">
                      {related.excerpt}
                    </p>
                  </div>
                  <span className="inline-flex items-center gap-2 font-label text-label-md text-primary">
                    <span>Baca Artikel</span>
                    <ArrowUpRight className="w-4 h-4 card-hover-arrow" aria-hidden="true" />
                  </span>
                </a>
              ))}
            </div>
          </div>
        </section>
      )}

      <div className="pt-section-sm">
        <CampusVisitBanner onOpenVisitModal={onOpenVisitModal} fadeOnScroll={false} />
      </div>
    </>
  );
}
