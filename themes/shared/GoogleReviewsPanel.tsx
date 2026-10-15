"use client";

import { ExternalLink } from "lucide-react";

import { googleMapsEmbedUrl, googleMapsSearchUrl, googlePlaceQuery } from "@/lib/google-reviews-url";

type GoogleReviewsPanelProps = {
  businessName: string;
  address?: string | null;
  className?: string;
};

export function GoogleReviewsPanel({
  businessName,
  address,
  className,
}: GoogleReviewsPanelProps) {
  const query = googlePlaceQuery(businessName, address);
  const mapsUrl = googleMapsSearchUrl(businessName, address);
  const embedUrl = googleMapsEmbedUrl(businessName, address);

  return (
    <div className={className ?? "space-y-4 px-4 py-4"}>
      <h2 className="font-display text-2xl font-semibold text-gradient-gold">Google Yorumlar</h2>
      {!query ? (
        <p className="text-sm text-muted-foreground">─░┼şletme bilgisi hen├╝z eklenmemi┼ş.</p>
      ) : (
        <>
          <p className="text-sm lx-muted">
            Google Haritalar ├╝zerindeki yorumlar─▒ ve puan─▒ buradan a├ğabilirsiniz.
          </p>
          <div className="overflow-hidden rounded-2xl border border-[var(--lx-border)]">
            <iframe
              title={`${businessName} Google Haritalar`}
              src={embedUrl}
              className="h-72 w-full"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
          <a
            href={mapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-xl bg-gradient-gold px-4 py-2.5 text-sm font-semibold text-[var(--lx-primary-fg)]"
          >
            Google&apos;da a├ğ
            <ExternalLink className="h-4 w-4" />
          </a>
        </>
      )}
    </div>
  );
}
