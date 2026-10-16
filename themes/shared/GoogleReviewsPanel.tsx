"use client";

import { ExternalLink } from "lucide-react";

import { googleMapsEmbedUrl, googleMapsSearchUrl, googlePlaceQuery } from "@/lib/google-reviews-url";

type GoogleReviewsPanelProps = {
  businessName: string;
  address?: string | null;
  googleReviewsUrl?: string | null;
  className?: string;
};

export function GoogleReviewsPanel({
  businessName,
  address,
  googleReviewsUrl,
  className,
}: GoogleReviewsPanelProps) {
  const externalUrl = googleReviewsUrl?.trim() || null;
  const query = googlePlaceQuery(businessName, address);
  const mapsUrl = externalUrl ?? googleMapsSearchUrl(businessName, address);
  const embedUrl = externalUrl ?? googleMapsEmbedUrl(businessName, address);

  if (!externalUrl && !query) {
    return null;
  }

  return (
    <div className={className ?? "space-y-4 px-4 py-4"}>
      <h2 className="font-display text-2xl font-semibold text-gradient-gold">Google Yorumlar</h2>
      <p className="text-sm lx-muted">
        Google Haritalar üzerindeki yorumları ve puanı buradan açabilirsiniz.
      </p>
      {!externalUrl && query ? (
        <div className="overflow-hidden rounded-2xl border border-[var(--lx-border)]">
          <iframe
            title={`${businessName} Google Haritalar`}
            src={embedUrl}
            className="h-72 w-full"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />
        </div>
      ) : null}
      <a
        href={mapsUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex items-center gap-2 rounded-xl bg-gradient-gold px-4 py-2.5 text-sm font-semibold text-[var(--lx-primary-fg)]"
      >
        Google&apos;da aç
        <ExternalLink className="h-4 w-4" />
      </a>
    </div>
  );
}
