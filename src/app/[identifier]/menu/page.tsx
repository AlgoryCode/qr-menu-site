import { redirect } from "next/navigation";

import {
  loadPublicMenuPage,
  PublicMenuUnavailableOrCatalog,
} from "@/lib/public-menu-page";
import { firstSearchParam, legacyCategoryQueryPath } from "@/lib/public-menu-paths";

export const dynamic = "force-dynamic";

export default async function PublicMenuEntryPage({
  params,
  searchParams,
}: {
  params: Promise<{ identifier: string }>;
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  const { identifier } = await params;
  const query = await searchParams;
  const canonical = legacyCategoryQueryPath(identifier, query);
  if (canonical) redirect(canonical);
  const result = await loadPublicMenuPage(identifier, firstSearchParam(query.t));
  return <PublicMenuUnavailableOrCatalog result={result} />;
}
