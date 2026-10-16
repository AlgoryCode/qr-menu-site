import { redirect } from "next/navigation";

import {
  buildPublicMenuCatalogPath,
  firstSearchParam,
  legacyCategoryQueryPath,
  publicMenuContactPath,
  publicMenuFeedbackPath,
  publicMenuHubPath,
  publicMenuReservationPath,
  publicMenuReviewsPath,
  type PublicMenuLandingPanel,
} from "@/lib/public-menu-paths";

const PANEL_CANONICAL_PATH: Record<
  PublicMenuLandingPanel,
  (identifier: string) => string
> = {
  reviews: publicMenuReviewsPath,
  reservation: publicMenuReservationPath,
  feedback: publicMenuFeedbackPath,
  contact: publicMenuContactPath,
};

export function redirectLegacyPublicMenuEntry(
  identifier: string,
  searchParams: Record<string, string | string[] | undefined>,
) {
  const canonical = legacyCategoryQueryPath(identifier, searchParams);
  if (canonical) redirect(canonical);
  const tableToken = firstSearchParam(searchParams.t);
  const hub = publicMenuHubPath(identifier);
  redirect(tableToken ? `${hub}?t=${encodeURIComponent(tableToken)}` : hub);
}

export function redirectLegacyPublicMenuPanel(
  identifier: string,
  panel: PublicMenuLandingPanel,
) {
  redirect(PANEL_CANONICAL_PATH[panel](identifier));
}
