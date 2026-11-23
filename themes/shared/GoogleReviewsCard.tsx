"use client";

import { ChevronRight, Star } from "lucide-react";

import { cn } from "@/lib/utils";

type GoogleReviewsCardProps = {
  url: string | null | undefined;
  className?: string;
  title?: string;
  subtitle?: string;
};

function GoogleMark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden focusable={false}>
      <path fill="#4285F4" d="M23.5 12.3c0-.8-.1-1.6-.2-2.3H12v4.5h6.5a5.6 5.6 0 0 1-2.4 3.6v3h3.9c2.2-2.1 3.5-5.2 3.5-8.8Z" />
      <path fill="#34A853" d="M12 24c3.2 0 6-1.1 8-2.9l-3.9-3c-1.1.7-2.5 1.2-4.1 1.2-3.1 0-5.8-2.1-6.7-5H1.3v3.1A12 12 0 0 0 12 24Z" />
      <path fill="#FBBC05" d="M5.3 14.3a7.2 7.2 0 0 1 0-4.6V6.6h-4a12 12 0 0 0 0 10.8l4-3.1Z" />
      <path fill="#EA4335" d="M12 4.8c1.8 0 3.3.6 4.6 1.8l3.4-3.4A12 12 0 0 0 1.3 6.6l4 3.1c.9-2.9 3.6-4.9 6.7-4.9Z" />
    </svg>
  );
}

/**
 * A tappable "Google Yorumlar" card that opens the business's Google reviews. Colours come from
 * the shared --lx-* tokens, so it fits any theme; renders nothing without a link.
 */
export function GoogleReviewsCard({
  url,
  className,
  title = "Google Yorumlar",
  subtitle = "Deneyiminizi paylaşın",
}: GoogleReviewsCardProps) {
  const href = url?.trim();
  if (!href || !/^https?:\/\//i.test(href)) return null;

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className={cn(
        "group flex w-full items-center gap-3 rounded-2xl border p-3.5 text-left transition active:scale-[0.99]",
        "border-[var(--lx-border)] bg-[var(--lx-card)] text-[var(--lx-fg)] hover:border-[var(--lx-gold)]",
        className,
      )}
    >
      <span className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-white shadow-sm ring-1 ring-black/5">
        <GoogleMark className="size-6" />
      </span>
      <span className="min-w-0 flex-1">
        <span className="block text-sm font-semibold leading-tight">{title}</span>
        <span className="mt-0.5 flex items-center gap-1.5 text-xs text-[var(--lx-muted)]">
          <span className="flex shrink-0 text-[#FBBC05]" aria-hidden>
            {Array.from({ length: 5 }, (_, i) => (
              <Star key={i} className="size-3 fill-current" strokeWidth={0} />
            ))}
          </span>
          <span className="truncate">{subtitle}</span>
        </span>
      </span>
      <ChevronRight
        className="size-5 shrink-0 text-[var(--lx-muted)] transition group-hover:translate-x-0.5 group-hover:text-[var(--lx-gold)]"
        strokeWidth={2}
      />
    </a>
  );
}
