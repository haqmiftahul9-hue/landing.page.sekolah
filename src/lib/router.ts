import { useCallback, useEffect, useState } from 'react';
import { flushSync } from 'react-dom';

export type AppRoute =
  | { page: 'home' }
  | { page: 'news' }
  | { page: 'news-detail'; slug: string }
  | { page: 'gallery' };

export function parseRoute(pathname: string): AppRoute {
  const clean = pathname.replace(/\/+$/, '') || '/';

  if (clean === '/berita') {
    return { page: 'news' };
  }
  if (clean.startsWith('/berita/')) {
    const slug = decodeURIComponent(clean.slice('/berita/'.length));
    if (slug) return { page: 'news-detail', slug };
    return { page: 'news' };
  }
  if (clean === '/galeri') {
    return { page: 'gallery' };
  }
  return { page: 'home' };
}

function getPageTitle(route: AppRoute): string {
  switch (route.page) {
    case 'news':
      return 'Warta & Catatan Keilmuan — Yayasan Aksara Hikmah Indonesia';
    case 'news-detail':
      return 'Baca Artikel — Yayasan Aksara Hikmah Indonesia';
    case 'gallery':
      return 'Galeri Kampus — Yayasan Aksara Hikmah Indonesia';
    case 'home':
    default:
      return 'Yayasan Aksara Hikmah Indonesia — Pendidikan Modern Berakar pada Adab & Hikmah';
  }
}

function scrollToTargetOrTop(hash: string) {
  if (hash) {
    const id = hash.replace(/^#/, '');
    const target = document.getElementById(id);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      return;
    }
  }
  window.scrollTo({ top: 0, behavior: 'auto' });
}

function focusNewView() {
  const heading = document.querySelector<HTMLElement>('main h1');
  if (heading) {
    if (!heading.hasAttribute('tabindex')) {
      heading.setAttribute('tabindex', '-1');
    }
    heading.focus({ preventScroll: true });
    return;
  }
  document.getElementById('main-content')?.focus({ preventScroll: true });
}

export function useSpaRouter() {
  const [route, setRoute] = useState<AppRoute>(() => parseRoute(window.location.pathname));

  useEffect(() => {
    document.title = getPageTitle(route);
  }, [route]);

  useEffect(() => {
    const handlePopState = () => {
      const next = parseRoute(window.location.pathname);
      setRoute(next);
      requestAnimationFrame(() => {
        scrollToTargetOrTop(window.location.hash);
      });
    };

    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  const navigate = useCallback((to: string) => {
    const url = new URL(to, window.location.origin);
    const nextRoute = parseRoute(url.pathname);
    const currentClean = window.location.pathname.replace(/\/+$/, '') || '/';
    const targetClean = url.pathname.replace(/\/+$/, '') || '/';

    // Same-page hash navigation
    if (currentClean === targetClean && url.hash) {
      window.history.pushState(null, '', `${targetClean}${url.hash}`);
      scrollToTargetOrTop(url.hash);
      return;
    }

    const applyUpdate = () => {
      window.history.pushState(null, '', `${targetClean}${url.hash}`);
      flushSync(() => {
        setRoute(nextRoute);
      });
    };

    const docWithTransition = document as Document & {
      startViewTransition?: (cb: () => void) => { finished: Promise<void> };
    };

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (typeof docWithTransition.startViewTransition === 'function' && !reducedMotion) {
      const transition = docWithTransition.startViewTransition(applyUpdate);
      requestAnimationFrame(() => {
        scrollToTargetOrTop(url.hash);
      });
      transition.finished.finally(() => {
        if (!url.hash) focusNewView();
      });
    } else {
      applyUpdate();
      requestAnimationFrame(() => {
        scrollToTargetOrTop(url.hash);
        if (!url.hash) focusNewView();
      });
    }
  }, []);

  return { route, navigate };
}
