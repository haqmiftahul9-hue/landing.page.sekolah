interface BrandLogoProps {
  inverted?: boolean;
}

export function BrandLogo({ inverted = false }: BrandLogoProps) {
  return (
    <a href="#beranda" className="inline-flex items-center gap-3 group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 rounded-full pr-2">
      <span
        className={`inline-flex items-center justify-center w-10 h-10 rounded-full border shrink-0 ${
          inverted
            ? 'bg-on-primary text-primary border-on-primary/20'
            : 'bg-primary text-on-primary border-primary'
        }`}
      >
        <svg
          className="w-5 h-5"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.6"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          {/* Mihrab arch & calligraphy nuqtah above an open kitab */}
          <path d="M8 8.2C8.6 5.5 10.2 3.8 12 2.8C13.8 3.8 15.4 5.5 16 8.2" />
          <circle cx="12" cy="6.8" r="1.05" fill="currentColor" stroke="none" />
          <path d="M4 9.6C6.8 8.9 9.6 9.4 12 11C14.4 9.4 17.2 8.9 20 9.6V19C17.2 18.3 14.4 18.8 12 20.5C9.6 18.8 6.8 18.3 4 19V9.6Z" />
          <path d="M12 11V20.5" />
        </svg>
      </span>
      <span className="flex flex-col">
        <span
          className={`font-headline text-title-md tracking-tight ${
            inverted ? 'text-on-primary' : 'text-on-surface'
          }`}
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
