"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { Home } from "lucide-react";

import { menuUrl } from "@/lib/public-menu-paths";
import { cn } from "@/lib/utils";

type MenuHomeLinkProps = {
  publicId: number | string;
  onClick?: () => void;
  className?: string;
  label?: string;
};

export function MenuHomeLink({
  publicId,
  onClick,
  className,
  label = "Ana sayfa",
}: MenuHomeLinkProps) {
  const tableToken = useSearchParams().get("t")?.trim() || undefined;
  const href = menuUrl(publicId, { tableToken });

  if (onClick) {
    return (
      <button
        type="button"
        onClick={onClick}
        className={cn("inline-flex items-center gap-1.5 text-sm", className)}
        aria-label={label}
      >
        <Home className="h-4 w-4 shrink-0" aria-hidden />
        <span>{label}</span>
      </button>
    );
  }

  return (
    <Link
      href={href}
      className={cn("inline-flex items-center gap-1.5 text-sm", className)}
      aria-label={label}
    >
      <Home className="h-4 w-4 shrink-0" aria-hidden />
      <span>{label}</span>
    </Link>
  );
}
