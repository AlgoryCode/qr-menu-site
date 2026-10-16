"use client";

import { ExternalLink, MapPin } from "lucide-react";

import { cn } from "@/lib/utils";

type GoogleReviewsExternalLinkProps = {
  url: string;
  className?: string;
  variant?: "primary" | "outline" | "kahve";
  label?: string;
};

export function GoogleReviewsExternalLink({
  url,
  className,
  variant = "outline",
  label = "Google'da yorum yap",
}: GoogleReviewsExternalLinkProps) {
  const href = url.trim();
  if (!href) return null;

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className={cn(
        "inline-flex w-full items-center justify-center gap-2 rounded-xl px-4 py-3 text-sm font-semibold transition active:scale-[0.99]",
        variant === "primary" &&
          "bg-gradient-gold text-[var(--lx-primary-fg)] shadow-sm hover:opacity-90",
        variant === "outline" &&
          "border border-[var(--lx-border)] bg-[color-mix(in_oklch,var(--lx-card)_80%,transparent)] text-[var(--lx-fg)] hover:border-[color-mix(in_oklch,var(--lx-gold)_45%,transparent)]",
        variant === "kahve" &&
          "border-2 border-[var(--ks-secondary)] bg-white text-[var(--ks-secondary)] hover:bg-[color-mix(in_srgb,var(--ks-secondary)_8%,white)]",
        className,
      )}
    >
      <MapPin className="h-4 w-4 shrink-0" strokeWidth={2} />
      {label}
      <ExternalLink className="h-3.5 w-3.5 shrink-0 opacity-80" strokeWidth={2} />
    </a>
  );
}
