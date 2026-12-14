import type { MouseEvent } from 'react';

interface BrandLogoProps {
  inverted?: boolean;
  size?: 'nav' | 'footer';
  onNavigate?: (to: string) => void;
}

export function BrandLogo({ inverted = false, size = 'nav', onNavigate }: BrandLogoProps) {
  const isFooter = size === 'footer';

  const handleClick = (e: MouseEvent<HTMLAnchorElement>) => {
    if (onNavigate && !e.metaKey && !e.ctrlKey && !e.shiftKey && !e.altKey) {
      e.preventDefault();
      onNavigate('/');
    }
  };

  return (
    <a
      href="/"
      onClick={handleClick}
      className="inline-flex items-center gap-3 group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 rounded-xl pr-2"
    >
      <img
        src="/images/logo-ypi-mark.png"
        alt=""
        aria-hidden="true"
        width={isFooter ? 56 : 44}
        height={isFooter ? 56 : 44}
        decoding="sync"
        className={`object-contain shrink-0 select-none ${
          isFooter ? 'w-14 h-14' : 'w-10 h-10 sm:w-11 sm:h-11'
        }`}
      />
      <span className="flex flex-col leading-tight">
        <span
          className={`font-headline tracking-tight ${
            isFooter ? 'text-headline-sm' : 'text-title-md'
          } ${inverted ? 'text-on-primary' : 'text-on-surface'}`}
        >
          Aksara Hikmah
        </span>
        <span
          className={`font-label text-label-sm uppercase tracking-widest ${
            inverted ? 'text-on-primary/70' : 'text-on-surface-muted'
          }`}
        >
          Yayasan Pendidikan Islam
        </span>
      </span>
    </a>
  );
}
