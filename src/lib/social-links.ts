/** Social media platforms the public menu can link to; mirrors SocialDtos on qr-service. */
export const SOCIAL_PLATFORMS = ["instagram", "facebook", "youtube", "tiktok", "x"] as const;

export type SocialPlatform = (typeof SOCIAL_PLATFORMS)[number];

/** Only the accounts that are set and switched on come back from the API; the rest are null. */
export type SocialLinks = Partial<Record<SocialPlatform, string | null>>;

export const SOCIAL_PLATFORM_LABELS: Record<SocialPlatform, string> = {
  instagram: "Instagram",
  facebook: "Facebook",
  youtube: "YouTube",
  tiktok: "TikTok",
  x: "X",
};

export type VisibleSocialLink = { platform: SocialPlatform; label: string; url: string };

/** The accounts to show, in a fixed order; ignores anything that is not an http(s) link. */
export function visibleSocialLinks(links: SocialLinks | null | undefined): VisibleSocialLink[] {
  if (!links) return [];
  return SOCIAL_PLATFORMS.flatMap((platform) => {
    const url = links[platform]?.trim();
    if (!url || !/^https?:\/\//i.test(url)) return [];
    return [{ platform, label: SOCIAL_PLATFORM_LABELS[platform], url }];
  });
}
