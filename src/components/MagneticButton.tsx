import { useRef, useState, type AnchorHTMLAttributes, type ButtonHTMLAttributes, type MouseEvent, type ReactNode } from 'react';

interface BaseProps {
  children: ReactNode;
  className?: string;
}

type AnchorProps = BaseProps &
  AnchorHTMLAttributes<HTMLAnchorElement> & {
    href: string;
  };

type ButtonProps = BaseProps &
  ButtonHTMLAttributes<HTMLButtonElement> & {
    href?: undefined;
  };

export type MagneticButtonProps = AnchorProps | ButtonProps;

/**
 * Interactive primary CTA with subtle pointer-fine magnetic pull,
 * disabled automatically on coarse touch pointers and reduced-motion preferences.
 */
export function MagneticButton({ children, className = '', ...props }: MagneticButtonProps) {
  const [offset, setOffset] = useState({ x: 0, y: 0 });
  const anchorRef = useRef<HTMLAnchorElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);

  const updateOffset = (clientX: number, clientY: number, el: HTMLElement | null) => {
    if (!el) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    if (!window.matchMedia('(hover: hover) and (pointer: fine)').matches) return;

    const rect = el.getBoundingClientRect();
    const relX = clientX - rect.left - rect.width / 2;
    const relY = clientY - rect.top - rect.height / 2;
    setOffset({ x: relX * 0.16, y: relY * 0.16 });
  };

  const resetOffset = () => setOffset({ x: 0, y: 0 });

  const style = {
    transform: `translate3d(${offset.x}px, ${offset.y}px, 0)`,
    transition:
      offset.x === 0 && offset.y === 0
        ? 'transform 0.45s cubic-bezier(0.22, 1, 0.36, 1), background-color 200ms cubic-bezier(0.22, 1, 0.36, 1)'
        : 'transform 0.12s ease-out, background-color 200ms cubic-bezier(0.22, 1, 0.36, 1)',
  };

  if ('href' in props && props.href !== undefined) {
    const { href, onMouseMove, onMouseLeave, ...rest } = props;
    return (
      <a
        ref={anchorRef}
        href={href}
        onMouseMove={(e: MouseEvent<HTMLAnchorElement>) => {
          updateOffset(e.clientX, e.clientY, anchorRef.current);
          onMouseMove?.(e);
        }}
        onMouseLeave={(e: MouseEvent<HTMLAnchorElement>) => {
          resetOffset();
          onMouseLeave?.(e);
        }}
        style={style}
        className={className}
        {...rest}
      >
        {children}
      </a>
    );
  }

  const { type = 'button', onMouseMove, onMouseLeave, ...rest } = props as ButtonProps;
  return (
    <button
      ref={buttonRef}
      type={type}
      onMouseMove={(e: MouseEvent<HTMLButtonElement>) => {
        updateOffset(e.clientX, e.clientY, buttonRef.current);
        onMouseMove?.(e);
      }}
      onMouseLeave={(e: MouseEvent<HTMLButtonElement>) => {
        resetOffset();
        onMouseLeave?.(e);
      }}
      style={style}
      className={className}
      {...rest}
    >
      {children}
    </button>
  );
}
