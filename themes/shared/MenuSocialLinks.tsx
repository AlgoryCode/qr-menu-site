"use client";

import { cn } from "@/lib/utils";
import { visibleSocialLinks, type SocialLinks } from "@/lib/social-links";
import { SocialIcon } from "@/themes/shared/SocialIcon";

type MenuSocialLinksProps = {
  links: SocialLinks | null | undefined;
  className?: string;
  /** Classes for each round icon button; defaults to the shared --lx-* theme tokens. */
  itemClassName?: string;
  iconClassName?: string;
};

/** A row of round social icons; renders nothing when no account is set and shown. */
export function MenuSocialLinks({ links, className, itemClassName, iconClassName }: MenuSocialLinksProps) {
  const items = visibleSocialLinks(links);
  if (items.length === 0) return null;

  return (
    <ul className={cn("flex flex-wrap items-center justify-center gap-2.5", className)} aria-label="Sosyal medya">
      {items.map((item) => (
        <li key={item.platform}>
          <a
            href={item.url}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={item.label}
            title={item.label}
            className={cn(
              "flex size-11 items-center justify-center rounded-full border transition active:scale-95",
              "border-[var(--lx-border)] bg-[var(--lx-card)] text-[var(--lx-fg)] hover:border-[var(--lx-gold)] hover:text-[var(--lx-gold)]",
              itemClassName,
            )}
          >
            <SocialIcon platform={item.platform} className={cn("size-5", iconClassName)} />
          </a>
        </li>
      ))}
    </ul>
  );
}
