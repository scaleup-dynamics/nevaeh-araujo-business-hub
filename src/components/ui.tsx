import { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { Check, ImageOff, X } from 'lucide-react';
import { cn } from '@/lib/utils';

export function GlassCard({
  children,
  className,
  id,
}: {
  children: React.ReactNode;
  className?: string;
  id?: string;
}) {
  return (
    <div
      id={id}
      className={cn(
        'ds-card-radius bg-white/85 backdrop-blur-md border border-linen shadow-[0_8px_30px_rgba(30,24,21,0.06)]',
        className
      )}
    >
      {children}
    </div>
  );
}

export function EditorialImage({
  src,
  alt,
  className,
  loading = 'eager',
  fallbackLabel,
}: {
  src: string;
  alt: string;
  className?: string;
  loading?: 'eager' | 'lazy';
  fallbackLabel?: string;
}) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={cn(
          'flex flex-col items-center justify-center bg-gradient-to-br from-blush via-champagne to-linen text-taupe',
          className
        )}
      >
        <ImageOff className="h-6 w-6 opacity-60" />
        {fallbackLabel && (
          <span className="mt-1.5 text-[11px] font-semibold tracking-wide opacity-80">
            {fallbackLabel}
          </span>
        )}
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      loading={loading}
      decoding="async"
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className={className}
    />
  );
}

export function Pill({
  selected,
  onClick,
  children,
  tone = 'default',
  className,
  ariaLabel,
}: {
  selected: boolean;
  onClick: () => void;
  children: React.ReactNode;
  tone?: 'default' | 'crimson';
  className?: string;
  ariaLabel?: string;
}) {
  return (
    <button
      type="button"
      aria-pressed={selected}
      aria-label={ariaLabel}
      onClick={onClick}
      className={cn(
        'inline-flex min-h-[40px] items-center gap-1.5 rounded-full px-4 py-2 text-xs font-semibold whitespace-nowrap transition-all duration-150 active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-1',
        selected
          ? tone === 'crimson'
            ? 'bg-crimson text-white shadow-md shadow-crimson/25 focus-visible:ring-crimson'
            : 'bg-ink text-white shadow-md shadow-ink/20 focus-visible:ring-ink'
          : 'bg-white/80 text-taupe border border-linen hover:border-terracotta/50 hover:text-ink focus-visible:ring-terracotta',
        className
      )}
    >
      {children}
      {selected && <Check className="h-3.5 w-3.5 shrink-0" strokeWidth={3} />}
    </button>
  );
}

export function SectionHeading({
  eyebrow,
  title,
  handle,
}: {
  eyebrow: string;
  title: string;
  handle?: string;
}) {
  return (
    <div className="mb-4 px-0.5 md:mb-5 lg:mb-6">
      <p className="text-[11px] font-semibold tracking-wide text-terracotta md:text-xs">
        {eyebrow}
      </p>
      <div className="mt-0.5 flex flex-wrap items-baseline justify-between gap-2 md:mt-1 md:gap-3">
        <h2 className="ds-h2 font-semibold text-ink text-balance">
          {title}
        </h2>
        {handle && (
          <span className="shrink-0 text-xs font-medium text-taupe whitespace-nowrap lg:text-sm">
            {handle}
          </span>
        )}
      </div>
    </div>
  );
}

export function Drawer({
  open,
  onClose,
  title,
  children,
  tone = 'default',
  wide = false,
}: {
  open: boolean;
  onClose: () => void;
  title: string;
  children: React.ReactNode;
  tone?: 'default' | 'crimson';
  wide?: boolean;
}) {
  const [visible, setVisible] = useState(open);
  const closeTimer = useRef<number | null>(null);

  useEffect(() => {
    if (open) {
      if (closeTimer.current) window.clearTimeout(closeTimer.current);
      setVisible(true);
      document.body.style.overflow = 'hidden';
    } else if (visible) {
      closeTimer.current = window.setTimeout(() => {
        setVisible(false);
        document.body.style.overflow = '';
      }, 280);
    }
    return () => {
      if (closeTimer.current) window.clearTimeout(closeTimer.current);
      document.body.style.overflow = '';
    };
  }, [open, visible]);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, onClose]);

  if (!visible) return null;

  const accentText = tone === 'crimson' ? 'text-crimson' : 'text-ink';

  return createPortal(
    <div className="fixed inset-0 z-[70]">
      <div
        className={cn(
          'absolute inset-0 bg-ink/45 backdrop-blur-sm transition-opacity duration-250',
          open ? 'opacity-100' : 'opacity-0'
        )}
        onClick={onClose}
        aria-hidden="true"
      />
      <div
        role="dialog"
        aria-modal="true"
        aria-label={title}
        className={cn(
          'absolute inset-x-0 bottom-0 w-full max-h-[92vh] overflow-y-auto no-scrollbar rounded-t-[28px] border-t border-white/70 bg-champagne shadow-2xl transition-all duration-300 ease-[cubic-bezier(0.32,0.72,0,1)]',
          'md:inset-x-auto md:bottom-auto md:left-1/2 md:top-1/2 md:w-[calc(100%-3rem)] md:max-h-[90vh] md:-translate-x-1/2 md:-translate-y-1/2 md:rounded-3xl md:border md:border-linen',
          wide ? 'md:max-w-[820px]' : 'md:max-w-[540px]',
          open
            ? 'translate-y-0 md:-translate-y-1/2 md:scale-100 md:opacity-100'
            : 'translate-y-full md:-translate-y-[46%] md:scale-[0.97] md:opacity-0'
        )}
      >
        <div className="sticky top-0 z-10 border-b border-linen bg-champagne/95 px-4 pb-3 pt-3 backdrop-blur-md md:px-6 md:py-4 lg:px-8 lg:py-5">
          <div className="mx-auto mb-2.5 h-1 w-10 rounded-full bg-linen md:hidden" />
          <div className="flex items-center justify-between gap-3">
            <h3 className={cn('ds-h3 font-semibold', accentText)}>
              {title}
            </h3>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close drawer"
              className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-linen bg-white/85 text-taupe transition-colors hover:border-terracotta/60 hover:text-ink active:scale-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-terracotta"
            >
              <X className="h-4 w-4" strokeWidth={2.5} />
            </button>
          </div>
        </div>
        <div className="ds-card-pad pb-8 md:pb-6 lg:pb-8">{children}</div>
      </div>
    </div>,
    document.body
  );
}

export function Field({
  label,
  children,
}: {
  label: string;
  children: React.ReactNode;
}) {
  return (
    <label className="block">
      <span className="mb-1.5 block text-xs font-semibold text-taupe">
        {label}
      </span>
      {children}
    </label>
  );
}

export const inputClass =
  'w-full min-h-[44px] rounded-xl border border-linen bg-white/90 px-4 py-2.5 text-sm font-medium text-ink placeholder:text-taupe/55 outline-none transition-all focus:border-terracotta focus:ring-2 focus:ring-terracotta/20';

export function ConfirmBanner({
  icon,
  title,
  message,
  actionLabel,
  onAction,
  secondaryLabel,
  onSecondary,
  tone = 'default',
}: {
  icon: React.ReactNode;
  title: string;
  message: string;
  actionLabel?: string;
  onAction?: () => void;
  secondaryLabel?: string;
  onSecondary?: () => void;
  tone?: 'default' | 'crimson';
}) {
  return (
    <div className="animate-section-in">
      <div
        className={cn(
          'flex flex-col items-center rounded-2xl px-5 py-6 text-center',
          tone === 'crimson' ? 'bg-crimson/5 border border-crimson/15' : 'bg-blush/55 border border-linen'
        )}
      >
        <div
          className={cn(
            'flex h-12 w-12 items-center justify-center rounded-full text-white shadow-md',
            tone === 'crimson' ? 'bg-crimson shadow-crimson/25' : 'bg-terracotta shadow-terracotta/25'
          )}
        >
          {icon}
        </div>
        <h4 className="mt-3.5 font-serif text-xl font-semibold text-ink">{title}</h4>
        <p className="mt-1.5 text-sm leading-relaxed text-taupe">{message}</p>
      </div>
      {(actionLabel || secondaryLabel) && (
        <div className="mt-4 space-y-2">
          {actionLabel && onAction && (
            <button
              type="button"
              onClick={onAction}
              className="w-full min-h-[46px] rounded-full bg-ink py-3 text-sm font-semibold text-white transition-all hover:opacity-90 active:scale-[0.98]"
            >
              {actionLabel}
            </button>
          )}
          {secondaryLabel && onSecondary && (
            <button
              type="button"
              onClick={onSecondary}
              className="w-full min-h-[46px] rounded-full border border-linen bg-white/85 py-3 text-sm font-semibold text-ink transition-all hover:border-terracotta/60 active:scale-[0.98]"
            >
              {secondaryLabel}
            </button>
          )}
        </div>
      )}
    </div>
  );
}
